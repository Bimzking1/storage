import React from 'react';
import { AiOutlineMenu } from 'react-icons/ai';
import { GoPackage, GoPlusCircle } from 'react-icons/go';
import { LuWarehouse } from 'react-icons/lu';
import { Link, useLocation } from 'react-router-dom';
import { Logo } from '../../assets';

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

const navItems = [
  { route: '/', label: 'Dashboard', icon: LuWarehouse },
  { route: '/inventory', label: 'Inventory', icon: GoPackage },
  { route: '/inbound/add', label: 'Add Inbound', icon: GoPlusCircle },
];

const Sidebar: React.FC<SidebarProps> = ({ open, onClose }) => {
  const loc = useLocation();

  return (
    <>
      <div
        className={`fixed inset-0 bg-black/40 z-40 transition-opacity ${
          open ? 'opacity-100' : 'opacity-0 pointer-events-none'
        } md:hidden`}
        onClick={onClose}
      />

      <aside
        className={`fixed top-0 left-0 z-50 h-full w-64 bg-gray-50 dark:bg-gray-800 shadow-lg border-r border-r-black dark:border-r-gray-600 transform transition-transform duration-200
        ${open ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0`}
      >
        <div className='flex items-center justify-between px-4 py-4 border-b border-b-black dark:border-b-gray-600 h-[60px]'>
          <div className='flex justify-start items-center gap-4'>
            <img
              src={Logo}
              className='w-8 h-8'
            />
            <p className='text-lg font-bold'>Cold Storage</p>
          </div>
          <div className='md:hidden' onClick={onClose}>
            <AiOutlineMenu className='w-5 h-5' />
          </div>
        </div>

        <nav className='p-4 space-y-4'>
          {navItems?.map(({ route, label, icon: Icon }) => {
            const active = loc.pathname === route;
            return (
              <Link
                key={label}
                to={route}
                onClick={onClose}
                className={`flex items-center gap-3 px-3 py-2 rounded-md transition 
                ${
                  active
                    ? 'bg-gray-100 text-gray-600 dark:bg-gray-900 dark:text-gray-400 font-medium duration-200'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-900 duration-200'
                }`}
              >
                <Icon className='w-5 h-5' />
                {label}
              </Link>
            );
          })}
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
