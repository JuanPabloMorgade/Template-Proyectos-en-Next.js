'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Users, LogOut } from 'lucide-react';

const menuItems = [
  {
    title: 'Gestión',
    items: [{ name: 'Panel', href: '/dashboard', icon: Home }],
  },
  {
    title: 'Administración',
    items: [{ name: 'Usuarios', href: '/users', icon: Users }],
  },
];

export default function Sidebar({ isOpen }: { isOpen: boolean }) {
  const pathname = usePathname();

  return (
    <aside
      className={`h-screen bg-white flex flex-col shadow-[3px_0_15px_rgba(10,23,42,0.15)] transition-all duration-500
  ${
    isOpen
      ? 'opacity-100 translate-x-0 w-64'
      : 'opacity-0 -translate-x-10 pointer-events-none w-0'
  }`}
    >
      <div className="p-4 flex items-center justify-center">
        <p className="text-2xl font-bold text-[#16296e]">
          SEC <span>- Gestiones</span>
        </p>
      </div>

      <nav className="flex-1 overflow-y-auto p-4">
        {menuItems.map((section) => (
          <div key={section.title} className="mb-6">
            <p className="text-xs font-semibold text-gray-500 uppercase mb-2">
              {section.title}
            </p>
            <ul className="space-y-1">
              {section.items.map(({ name, href, icon: Icon }) => {
                const active = pathname === href;
                return (
                  <li key={name}>
                    <Link
                      href={href}
                      className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                        active
                          ? 'bg-[#16296ebb] text-white'
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      <Icon size={18} />
                      {name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-full bg-gray-300 flex items-center justify-center text-sm font-bold">
            JP
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium">Juan Pablo Morgade</p>
            <button className="text-xs text-blue-600 flex items-center gap-1">
              <LogOut size={14} /> Cerrar sesión
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
