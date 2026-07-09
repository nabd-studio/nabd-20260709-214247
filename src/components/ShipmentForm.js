import React, { useState } from 'react';
import './ShipmentForm.css';

function ShipmentForm({ onAdd }) {
  const [formData, setFormData] = useState({
    origin: '',
    destination: '',
    weight: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.origin || !formData.destination || !formData.weight) {
      alert('يرجى ملء جميع الحقول');
      return;
    }
    onAdd({
      origin: formData.origin,
      destination: formData.destination,
      weight: Number(formData.weight),
      status: 'قيد التجميع',
    });
    setFormData({ origin: '', destination: '', weight: '' });
  };

  return (
    <div className="shipment-form-container">
      <h2>إضافة شحنة جديدة</h2>
      <form onSubmit={handleSubmit} className="shipment-form">
        <div className="form-group">
          <label htmlFor="origin">مدينة المصدر</label>
          <input
            type="text"
            id="origin"
            name="origin"
            value={formData.origin}
            onChange={handleChange}
            placeholder="مثال: الرياض"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="destination">مدينة الوجهة</label>
          <input
            type="text"
            id="destination"
            name="destination"
            value={formData.destination}
            onChange={handleChange}
            placeholder="مثال: جدة"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="weight">الوزن (كجم)</label>
          <input
            type="number"
            id="weight"
            name="weight"
            value={formData.weight}
            onChange={handleChange}
            placeholder="مثال: 50"
            min="1"
            required
          />
        </div>
        <button type="submit" className="btn-submit">إضافة الشحنة</button>
      </form>
    </div>
  );
}

export default ShipmentForm;