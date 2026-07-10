import type { Metadata, Viewport } from 'next';
import './globals.css';
import { getUserRole } from '@/lib/auth';
import { Navigation } from '@/components/Navigation';

export const viewport: Viewport = {
  themeColor: '#ffffff',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export const metadata: Metadata = {
  title: 'Bsolution Manager',
  description: 'Content and Job management for Bsolution',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Bsolution',
  },
  formatDetection: {
    telephone: false,
  },
  icons: {
    icon: '/logo.png',
    apple: '/logo.png',
  },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const role = await getUserRole();

  return (
    <html lang="fr" dir="ltr">
      <body className="bg-gray-50 text-gray-900 min-h-screen pb-16" suppressHydrationWarning>
        <main className="max-w-md mx-auto min-h-screen bg-white shadow-xl relative">
          {children}
          {role && <Navigation role={role} />}
        </main>
      </body>
    </html>
  );
}
