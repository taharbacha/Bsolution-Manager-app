import { getMonthlyDashboardData, getClients, getFreelancers, addContentRecord } from '@/app/actions';
import { Plus } from 'lucide-react';
import { AddRecordDialog } from '@/components/AddRecordDialog';

export default async function Home() {
  const data = await getMonthlyDashboardData();
  const clients = await getClients();
  const monthlyClients = clients.filter(c => c.type === 'monthly' && c.isActive);
  const freelancers = await getFreelancers();

  return (
    <div className="p-4 space-y-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-xl font-bold">Clients Mensuels</h1>
        <AddRecordDialog clients={monthlyClients} freelancers={freelancers} action={addContentRecord} />
      </div>

      <div className="space-y-4">
        {data.map((item) => (
          <div key={item.client.id} className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm relative overflow-hidden">
            <div className={`absolute left-0 top-0 bottom-0 w-2 ${item.isBehind ? 'bg-red-500' : 'bg-green-500'}`} />
            <div className="pl-4">
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="font-semibold text-gray-900">{item.client.name}</h2>
                  <div className="text-sm text-gray-500 mt-1 flex items-center space-x-2">
                    <span className="bg-gray-100 px-2 py-1 rounded text-xs font-medium">
                      {item.client.monthlyQuota} / mois
                    </span>
                    {item.isBehind && (
                      <span className="text-red-500 text-xs font-medium">En retard</span>
                    )}
                  </div>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-4">
                <div className="bg-gray-50 p-3 rounded-lg text-center">
                  <div className="text-2xl font-bold text-gray-900">{item.posted}</div>
                  <div className="text-xs text-gray-500 uppercase tracking-wide mt-1">Publiés</div>
                </div>
                <div className="bg-gray-50 p-3 rounded-lg text-center">
                  <div className="text-2xl font-bold text-blue-600">{item.inProduction}</div>
                  <div className="text-xs text-blue-600 uppercase tracking-wide mt-1">En prod</div>
                </div>
              </div>
            </div>
          </div>
        ))}
        {data.length === 0 && (
          <div className="text-center py-10 text-gray-500">
            Aucun client mensuel actif
          </div>
        )}
      </div>
    </div>
  );
}
