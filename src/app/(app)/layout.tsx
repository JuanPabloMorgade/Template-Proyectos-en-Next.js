'use client';

import { useState } from 'react';
import Sidebar from '../components/ui/sidebar';
import Menu from '../components/ui/menubar';

export default function Layout({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="flex h-screen">
      <Sidebar isOpen={isOpen} />
      <div className="flex-1 flex flex-col">
        <Menu isOpen={isOpen} toggle={() => setIsOpen(!isOpen)} />

        <main className="flex-1 overflow-y-auto bg-gray-50 p-1">
          {children}
        </main>
      </div>
    </div>
  );
}
