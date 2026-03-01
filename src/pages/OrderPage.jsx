import React from 'react';
import Cart from '../components/Cart';
import OrderForm from '../components/OrderForm';
import { useCartDispatch } from '../context/CartContext';

const OrderPage = () => {
  const dispatch = useCartDispatch();
  const handleSuccess = () => {
    dispatch({ type: 'CLEAR_CART' });
  };

  return (
    <div className="py-8 max-w-7xl mx-auto px-4 flex flex-col md:flex-row gap-6">
      <div className="md:w-1/2">
        <Cart />
      </div>
      <div className="md:w-1/2">
        <OrderForm onSuccess={handleSuccess} />
      </div>
    </div>
  );
};

export default OrderPage;