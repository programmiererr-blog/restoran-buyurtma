import React from 'react';
import { Link } from 'react-router-dom';

const Hero = () => (
  <div className="relative bg-gradient-to-r from-indigo-500 to-pink-500 text-white py-20">
    <div className="max-w-7xl mx-auto px-4 text-center">
      <h1 className="text-4xl sm:text-5xl font-bold mb-4">Mazali Taomlar, Tez Yetkazish</h1>
      <p className="mb-6">50+ taom, 1000+ mijoz, 30min yetkazish</p>
      <div className="space-x-4">
        <Link to="/menu" className="px-6 py-3 bg-white text-indigo-600 rounded-md font-semibold">
          Menyu
        </Link>
        <Link to="/order" className="px-6 py-3 bg-indigo-600 rounded-md font-semibold">
          Buyurtma
        </Link>
      </div>
    </div>
  </div>
);

export default Hero;
