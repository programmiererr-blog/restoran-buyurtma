import React, { useEffect, useState, useMemo, useCallback } from 'react';
import Menu from '../components/Menu';
import { getMenu } from '../services/api';
import { useCartDispatch } from '../context/CartContext';

const MenuPage = () => {
  const [menu, setMenu] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Barchasi');
  const [priceRange, setPriceRange] = useState([0, 100000]);
  const dispatch = useCartDispatch();

  useEffect(() => {
    getMenu().then(setMenu);
  }, []);

  const filtered = useMemo(() => {
    let res = menu;
    if (search) {
      const q = search.toLowerCase();
      res = res.filter(i => i.name.toLowerCase().includes(q));
    }
    if (category && category !== 'Barchasi') {
      res = res.filter(i => i.category === category);
    }
    res = res.filter(i => i.price >= priceRange[0] && i.price <= priceRange[1]);
    return res;
  }, [menu, search, category, priceRange]);

  const addToCart = item => dispatch({ type: 'ADD_ITEM', payload: item });

  const debouncedSearch = useCallback(
    debounce(val => setSearch(val), 300),
    []
  );

  function debounce(fn, ms) {
    let timer;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => fn(...args), ms);
    };
  }

  return (
    <div className="py-8 max-w-7xl mx-auto px-4">
      <h1 className="text-2xl font-bold mb-4">Menyu</h1>
      <div className="mb-4 flex flex-wrap gap-2">
        <input
          type="text"
          placeholder="Qidirish..."
          onChange={e => debouncedSearch(e.target.value)}
          className="border px-3 py-2 rounded flex-grow"
        />
        <select
          onChange={e => setCategory(e.target.value)}
          className="border px-3 py-2 rounded"
        >
          <option>Barchasi</option>
          <option>Milliy taomlar</option>
          <option>Fast Food</option>
          <option>Salatlar</option>
          <option>Ichimliklar</option>
          <option>Desertlar</option>
          <option>Milliy nonlar</option>
        </select>
        <div className="flex items-center space-x-2">
          <label>Narx:</label>
          <input
            type="number"
            placeholder="min"
            onChange={e => setPriceRange([Number(e.target.value), priceRange[1]])}
            className="border px-2 py-1 rounded w-20"
          />
          <input
            type="number"
            placeholder="max"
            onChange={e => setPriceRange([priceRange[0], Number(e.target.value)])}
            className="border px-2 py-1 rounded w-20"
          />
        </div>
      </div>
      <Menu items={filtered} onAdd={addToCart} />
    </div>
  );
};

export default MenuPage;