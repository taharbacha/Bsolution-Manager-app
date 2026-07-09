import { getClients, getFreelancers, getInvoices, getPayouts } from '@/app/actions';
import { FinanceClientList, FinanceFreelancerList, FinanceProfitView } from '@/components/FinanceLists';

export default async function FinancePage() {
  const clients = await getClients();
  const freelancers = await getFreelancers();
  const invoices = await getInvoices();
  const payouts = await getPayouts();

  return (
    <div className="p-4 space-y-8">
      <h1 className="text-xl font-bold">Finances</h1>
      
      <div className="space-y-6">
        <section>
          <h2 className="text-lg font-semibold mb-3">Paiements Clients (Entrées)</h2>
          <FinanceClientList clients={clients} invoices={invoices} />
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-3">Paiements Freelances (Sorties)</h2>
          <FinanceFreelancerList freelancers={freelancers} payouts={payouts} clients={clients} />
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-3">Marge par Client</h2>
          <FinanceProfitView clients={clients} invoices={invoices} payouts={payouts} />
        </section>
      </div>
    </div>
  );
}
