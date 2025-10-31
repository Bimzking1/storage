import React, { useEffect, useState } from 'react';
import { useGetTemperaturesQuery } from '../services/api';
import { usePolling } from '../hooks/usePolling';
import { FaTableList } from 'react-icons/fa6';
import { PiCardsLight } from 'react-icons/pi';
import RoomData from '../components/ui/room-data';

const Dashboard: React.FC = () => {
  const [isShowUpdating, setIsShowUpdating] = useState<boolean>(false)
  const [viewMode, setViewMode] = useState<'card' | 'table'>('card');

  const { data = [], refetch, isFetching } = useGetTemperaturesQuery(undefined, { refetchOnMountOrArgChange: true });
  const lastUpdated = usePolling(() => void refetch(), 10000)

  useEffect(() => {
    setIsShowUpdating(true)
    const timeout = setTimeout(() => {
      setIsShowUpdating(false)
    }, 2000)
    return () => clearTimeout(timeout);
  }, [isFetching])

  return (
    <div className='w-full'>

      <div className='w-full flex justify-between'>
        <p className='text-2xl font-bold mb-4'>Dashboard</p>
        {
          isShowUpdating && 
            <div className='flex justify-end items-start gap-2'>
              <div className="w-5 h-5 border-3 border-gray-300 dark:border-gray-600 border-t-blue-600 dark:border-t-blue-400 rounded-full animate-spin"></div>
              <p className='text-sm font-medium italic text-gray-800 dark:text-gray-200'>
                Updating...
              </p>
            </div>
        }    
      </div>

      <div className='w-full flex justify-between items-center mb-4'>
        <div className='text-base md:text-sm font-normal text-gray-800 dark:text-gray-200'>
          Last Updated: <span className='font-medium'>{lastUpdated}</span>
        </div>
        <div
          onClick={() => setViewMode(viewMode === 'card' ? 'table' : 'card')}
          className="p-2 border rounded-md text-sm hover:bg-gray-100 dark:hover:bg-gray-700 transition cursor-pointer"
        >
          {viewMode === 'card' ? 
            <div className='flex justify-center items-center gap-2'>
              <FaTableList className='w-5 h-5'/>
              <p>Table View</p>
            </div>
            : 
            <div className='flex justify-center items-center gap-2'>
              <PiCardsLight className='w-5 h-5'/>
              <p>Card View</p>
            </div>
          }
        </div>
      </div>

      {
        (data?.length !== 0 ) &&
          <RoomData
            data={data}
            viewMode={viewMode}
          />
      }

    </div>
  );
};

export default Dashboard;
