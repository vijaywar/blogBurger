import { ReactNode } from 'react';
import { Header } from './Header';
import { Toaster } from 'react-hot-toast';

interface LayoutProps {
  children: ReactNode;
}

export const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="min-h-screen bg-bg-primary text-text-primary">
      <Header />
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8">{children}</main>
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: '#1c1c2a',
            color: '#e8e8f0',
            border: '1px solid #2a2a3c',
            borderRadius: '12px',
            fontSize: '14px',
          },
          success: {
            iconTheme: { primary: '#7c5cfc', secondary: '#e8e8f0' },
          },
        }}
      />
    </div>
  );
};
