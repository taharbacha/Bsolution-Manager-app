'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Briefcase, Users, DollarSign, LogOut } from 'lucide-react';
import { UserRole } from '@/lib/auth';
import { logout } from '@/app/actions';

export function Navigation({ role }: { role: UserRole }) {
  const pathname = usePathname();

  const navItems = [
    { href: '/', icon: Home, label: 'Mensuel' },
    { href: '/jobs', icon: Briefcase, label: 'Ponctuel' },
  ];

  if (role === 'bill') {
    navItems.push({ href: '/manage', icon: Users, label: 'Gestion' });
    navItems.push({ href: '/finance', icon: DollarSign, label: 'Finance' });
  }

  return (
    <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t border-gray-200 z-50">
      <div className="flex justify-around items-center p-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center p-2 ${
                isActive ? 'text-blue-600' : 'text-gray-500 hover:text-gray-900'
              }`}
            >
              <Icon size={24} />
              <span className="text-[10px] mt-1 font-medium">{item.label}</span>
            </Link>
          );
        })}
        <button
          onClick={() => logout()}
          className="flex flex-col items-center p-2 text-gray-500 hover:text-gray-900"
        >
          <LogOut size={24} />
          <span className="text-[10px] mt-1 font-medium">Quitter</span>
        </button>
      </div>
    </nav>
  );
}
