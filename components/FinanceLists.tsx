'use client';

import { useState, useTransition } from 'react';
import { Client, Freelancer, Invoice, Payout, addInvoice, addPayout, updatePayment } from '@/app/actions';
import { format } from 'date-fns';
import { Plus } from 'lucide-react';

export function FinanceClientList({ clients, invoices }: { clients: Client[], invoices: Invoice[] }) {
  const [showAdd, setShowAdd] = useState(false);
  const [isPending, startTransition] = useTransition();

  const handleAdd = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    startTransition(async () => {
      await addInvoice(formData);
      setShowAdd(false);
    });
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="p-3 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
        <span className="text-sm font-medium text-gray-700">Factures</span>
        <button onClick={() => setShowAdd(!showAdd)} className="text-blue-600 p-1 bg-blue-50 rounded">
          <Plus size={16} />
        </button>
      </div>

      {showAdd && (
        <form onSubmit={handleAdd} className="p-3 border-b border-gray-100 bg-blue-50/30 space-y-3">
          <select name="clientId" required className="w-full text-sm p-2 border rounded">
            <option value="">Sélectionner un client...</option>
            {clients.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          <div className="grid grid-cols-2 gap-2">
            <input type="text" name="referenceId" placeholder="Mois ou Job (ex: 2026-07)" required className="text-sm p-2 border rounded" />
            <input type="number" name="amountOwed" placeholder="Montant dû" required className="text-sm p-2 border rounded" />
          </div>
          <input type="date" name="dueDate" required className="w-full text-sm p-2 border rounded" />
          <button type="submit" disabled={isPending} className="w-full bg-blue-600 text-white text-sm py-2 rounded">
            Ajouter
          </button>
        </form>
      )}

      <div className="divide-y divide-gray-100">
        {invoices.map(inv => {
          const client = clients.find(c => c.id === inv.clientId);
          return (
            <div key={inv.id} className="p-3 text-sm">
              <div className="flex justify-between font-medium">
                <span>{client?.name || 'Inconnu'} ({inv.referenceId})</span>
                <span>{inv.amountOwed} DZD</span>
              </div>
              <div className="flex justify-between items-center mt-2 text-gray-500">
                <span>Payé: {inv.amountPaid}</span>
                <span className={`px-2 py-0.5 rounded text-[10px] uppercase font-bold ${inv.paymentStatus === 'paid' ? 'bg-green-100 text-green-700' : inv.paymentStatus === 'partial' ? 'bg-orange-100 text-orange-700' : 'bg-red-100 text-red-700'}`}>
                  {inv.paymentStatus}
                </span>
              </div>
            </div>
          );
        })}
        {invoices.length === 0 && <div className="p-4 text-center text-gray-500 text-sm">Aucune facture</div>}
      </div>
    </div>
  );
}

export function FinanceFreelancerList({ freelancers, payouts, clients }: { freelancers: Freelancer[], payouts: Payout[], clients: Client[] }) {
  const [showAdd, setShowAdd] = useState(false);
  const [isPending, startTransition] = useTransition();

  const handleAdd = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    startTransition(async () => {
      await addPayout(formData);
      setShowAdd(false);
    });
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="p-3 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
        <span className="text-sm font-medium text-gray-700">Rémunérations</span>
        <button onClick={() => setShowAdd(!showAdd)} className="text-blue-600 p-1 bg-blue-50 rounded">
          <Plus size={16} />
        </button>
      </div>

      {showAdd && (
        <form onSubmit={handleAdd} className="p-3 border-b border-gray-100 bg-blue-50/30 space-y-3">
          <select name="freelancerId" required className="w-full text-sm p-2 border rounded">
            <option value="">Sélectionner un freelance...</option>
            {freelancers.map(f => <option key={f.id} value={f.id}>{f.name}</option>)}
          </select>
          <select name="clientId" required className="w-full text-sm p-2 border rounded">
            <option value="">Client concerné...</option>
            {clients.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          <div className="grid grid-cols-2 gap-2">
            <input type="text" name="recordId" placeholder="ID Tâche (Optionnel)" className="text-sm p-2 border rounded" />
            <input type="number" name="agreedRate" placeholder="Montant convenu" required className="text-sm p-2 border rounded" />
          </div>
          <button type="submit" disabled={isPending} className="w-full bg-blue-600 text-white text-sm py-2 rounded">
            Ajouter
          </button>
        </form>
      )}

      <div className="divide-y divide-gray-100">
        {payouts.map(pay => {
          const freelancer = freelancers.find(f => f.id === pay.freelancerId);
          const client = clients.find(c => c.id === pay.clientId);
          return (
            <div key={pay.id} className="p-3 text-sm">
              <div className="flex justify-between font-medium">
                <span>{freelancer?.name || 'Inconnu'}</span>
                <span>{pay.agreedRate} DZD</span>
              </div>
              <div className="text-xs text-gray-500 mt-0.5">Pour: {client?.name || 'Inconnu'}</div>
              <div className="flex justify-between items-center mt-2 text-gray-500">
                <span>Payé: {pay.amountPaid}</span>
                <span className={`px-2 py-0.5 rounded text-[10px] uppercase font-bold ${pay.paymentStatus === 'paid' ? 'bg-green-100 text-green-700' : pay.paymentStatus === 'partial' ? 'bg-orange-100 text-orange-700' : 'bg-red-100 text-red-700'}`}>
                  {pay.paymentStatus}
                </span>
              </div>
            </div>
          );
        })}
        {payouts.length === 0 && <div className="p-4 text-center text-gray-500 text-sm">Aucun paiement</div>}
      </div>
    </div>
  );
}

export function FinanceProfitView({ clients, invoices, payouts }: { clients: Client[], invoices: Invoice[], payouts: Payout[] }) {
  return (
    <div className="space-y-3">
      {clients.map(client => {
        const clientInvoices = invoices.filter(i => i.clientId === client.id);
        const clientPayouts = payouts.filter(p => p.clientId === client.id);
        
        const totalIn = clientInvoices.reduce((sum, inv) => sum + inv.amountOwed, 0);
        const totalOut = clientPayouts.reduce((sum, pay) => sum + pay.agreedRate, 0);
        const margin = totalIn - totalOut;

        if (totalIn === 0 && totalOut === 0) return null;

        return (
          <div key={client.id} className="bg-white p-3 rounded-xl border border-gray-100 text-sm">
            <div className="font-semibold text-gray-900 mb-2">{client.name}</div>
            <div className="flex justify-between text-gray-600 mb-1">
              <span>Revenus:</span>
              <span className="text-green-600">+{totalIn}</span>
            </div>
            <div className="flex justify-between text-gray-600 mb-2">
              <span>Coûts:</span>
              <span className="text-red-600">-{totalOut}</span>
            </div>
            <div className="flex justify-between font-bold border-t border-gray-100 pt-2">
              <span>Marge:</span>
              <span className={margin >= 0 ? 'text-green-600' : 'text-red-600'}>{margin}</span>
            </div>
          </div>
        );
      })}
      {invoices.length === 0 && payouts.length === 0 && (
        <div className="text-center text-gray-500 text-sm py-4">Pas de données financières</div>
      )}
    </div>
  );
}
