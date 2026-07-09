'use client';

import { useState, useTransition } from 'react';
import { Plus, X } from 'lucide-react';
import { addClient } from '@/app/actions';

export function AddClientDialog() {
  const [isOpen, setIsOpen] = useState(false);
  const [isPending, startTransition] = useTransition();
  const [type, setType] = useState('monthly');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    startTransition(async () => {
      await addClient(formData);
      setIsOpen(false);
    });
  };

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className="bg-blue-600 text-white p-2 rounded-full hover:bg-blue-700 transition-colors shadow-md"
      >
        <Plus size={20} />
      </button>

      {isOpen && (
        <div className="fixed inset-0 bg-black/50 z-[100] flex justify-center items-end sm:items-center">
          <div className="bg-white w-full max-w-md rounded-t-2xl sm:rounded-2xl p-6 relative animate-in slide-in-from-bottom-4">
            <button 
              onClick={() => setIsOpen(false)}
              className="absolute right-4 top-4 text-gray-400 hover:text-gray-600 p-2"
            >
              <X size={20} />
            </button>
            
            <h2 className="text-xl font-bold mb-6">Nouveau client</h2>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nom du client</label>
                <input type="text" name="name" required className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Type d'offre</label>
                <select 
                  name="type" 
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  required 
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 bg-white"
                >
                  <option value="monthly">Mensuel (Abonnement)</option>
                  <option value="one-time">Ponctuel (Projets)</option>
                </select>
              </div>

              {type === 'monthly' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Quota mensuel (Vidéos/Posts)</label>
                  <input type="number" name="monthlyQuota" required min="1" className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500" />
                </div>
              )}

              <button 
                type="submit" 
                disabled={isPending}
                className="w-full bg-blue-600 text-white font-medium py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50 mt-4"
              >
                {isPending ? 'Enregistrement...' : 'Ajouter le client'}
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
