import React, { useMemo, useState } from 'react';
import type { InventoryItem } from '../../types/storage.types';
import { IoClose } from 'react-icons/io5';

export interface InventoryTableProps {
  items: InventoryItem[];
}

function daysUntil(dateIso: string): number {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const d = new Date(dateIso);
  const diff = d.getTime() - today.getTime();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

const InventoryTable: React.FC<InventoryTableProps> = ({
  items
}) => {
  const [search, setSearch] = useState<string>('');

  const filtered = useMemo(() => {
    const searchInput = search.trim().toLowerCase();
    if (!searchInput) return items;
    return items.filter(
      (item) =>
        item.sku.toLowerCase().includes(searchInput) ||
        item.name.toLowerCase().includes(searchInput)
    );
  }, [items, search]);

  return (
    <div className="w-full">
      <div className="mb-4 flex gap-2">
        <div className="relative w-full md:w-1/2 lg:w-1/3">
          <input
            type="text"
            placeholder="Search by SKU or Name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border rounded px-3 py-2 w-full pr-8"
          />
          {search && (
            <IoClose
              onClick={() => setSearch('')}
              className="w-6 h-6 absolute right-2 top-0 bottom-0 my-auto text-gray-600 dark:text-gray-400 cursor-pointer hover:text-gray-700"
            />
          )}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm border border-gray-200 dark:border-gray-700 rounded-lg">
          <thead className='bg-gray-200 dark:bg-gray-900'>
            <tr className="text-left text-sm text-gray-700 dark:text-gray-100">
              <th className="px-3 py-2">SKU</th>
              <th className="px-3 py-2">Name</th>
              <th className="px-3 py-2">Batch</th>
              <th className="px-3 py-2">Expiry</th>
              <th className="px-3 py-2">Quantity</th>
              <th className="px-3 py-2">Location</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map((item) => {
              const days = daysUntil(item.expiry);
              const nearExpiry = days <= 30;
              return (
                <tr
                  key={`${item.sku}-${item.batch}`}
                  className={`
                    border-t border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 duration-200
                    ${nearExpiry ? 'bg-pink-50 dark:bg-pink-950' : ''} 
                  `}
                >
                  <td className="px-3 py-2 align-top">{item.sku}</td>
                  <td className="px-3 py-2 align-top">{item.name}</td>
                  <td className="px-3 py-2 align-top">{item.batch}</td>
                  <td className="px-3 py-2 align-top">
                    <div className="flex items-center gap-2">
                      <span>{item.expiry}</span>
                      {nearExpiry && (
                        <span className="text-xs text-red-600 dark:text-red-300 font-medium">({days} days)</span>
                      )}
                    </div>
                  </td>
                  <td className="px-3 py-2 align-top">{item.qty}</td>
                  <td className="px-3 py-2 align-top">{item.location}</td>
                </tr>
              );
            })}

            {filtered?.length === 0 && (
              <tr>
                <td className="px-3 py-6 text-center text-sm text-gray-500" colSpan={6}>
                  No items found.
                </td>
              </tr>
            )}

          </tbody>
        </table>
      </div>
    </div>
  );
};

export default InventoryTable;
