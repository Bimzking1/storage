import React from 'react'
import { AiOutlineMenu } from 'react-icons/ai'
import { BsMoon, BsSun } from 'react-icons/bs'
import { IoPersonOutline } from 'react-icons/io5'

interface Props {
  isDark: boolean;
  toggleDark: () => void;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const Header: React.FC<Props> = ({
  isDark,
  toggleDark,
  setOpen
}) => {
  return (
    <header className='bg-gray-50 dark:bg-gray-800 border-b border-black dark:border-gray-600 shadow-sm sticky top-0 z-30 h-[60px]'>
      <div className='h-full flex items-center justify-between px-4 py-3'>
        <div className='flex items-center gap-3'>
          <div
            className='md:hidden p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700'
            onClick={() => setOpen(true)}
          >
            <AiOutlineMenu className='w-6 h-6' />                
          </div>
        </div>
        <div className='flex justify-center items-center gap-2'>
          <div
            onClick={toggleDark}
            className='p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 duration-300 cursor-pointer transition'
          >
            {isDark ? <BsSun className='w-5 h-5' /> : <BsMoon className='w-5 h-5' />}
          </div>
          <IoPersonOutline className='w-6 h-6' />
          <div className='text-base font-medium text-gray-800 dark:text-gray-300'>Admin</div>
        </div>
      </div>
    </header>
  )
}

export default Header