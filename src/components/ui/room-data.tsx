import React from 'react';
import type { Temperature } from '../../types/storage.types';

export interface RoomDataProps {
  data: Temperature[];
  viewMode: 'card' | 'table';
}

const RoomData: React.FC<RoomDataProps> = ({
  data,
  viewMode
}) => {
  const isTemperatureNormal = (temp: number): boolean => {
    return temp >= -20 && temp <= -16;
  };

  return (
    <>
      {
        viewMode === 'card' ? (
          <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
            {data?.map((card, index) => {
              const normal = isTemperatureNormal(card?.temperature);
              const badgeText = normal ? '🟢 Normal' : '🔴 Abnormal';
              const badgeClasses = normal ? 'bg-green-800' : 'bg-red-800';

              return (
                <div key={index} className='p-4 rounded-lg shadow-sm border'>
                  <div className='flex items-start justify-between'>
                    <div className=''>
                      <p className='text-lg font-semibold'>{card.room_id}</p>
                    </div>
                    <div className='mt-1 inline-block text-white text-sm rounded-md {badgeClasses}'>
                      <div className={`${badgeClasses} px-2 py-1 rounded-md text-white text-sm md:text-xs`}>{badgeText}</div>
                    </div>
                  </div>
                  <div className='flex justify-start items-start mt-6 gap-1'>
                    <div className='text-base md:text-sm font-normal'>Temperature: </div>
                    <div className={`text-base md:text-sm font-medium ${normal ? 'text-green-800 dark:text-green-500' : 'text-red-800 dark:text-red-500'}`}>{card?.temperature?.toFixed(1)}°C</div>
                  </div>
                </div>
              )
            })}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-gray-200 dark:border-gray-700 rounded-lg">
              <thead className="bg-gray-200 dark:bg-gray-900">
                <tr className="text-left">
                  <th className="px-4 py-2">Room ID</th>
                  <th className="px-4 py-2">Temperature</th>
                  <th className="px-4 py-2">Status</th>
                </tr>
              </thead>
              <tbody>
                {data?.map((table, index) => {
                  const normal = table.temperature >= -20 && table.temperature <= -16;
                  const badgeText = normal ? '🟢 Normal' : '🔴 Abnormal';

                  return (
                    <tr
                      key={index}
                      className="border-t border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition"
                    >
                      <td className="px-4 py-2 font-medium">{table.room_id}</td>
                      <td
                        className={`px-4 py-2 font-semibold ${
                          normal
                            ? 'text-green-700 dark:text-green-400'
                            : 'text-red-700 dark:text-red-400'
                        }`}
                      >
                        {table.temperature.toFixed(1)} °C
                      </td>
                      <td className="px-4 py-2">{badgeText}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )
      }
    </>
  );
};

export default RoomData;
