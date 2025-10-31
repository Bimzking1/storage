import React, { useState } from 'react';
import { useDarkMode } from '../../hooks/useDarkMode';
import Header from '../ui/header';
import Footer from '../ui/footer';
import Sidebar from './sidebar';

export interface LayoutProps {
  children: React.ReactNode;
  title?: string;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [open, setOpen] = useState<boolean>(false);
  const { isDark, toggleDark } = useDarkMode();

  return (
    <div className='min-h-screen bg-gray-50 dark:bg-gray-800 text-gray-800 dark:text-gray-100 flex'>
      
      <Sidebar open={open} onClose={() => setOpen(false)} />

      <div className='flex-1 flex flex-col md:ml-64 transition-all duration-200'>
        <Header
          isDark={isDark}
          toggleDark={toggleDark}
          setOpen={setOpen}
        />

        <main className='flex-1 p-4 bg-gray-50 dark:bg-gray-800'>{children}</main>

        <Footer/>
      </div>
    </div>
  );
};

export default Layout;
