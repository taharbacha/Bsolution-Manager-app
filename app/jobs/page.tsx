import { getJobs, getClients, getFreelancers, addJob, updateJobStatus } from '@/app/actions';
import { AddJobDialog } from '@/components/AddJobDialog';
import { JobCard } from '@/components/JobCard';

export default async function JobsPage() {
  const jobs = await getJobs();
  const clients = await getClients();
  const oneTimeClients = clients.filter(c => c.type === 'one-time' && c.isActive);
  const freelancers = await getFreelancers();

  const clientMap = new Map(clients.map(c => [c.id, c.name]));
  const freelancerMap = new Map(freelancers.map(f => [f.id, f.name]));

  return (
    <div className="p-4 space-y-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-xl font-bold">Projets Ponctuels</h1>
        <AddJobDialog clients={oneTimeClients} freelancers={freelancers} action={addJob} />
      </div>

      <div className="space-y-4">
        {jobs.map(job => (
          <JobCard 
            key={job.id}
            job={job}
            clientName={clientMap.get(job.clientId) || 'Inconnu'}
            freelancerName={freelancerMap.get(job.freelancerId) || 'Inconnu'}
            updateStatus={updateJobStatus}
          />
        ))}
        {jobs.length === 0 && (
          <div className="text-center py-10 text-gray-500">
            Aucun projet en cours
          </div>
        )}
      </div>
    </div>
  );
}
