import React, { useState } from 'react';
import './App.css';
import Header from './components/Header';
import ShipmentList from './components/ShipmentList';
import ShipmentForm from './components/ShipmentForm';
import Footer from './components/Footer';

function App() {
  const [shipments, setShipments] = useState([
    { id: 1, origin: 'الرياض', destination: 'جدة', weight: 50, status: 'قيد التجميع' },
    { id: 2, origin: 'دبي', destination: 'أبوظبي', weight: 30, status: 'تم التجميع' },
  ]);

  const addShipment = (shipment) => {
    setShipments([...shipments, { ...shipment, id: Date.now() }]);
  };

  return (
    <div className="App">
      <Header />
      <main className="container">
        <ShipmentForm onAdd={addShipment} />
        <ShipmentList shipments={shipments} />
      </main>
      <Footer />
    </div>
  );
}

export default App;