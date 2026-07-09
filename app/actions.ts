'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { createServiceClient } from '@/lib/supabase';
import { revalidatePath } from 'next/cache';
import { startOfMonth, endOfMonth } from 'date-fns';

export async function login(prevState: any, formData: FormData) {
  const password = formData.get('password') as string;
  
  const cookieStore = await cookies();
  
  if (password === 'zou123') {
    cookieStore.set('user_role', 'zoubida', { secure: true, httpOnly: true, sameSite: 'strict' });
    redirect('/');
  } else if (password === 'bill123') {
    cookieStore.set('user_role', 'bill', { secure: true, httpOnly: true, sameSite: 'strict' });
    redirect('/');
  } else {
    return { error: 'Mot de passe incorrect' };
  }
}

export async function logout() {
  const cookieStore = await cookies();
  cookieStore.delete('user_role');
  redirect('/login');
}

export type Client = { id: string; name: string; type: 'monthly' | 'one-time'; isActive: boolean; monthlyQuota?: number };
export type Freelancer = { id: string; name: string; isActive: boolean };
export type ContentRecord = { id: string; clientId: string; freelancerId: string; type: 'video' | 'post'; date: number; status: 'in-production' | 'posted' };
export type Job = { id: string; clientId: string; freelancerId: string; type: string; description: string; status: 'pending' | 'in-progress' | 'done'; assignedDate: number; completedDate?: number };
export type QuotaHistory = { id: string; clientId: string; quota: number; startDate: number };
export type Invoice = { id: string; clientId: string; referenceId: string; amountOwed: number; amountPaid: number; paymentStatus: 'unpaid' | 'partial' | 'paid'; dueDate: number };
export type Payout = { id: string; freelancerId: string; recordId: string; clientId: string; agreedRate: number; amountPaid: number; paymentStatus: 'unpaid' | 'partial' | 'paid' };

export async function getInvoices() {
  const supabase = createServiceClient();
  const { data } = await supabase.from('invoices').select('*');
  return (data || []) as Invoice[];
}

export async function getPayouts() {
  const supabase = createServiceClient();
  const { data } = await supabase.from('payouts').select('*');
  return (data || []) as Payout[];
}

export async function addInvoice(formData: FormData) {
  const supabase = createServiceClient();
  const data = {
    clientId: formData.get('clientId'),
    referenceId: formData.get('referenceId'),
    amountOwed: parseFloat(formData.get('amountOwed') as string),
    amountPaid: 0,
    paymentStatus: 'unpaid',
    dueDate: new Date(formData.get('dueDate') as string).getTime()
  };
  await supabase.from('invoices').insert([data]);
  revalidatePath('/finance');
}

export async function addPayout(formData: FormData) {
  const supabase = createServiceClient();
  const data = {
    freelancerId: formData.get('freelancerId'),
    recordId: formData.get('recordId'),
    clientId: formData.get('clientId'),
    agreedRate: parseFloat(formData.get('agreedRate') as string),
    amountPaid: 0,
    paymentStatus: 'unpaid'
  };
  await supabase.from('payouts').insert([data]);
  revalidatePath('/finance');
}

export async function updatePayment(collectionName: 'invoices' | 'payouts', id: string, amountPaid: number, totalAmount: number) {
  const supabase = createServiceClient();
  const paymentStatus = amountPaid >= totalAmount ? 'paid' : amountPaid > 0 ? 'partial' : 'unpaid';
  await supabase.from(collectionName).update({ amountPaid, paymentStatus }).eq('id', id);
  revalidatePath('/finance');
}

export async function getClients() {
  const supabase = createServiceClient();
  const { data } = await supabase.from('clients').select('*').order('name');
  return (data || []) as Client[];
}

export async function getFreelancers() {
  const supabase = createServiceClient();
  const { data } = await supabase.from('freelancers').select('*').order('name');
  return (data || []) as Freelancer[];
}

export async function getMonthlyDashboardData() {
  const supabase = createServiceClient();
  const clients = (await getClients()).filter(c => c.type === 'monthly' && c.isActive);
  const now = new Date();
  const start = startOfMonth(now).getTime();
  const end = endOfMonth(now).getTime();
  
  const { data: recordsData } = await supabase
    .from('content_records')
    .select('*')
    .gte('date', start)
    .lte('date', end);
    
  const records = (recordsData || []) as ContentRecord[];

  return clients.map(client => {
    const clientRecords = records.filter(r => r.clientId === client.id);
    const posted = clientRecords.filter(r => r.status === 'posted').length;
    const inProduction = clientRecords.filter(r => r.status === 'in-production').length;
    
    const daysInMonth = endOfMonth(now).getDate();
    const currentDay = now.getDate();
    const quota = client.monthlyQuota || 0;
    const expectedPace = (quota / daysInMonth) * currentDay;
    
    const isBehind = (posted + inProduction) < expectedPace - 1;

    return {
      client,
      posted,
      inProduction,
      isBehind
    };
  });
}

export async function getJobs() {
  const supabase = createServiceClient();
  const { data } = await supabase.from('jobs').select('*').order('assignedDate', { ascending: false });
  return (data || []) as Job[];
}

export async function addClient(formData: FormData) {
  const supabase = createServiceClient();
  const type = formData.get('type') as 'monthly' | 'one-time';
  const data: any = {
    name: formData.get('name') as string,
    type: type,
    isActive: true,
  };
  
  if (type === 'monthly') {
    data.monthlyQuota = parseInt(formData.get('monthlyQuota') as string) || 0;
  }
  
  const { data: inserted } = await supabase.from('clients').insert([data]).select();
  
  if (type === 'monthly' && inserted && inserted[0]) {
    await supabase.from('quota_history').insert([{
      clientId: inserted[0].id,
      quota: data.monthlyQuota,
      startDate: Date.now()
    }]);
  }
  
  revalidatePath('/manage');
}

export async function addFreelancer(formData: FormData) {
  const supabase = createServiceClient();
  const data = {
    name: formData.get('name') as string,
    isActive: true,
  };
  
  await supabase.from('freelancers').insert([data]);
  revalidatePath('/manage');
}

export async function addJob(formData: FormData) {
  const supabase = createServiceClient();
  const data = {
    clientId: formData.get('clientId'),
    freelancerId: formData.get('freelancerId'),
    type: formData.get('type'),
    description: formData.get('description'),
    status: 'pending',
    assignedDate: Date.now(),
  };
  await supabase.from('jobs').insert([data]);
  revalidatePath('/jobs');
}

export async function updateJobStatus(jobId: string, status: 'pending' | 'in-progress' | 'done') {
  const supabase = createServiceClient();
  const updateData: any = { status };
  if (status === 'done') {
    updateData.completedDate = Date.now();
  } else {
    updateData.completedDate = null;
  }
  await supabase.from('jobs').update(updateData).eq('id', jobId);
  revalidatePath('/jobs');
}

export async function addContentRecord(formData: FormData) {
  const supabase = createServiceClient();
  const data = {
    clientId: formData.get('clientId'),
    freelancerId: formData.get('freelancerId'),
    type: formData.get('type'),
    status: formData.get('status'),
    date: new Date(formData.get('date') as string).getTime(),
  };
  
  const count = parseInt(formData.get('count') as string) || 1;
  const inserts = Array(count).fill(data);
  await supabase.from('content_records').insert(inserts);
  revalidatePath('/');
}
