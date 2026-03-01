import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { HiOutlineMenu, HiX } from 'react-icons/hi';

const Navbar = () => {
  const { items } = useCart();
  const [open, setOpen] = useState(false);

  const totalCount = items.reduce((acc, i) => acc + i.quantity, 0);

  return (
    <nav className="bg-white shadow">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex">
            <NavLink to="/" className="flex items-center text-xl font-bold">
              🍽️ Oshxona
            </NavLink>
            <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  isActive ? 'border-b-2 border-indigo-500' : 'border-b-2 border-transparent'
                }
              >
                Bosh sahifa
              </NavLink>
              <NavLink to="/menu" className={({ isActive }) =>
                  isActive ? 'border-b-2 border-indigo-500' : 'border-b-2 border-transparent'
                }>
                Menyu
              </NavLink>
              <NavLink to="/order" className={({ isActive }) =>
                  isActive ? 'border-b-2 border-indigo-500' : 'border-b-2 border-transparent'
                }>
                Buyurtma
              </NavLink>
              <NavLink to="/about" className={({ isActive }) =>
                  isActive ? 'border-b-2 border-indigo-500' : 'border-b-2 border-transparent'
                }>
                Biz haqimizda
              </NavLink>
            </div>
          </div>
          <div className="flex items-center">
            <NavLink to="/order" className="relative">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-gray-700"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2 9m5-9v9m4-9v9m4-9l2 9"
                />
              </svg>
              {totalCount > 0 && (
                <span className="absolute -top-1 -right-2 bg-red-500 text-white rounded-full text-xs w-5 h-5 flex items-center justify-center">
                  {totalCount}
                </span>
              )}
            </NavLink>
            <button
              onClick={() => setOpen(o => !o)}
              className="sm:hidden ml-4 text-gray-700 focus:outline-none"
            >
              {open ? <HiX size={24} /> : <HiOutlineMenu size={24} />}
            </button>
          </div>
        </div>
      </div>
      {open && (
        <div className="sm:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <NavLink to="/" className="block">
              Bosh sahifa
            </NavLink>
            <NavLink to="/menu" className="block">
              Menyu
            </NavLink>
            <NavLink to="/order" className="block">
              Buyurtma
            </NavLink>
            <NavLink to="/about" className="block">
              Biz haqimizda
            </NavLink>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
