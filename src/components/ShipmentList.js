import React from 'react';
import './ShipmentList.css';

function ShipmentList({ shipments }) {
  return (
    <div className="shipment-list-container">
      <h2>الشحنات المتاحة للتجميع</h2>
      {shipments.length === 0 ? (
        <p className="no-shipments">لا توجد شحنات حالياً. أضف شحنة جديدة.</p>
      ) : (
        <div className="shipment-grid">
          {shipments.map((shipment) => (
            <div key={shipment.id} className="shipment-card">
              <div className="shipment-header">
                <span className="shipment-id"># {shipment.id}</span>
                <span className={`status ${shipment.status === 'تم التجميع' ? 'completed' : 'pending'}`}>
                  {shipment.status}
                </span>
              </div>
              <div className="shipment-details">
                <p><strong>المصدر:</strong> {shipment.origin}</p>
                <p><strong>الوجهة:</strong> {shipment.destination}</p>
                <p><strong>الوزن:</strong> {shipment.weight} كجم</p>
              </div>
              <button className="btn-join">انضم للتجميع</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ShipmentList;