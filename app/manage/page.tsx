import { getClients, getFreelancers } from '@/app/actions';
import { Plus } from 'lucide-react';
import { AddClientDialog } from '@/components/AddClientDialog';
import { AddFreelancerDialog } from '@/components/AddFreelancerDialog';

export default async function ManagePage() {
  const clients = await getClients();
  const freelancers = await getFreelancers();

  return (
    <div className="p-4 space-y-8">
      <section>
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-xl font-bold">Clients</h1>
          <AddClientDialog />
        </div>
        
        <div className="space-y-3">
          {clients.map(client => (
            <div key={client.id} className="bg-white p-3 rounded-xl border border-gray-100 flex justify-between items-center">
              <div>
                <div className="font-semibold text-gray-900">{client.name}</div>
                <div className="text-xs text-gray-500 mt-1 flex space-x-2">
                  <span className="capitalize">{client.type === 'monthly' ? 'Mensuel' : 'Ponctuel'}</span>
                  {client.type === 'monthly' && (
                    <span className="text-blue-600 font-medium">({client.monthlyQuota}/mois)</span>
                  )}
                </div>
              </div>
              <div className={`px-2 py-1 rounded text-xs font-medium ${client.isActive ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                {client.isActive ? 'Actif' : 'Inactif'}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-xl font-bold">Freelances</h1>
          <AddFreelancerDialog />
        </div>
        
        <div className="space-y-3">
          {freelancers.map(freelancer => (
            <div key={freelancer.id} className="bg-white p-3 rounded-xl border border-gray-100 flex justify-between items-center">
              <div className="font-semibold text-gray-900">{freelancer.name}</div>
              <div className={`px-2 py-1 rounded text-xs font-medium ${freelancer.isActive ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                {freelancer.isActive ? 'Actif' : 'Inactif'}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
