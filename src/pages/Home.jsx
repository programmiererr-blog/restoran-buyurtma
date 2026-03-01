import React, { useEffect, useState } from 'react';
import Hero from '../components/Hero';
import Menu from '../components/Menu';
import SpecialOffers from '../components/SpecialOffers';
import Reviews from '../components/Reviews';
import { getMenu, getOffers, getReviews } from '../services/api';
import { useCartDispatch } from '../context/CartContext';

const Home = () => {
  const [menu, setMenu] = useState([]);
  const [offers, setOffers] = useState([]);
  const [reviews, setReviews] = useState([]);
  const dispatch = useCartDispatch();

  useEffect(() => {
    getMenu().then(setMenu);
    getOffers().then(setOffers);
    getReviews().then(setReviews);
  }, []);

  const addToCart = item => dispatch({ type: 'ADD_ITEM', payload: item });

  return (
    <div>
      <Hero />
      <div className="max-w-7xl mx-auto px-4">
        <Menu items={menu} onAdd={addToCart} />
        <SpecialOffers offers={offers} />
        <Reviews reviews={reviews} />
      </div>
    </div>
  );
};

export default Home;
