import React, { useEffect, useMemo, useState } from 'react';
import { useGetInventoryQuery } from '../services/api';
import type { InventoryItem } from '../types/storage.types';
import InventoryTable from '../components/ui/inventory-table';

const Inventory: React.FC = () => {
  const [items, setItems] = useState<InventoryItem[]>([]);
  const { data = [] } = useGetInventoryQuery();

  useEffect(() => {
    setItems(loadLocalStorage());
  }, []);

  const merged = useMemo(() => {
    const newExistingItems: InventoryItem[] = [];

    [...data, ...items].forEach((item) => {
      newExistingItems.push(item);
    });

    return newExistingItems;
  }, [data, items]);

  function loadLocalStorage(): InventoryItem[] {
    try {
      const raw = localStorage.getItem('inventory');
      if (!raw) return [];
      return JSON.parse(raw) as InventoryItem[];
    } catch {
      return [];
    }
  }

  return (
    <div className='w-full'>
      <p className='text-2xl font-bold mb-4'>Inventory</p>
      <InventoryTable items={merged} />
    </div>
  );
};

export default Inventory;
