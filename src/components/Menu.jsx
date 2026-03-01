import React, { useState, useMemo } from 'react';
import PropTypes from 'prop-types';
import MenuItem from './MenuItem';

const categories = ['Barchasi', 'Milliy taomlar', 'Fast Food', 'Salatlar', 'Ichimliklar', 'Desertlar', "Milliy nonlar"];

const Menu = ({ items, onAdd }) => {
  const [active, setActive] = useState('Barchasi');

  const filtered = useMemo(() => {
    if (active === 'Barchasi') return items;
    return items.filter(i => i.category === active);
  }, [active, items]);

  return (
    <div className="py-8">
      <div className="flex justify-center mb-6 flex-wrap gap-2">
        {categories.map(cat => (
          <button
            key={cat}
            className={`px-3 py-1 rounded ${active === cat ? 'bg-indigo-500 text-white' : 'bg-gray-200'}`}
            onClick={() => setActive(cat)}
          >
            {cat}
          </button>
        ))}
      </div>
      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {filtered.map(item => (
          <MenuItem key={item.id} item={item} onAdd={() => onAdd(item)} />
        ))}
      </div>
    </div>
  );
};

Menu.propTypes = {
  items: PropTypes.array.isRequired,
  onAdd: PropTypes.func.isRequired
};

export default Menu;
