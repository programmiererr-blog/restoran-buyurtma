import React from 'react';

const Footer = () => (
  <footer className="bg-gray-800 text-gray-300 py-6">
    <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-4">
      <div>
        <h3 className="font-semibold">Manzil</h3>
        <p>Toshkent, O'zbekiston</p>
      </div>
      <div>
        <h3 className="font-semibold">Ish vaqti</h3>
        <p>Har kuni 09:00 - 23:00</p>
      </div>
      <div>
        <h3 className="font-semibold">Bog'lanish</h3>
        <p>+998 90 123 45 67</p>
        <div className="flex space-x-2 mt-2">
          <a href="#" aria-label="Facebook">F</a>
          <a href="#" aria-label="Instagram">I</a>
          <a href="#" aria-label="Telegram">T</a>
        </div>
      </div>
    </div>
    <div className="text-center mt-4 text-sm">
      &copy; {new Date().getFullYear()} Oshxona. Barcha huquqlar himoyalangan.
    </div>
  </footer>
);

export default Footer;