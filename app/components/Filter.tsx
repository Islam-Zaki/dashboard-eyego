"use client";

import { useState } from 'react';
import { useAppDispatch } from '@/lib/hooks';
import { setFilter } from '@/lib/features/users/usersSlice';
import type { User } from '@/lib/features/users/usersSlice';

export const Filter = () => {
  const [isOpen, setIsOpen] = useState(false);
  const dispatch = useAppDispatch();

  const handleFilterChange = (column: keyof User, value: string) => {
    dispatch(setFilter({ column, value }));
  };

  const userKeys: (keyof User)[] = ['id', 'name', 'email', 'role', 'department', 'status', 'age', 'joinDate', 'country'];

  return (
    <div className="mb-4">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full text-left p-2 bg-gray-200 rounded-md"
      >
        {isOpen ? 'Hide Filters' : 'Show Filters'}
      </button>
      {isOpen && (
        <div className="p-4 bg-gray-100 rounded-b-md grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {userKeys.map((key) => (
            <div key={key}>
              <label htmlFor={key} className="block text-sm font-medium text-gray-700 capitalize">{key}</label>
              <input
                type="text"
                id={key}
                name={key}
                onChange={(e) => handleFilterChange(key, e.target.value)}
                className="mt-1 p-2 block w-full border border-gray-300 rounded-md"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};