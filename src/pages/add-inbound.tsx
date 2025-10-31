import React, { useEffect, useState } from 'react';
import { useGetLocationsQuery } from '../services/api';
import { useNavigate } from 'react-router-dom';
import type { InventoryItem } from '../types/storage.types';
import { toast } from 'react-toastify';

const AddInbound: React.FC = () => {
  const navigate = useNavigate();
  const { data: locations = [] } = useGetLocationsQuery();

  const [form, setForm] = useState({
    sku: '',
    name: '',
    batch: '',
    expiry: '',
    qty: 1,
    location: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (locations.length && !form.location) {
      setForm(f => ({ ...f, location: locations[0].id }));
    }
  }, [locations]);

  function validate() {
    const e: Record<string, string> = {};
    if (!form.sku) e.sku = 'SKU is required';
    if (!form.name) e.name = 'Name is required';
    if (!form.batch) e.batch = 'Batch is required';
    if (!form.expiry) e.expiry = 'Expiry is required';
    if (!form.location) e.location = 'Location is required';
    if (!form.qty || form.qty <= 0) e.qty = 'Quantity must be more than 0';

    if (form.expiry) {
      const exp = new Date(form.expiry);
      exp.setHours(0, 0, 0, 0);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (exp < today) e.expiry = 'Expiry must be today or later';
    }

    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    const formData = localStorage.getItem('inventory') ?? '[]';

    const current: InventoryItem[] = JSON.parse(formData);
    const newItem: InventoryItem = {
      sku: form.sku,
      name: form.name,
      batch: form.batch,
      expiry: form.expiry,
      qty: form.qty,
      location: form.location,
    };

    current.push(newItem);
    localStorage.setItem('inventory', JSON.stringify(current));

    toast.success('Item added successfully');
    navigate('/inventory');
  }

  return (
    <div>
      <p className='text-2xl font-bold mb-4'>Add Inbound</p>
      <form onSubmit={handleSubmit} className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
        <div>
          <label className='block'>SKU</label>
          <input
            placeholder='Input SKU name...'
            className='border p-2 rounded w-full'
            value={form.sku}
            onChange={e => 
              setForm(f => ({ ...f, sku: e.target.value }))
            } 
          />
          {errors.sku && <div className='text-red-600 text-sm'>{errors.sku}</div>}
        </div>

        <div>
          <label className='block'>Name</label>
          <input
            placeholder='Input Name...'
            className='border p-2 rounded w-full'
            value={form.name}
            onChange={e =>
            setForm(f => ({ ...f, name: e.target.value }))
            }
          />
          {errors.name && <div className='text-red-600 text-sm'>{errors.name}</div>}
        </div>

        <div>
          <label className='block'>Batch Number</label>
          <input
            placeholder='Input Batch Number...'
            className='border p-2 rounded w-full'
            value={form.batch}
            onChange={e =>
            setForm(f => ({ ...f, batch: e.target.value }))
            }
          />
          {errors.batch && <div className='text-red-600 text-sm'>{errors.batch}</div>}
        </div>

        <div>
          <label className='block'>Expiry Date</label>
          <input
            type='date'
            className='border p-2 rounded w-full'
            value={form.expiry}
            onChange={e =>
            setForm(f => ({ ...f, expiry: e.target.value }))
            } 
          />
          {errors.expiry && <div className='text-red-600 text-sm'>{errors.expiry}</div>}
        </div>

        <div>
          <label className='block'>Quantity</label>
          <input
            type='number'
            min={1}
            className='border p-2 rounded w-full'
            value={form.qty}
            onChange={e =>
            setForm(f => ({ ...f, qty: Number(e.target.value) }))
            }
          />
          {errors.qty && <div className='text-red-600 text-sm'>{errors.qty}</div>}
        </div>

        <div>
          <label className='block'>Location</label>
          <select
            className='border p-2 rounded w-full'
            value={form.location}
            onChange={e =>
            setForm(f => ({ ...f, location: e.target.value }))
            }
          >
            {
              locations.map(l =>
                <option
                  key={l.id}
                  value={l.id}
                  className='text-gray-800 dark:text-gray-100'
                >
                  {l.label}
                </option>
              )
            }
          </select>
          {errors.location && <div className='text-red-600 text-sm'>{errors.location}</div>}
        </div>

        <div className='md:col-span-2'>
          <button
            type='submit'
            className='px-4 py-2 rounded text-white'
          >
            Add Inbound
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddInbound;
