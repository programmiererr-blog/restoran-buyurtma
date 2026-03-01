import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { postOrder } from '../services/api';

const OrderForm = ({ onSuccess }) => {
  const [form, setForm] = useState({ name: '', phone: '', address: '', time: 'now', payment: 'cash', note: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    // basic validation
    if (!form.name || !form.phone || !form.address) {
      alert('Iltimos, barcha majburiy maydonlarni toliq to\'ldiring');
      return;
    }
    setLoading(true);
    try {
      const res = await postOrder(form);
      setLoading(false);
      alert('Buyurtma yuborildi!');
      onSuccess && onSuccess();
      setForm({ name: '', phone: '', address: '', time: 'now', payment: 'cash', note: '' });
    } catch (err) {
      setLoading(false);
      alert('Xatolik yuz berdi');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-lg mx-auto bg-white p-6 shadow rounded">
      <h2 className="text-xl font-semibold mb-4">Buyurtma berish</h2>
      <div className="mb-3">
        <label className="block mb-1">Ism *</label>
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded"
          required
        />
      </div>
      <div className="mb-3">
        <label className="block mb-1">Telefon *</label>
        <input
          type="tel"
          name="phone"
          value={form.phone}
          onChange={handleChange}
          pattern="\+998 [0-9]{2}-[0-9]{2}-[0-9]{2}"
          placeholder="+998 __-__-__"
          className="w-full border px-3 py-2 rounded"
          required
        />
      </div>
      <div className="mb-3">
        <label className="block mb-1">Manzil *</label>
        <input
          type="text"
          name="address"
          value={form.address}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded"
          required
        />
      </div>
      <div className="mb-3">
        <label className="block mb-1">Buyurtma vaqti</label>
        <select
          name="time"
          value={form.time}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded"
        >
          <option value="now">Hozir</option>
          <option value="scheduled">Belgilanadigan vaqt</option>
        </select>
      </div>
      <div className="mb-3">
        <label className="block mb-1">To'lov turi</label>
        <select
          name="payment"
          value={form.payment}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded"
        >
          <option value="cash">Naqd</option>
          <option value="card">Karta</option>
          <option value="click">Click</option>
        </select>
      </div>
      <div className="mb-3">
        <label className="block mb-1">Izoh</label>
        <textarea
          name="note"
          value={form.note}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded"
        />
      </div>
      <button
        type="submit"
        className="w-full bg-indigo-500 text-white py-2 rounded"
        disabled={loading}
      >
        {loading ? 'Yuborilmoqda...' : 'Yuborish'}
      </button>
    </form>
  );
};

OrderForm.propTypes = {
  onSuccess: PropTypes.func
};

export default OrderForm;
