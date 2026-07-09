'use client';

import { useTransition } from 'react';
import { Job } from '@/app/actions';
import { Clock, CheckCircle2, PlayCircle } from 'lucide-react';
import { format } from 'date-fns';

export function JobCard({ 
  job, 
  clientName, 
  freelancerName,
  updateStatus 
}: { 
  job: Job, 
  clientName: string, 
  freelancerName: string,
  updateStatus: (id: string, status: 'pending' | 'in-progress' | 'done') => Promise<void>
}) {
  const [isPending, startTransition] = useTransition();

  const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newStatus = e.target.value as 'pending' | 'in-progress' | 'done';
    startTransition(async () => {
      await updateStatus(job.id, newStatus);
    });
  };

  const statusConfig = {
    'pending': { icon: Clock, color: 'text-orange-500', bg: 'bg-orange-50', label: 'En attente' },
    'in-progress': { icon: PlayCircle, color: 'text-blue-500', bg: 'bg-blue-50', label: 'En cours' },
    'done': { icon: CheckCircle2, color: 'text-green-500', bg: 'bg-green-50', label: 'Terminé' },
  };

  const currentStatus = statusConfig[job.status];
  const StatusIcon = currentStatus.icon;

  return (
    <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm relative opacity-100 transition-opacity">
      {isPending && <div className="absolute inset-0 bg-white/50 z-10 rounded-xl" />}
      
      <div className="flex justify-between items-start mb-3">
        <div>
          <h3 className="font-semibold text-gray-900 text-lg">{clientName}</h3>
          <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded capitalize">
            {job.type}
          </span>
        </div>
        <div className={`flex items-center space-x-1 px-2 py-1 rounded-full ${currentStatus.bg} ${currentStatus.color}`}>
          <StatusIcon size={14} />
          <span className="text-xs font-medium">{currentStatus.label}</span>
        </div>
      </div>
      
      <p className="text-sm text-gray-700 mb-4">{job.description}</p>
      
      <div className="flex justify-between items-end border-t border-gray-100 pt-3">
        <div className="text-xs text-gray-500">
          <div className="font-medium text-gray-700">{freelancerName}</div>
          <div>Ajouté le {format(job.assignedDate, 'dd/MM/yyyy')}</div>
        </div>
        
        <select 
          value={job.status}
          onChange={handleStatusChange}
          disabled={isPending}
          className="text-sm bg-gray-50 border-gray-200 rounded-lg py-1 px-2 focus:ring-blue-500"
        >
          <option value="pending">À faire</option>
          <option value="in-progress">En cours</option>
          <option value="done">Terminé</option>
        </select>
      </div>
    </div>
  );
}
