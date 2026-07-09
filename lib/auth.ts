import { cookies } from 'next/headers';

export type UserRole = 'zoubida' | 'bill' | null;

export async function getUserRole(): Promise<UserRole> {
  const cookieStore = await cookies();
  const roleCookie = cookieStore.get('user_role');
  
  if (roleCookie?.value === 'bill') return 'bill';
  if (roleCookie?.value === 'zoubida') return 'zoubida';
  
  return null;
}
