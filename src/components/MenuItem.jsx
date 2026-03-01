import React from 'react';
import PropTypes from 'prop-types';
import { motion } from 'framer-motion';

const MenuItem = ({ item, onAdd }) => (
  <motion.div
    whileHover={{ scale: 1.05 }}
    className="border rounded-lg overflow-hidden shadow hover:shadow-lg flex flex-col"
  >
    <img
      src={item.image}
      alt={item.name}
      className="h-40 w-full object-cover"
      loading="lazy"
      onError={e => { e.target.onerror = null; e.target.src = '/images/placeholder.jpg'; }}
    />
    <div className="p-4 flex flex-col flex-grow">
      <h3 className="text-lg font-semibold mb-1">{item.name}</h3>
      <div className="flex flex-wrap gap-1 mb-1">
        {item.popular && <span className="text-xs bg-red-500 text-white px-1 rounded">Mashhur</span>}
        {item.spicy && <span className="text-xs bg-yellow-500 text-white px-1 rounded">Achchiq</span>}
        {item.vegetarian && <span className="text-xs bg-green-500 text-white px-1 rounded">Vegetarian</span>}
      </div>
      <p className="text-sm text-gray-600 flex-grow">{item.description}</p>
      <div className="mt-2 flex items-center justify-between">
        <span className="font-bold">{item.price} UZS</span>
        <button
          onClick={onAdd}
          className="px-2 py-1 bg-indigo-500 text-white rounded"
        >
          Qo'shish
        </button>
      </div>
    </div>
  </motion.div>
);

MenuItem.propTypes = {
  item: PropTypes.object.isRequired,
  onAdd: PropTypes.func.isRequired
};

export default MenuItem;
