import React from 'react';
import PropTypes from 'prop-types';

const SpecialOffers = ({ offers }) => (
  <div className="py-8 bg-gray-100">
    <h2 className="text-2xl font-bold text-center mb-6">Maxsus takliflar</h2>
    <div className="max-w-6xl mx-auto grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {offers.map(o => (
        <div key={o.id} className="border rounded-lg overflow-hidden shadow">
          <img
            src={o.image}
            alt={o.title}
            className="h-48 w-full object-cover"
            loading="lazy"
            onError={e => { e.target.onerror = null; e.target.src = '/images/placeholder.jpg'; }}
          />
          <div className="p-4">
            <h3 className="font-semibold text-lg">{o.title}</h3>
            <p className="text-sm text-gray-600">{o.description}</p>
            <div className="mt-2 flex items-center">
              <span className="line-through text-gray-500 mr-2">{o.oldPrice} UZS</span>
              <span className="font-bold text-red-600">{o.price} UZS</span>
            </div>
            <button className="mt-4 px-4 py-2 bg-indigo-500 text-white rounded">
              Sotib olish
            </button>
          </div>
        </div>
      ))}
    </div>
  </div>
);

SpecialOffers.propTypes = {
  offers: PropTypes.array.isRequired
};

export default SpecialOffers;
