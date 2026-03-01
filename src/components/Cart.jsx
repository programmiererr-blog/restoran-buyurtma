import React from 'react';
import { useCart, useCartDispatch } from '../context/CartContext';
import PropTypes from 'prop-types';

const Cart = () => {
  const { items } = useCart();
  const dispatch = useCartDispatch();

  const total = items.reduce((acc, i) => acc + i.price * i.quantity, 0);

  const changeQty = (id, qty) => {
    if (qty < 1) return;
    dispatch({ type: 'UPDATE_QUANTITY', payload: { id, quantity: qty } });
  };

  const remove = id => dispatch({ type: 'REMOVE_ITEM', payload: id });

  return (
    <div className="max-w-lg mx-auto bg-white p-4 shadow rounded">
      <h2 className="text-xl font-semibold mb-4">Savatcha</h2>
      {items.length === 0 ? (
        <p>Savatcha bo'sh</p>
      ) : (
        <>
          <ul className="space-y-4">
            {items.map(i => (
              <li key={i.id} className="flex justify-between items-center">
                <div className="flex items-center space-x-3">
                  {i.image && (
                    <img
                      src={i.image}
                      alt={i.name}
                      className="w-16 h-16 object-cover rounded"
                      onError={e => { e.target.onerror = null; e.target.src = '/images/placeholder.jpg'; }}
                    />
                  )}
                  <div>
                    <p className="font-medium">{i.name}</p>
                    <p className="text-sm text-gray-600">{i.price} UZS</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <input
                    type="number"
                    value={i.quantity}
                    onChange={e => changeQty(i.id, parseInt(e.target.value, 10))}
                    className="w-16 border rounded px-2 py-1"
                  />
                  <button onClick={() => remove(i.id)} className="text-red-500">
                    &times;
                  </button>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-4 text-right font-bold">Jami: {total} UZS</div>
        </>
      )}
    </div>
  );
};

Cart.propTypes = {};

export default Cart;