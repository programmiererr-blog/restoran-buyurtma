import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';

const Reviews = ({ reviews }) => {
  const [idx, setIdx] = useState(0);
  const [all, setAll] = React.useState(reviews);
  const [form, setForm] = React.useState({ name: '', rating: 5, comment: '' });

  // keep `all` in sync with incoming prop and reset index when list changes
  useEffect(() => {
    setAll(reviews);
    setIdx(0);
  }, [reviews]);

  useEffect(() => {
    const t = setInterval(() => {
      setIdx(i => (i + 1) % all.length);
    }, 4000);
    return () => clearInterval(t);
  }, [all.length]);

  if (all.length === 0) return null;

  const handleSubmit = e => {
    e.preventDefault();
    setAll(a => [
      ...a,
      { ...form, id: Date.now(), avatar: '/images/user-default.jpg', date: new Date().toISOString().split('T')[0] }
    ]);
    setForm({ name: '', rating: 5, comment: '' });
  };

  return (
    <div className="py-8 bg-white">
      <h2 className="text-2xl font-bold text-center mb-6">Mijoz fikrlari</h2>
      <div className="max-w-xl mx-auto text-center">
        <img
          src={all[idx].avatar}
          alt={all[idx].name}
          className="w-20 h-20 rounded-full mx-auto mb-4 object-cover"
          loading="lazy"
        />
        <p className="font-semibold">{all[idx].name}</p>
        <p className="text-yellow-500">
          {'★'.repeat(all[idx].rating) + '☆'.repeat(5 - all[idx].rating)}
        </p>
        <p className="mt-2 text-gray-600">"{all[idx].comment}"</p>
        <p className="text-sm text-gray-400 mt-1">{all[idx].date}</p>
      </div>
      <form onSubmit={handleSubmit} className="max-w-md mx-auto mt-8">
        <h3 className="text-lg font-semibold mb-2">Fikr qoldirish</h3>
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
          placeholder="Ismingiz"
          className="w-full border px-3 py-2 rounded mb-2"
          required
        />
        <select
          name="rating"
          value={form.rating}
          onChange={e => setForm(f => ({ ...f, rating: Number(e.target.value) }))}
          className="w-full border px-3 py-2 rounded mb-2"
        >
          {[5,4,3,2,1].map(n => <option key={n} value={n}>{n}</option>)}
        </select>
        <textarea
          name="comment"
          value={form.comment}
          onChange={e => setForm(f => ({ ...f, comment: e.target.value }))}
          placeholder="Fikringiz"
          className="w-full border px-3 py-2 rounded mb-2"
          required
        />
        <button className="bg-indigo-500 text-white px-4 py-2 rounded">
          Yuborish
        </button>
      </form>
    </div>
  );
};

Reviews.propTypes = {
  reviews: PropTypes.array.isRequired
};

export default Reviews;