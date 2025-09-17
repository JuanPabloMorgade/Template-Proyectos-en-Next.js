'use client';

import { Menu as MenuIcon } from 'lucide-react';

interface MenuProps {
  isOpen: boolean;
  toggle: () => void;
}

export default function Menu({ isOpen, toggle }: MenuProps) {
  return (
    <div className="p-4 flex items-center gap-4 bg-[#16296ede] h-10">
      <button onClick={toggle} className=" rounded-md  transition-colors p-2 cursor-pointer text-white">
        {isOpen ? <MenuIcon size={24} /> : <MenuIcon size={24} />}
      </button>
    </div>
  );
}
