import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import DashboardSummary from './components/DashboardSummary';
import OrderTable from './components/OrderTable';
import OrderForm from './components/OrderForm';
import MemberList from './components/MemberList';

const API_URL = 'http://localhost:3000/orders';

export default function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setOrders(data);
    } catch (err) {
      console.error('Gagal mengambil data dari NestJS:', err);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleAddOrder = async (newOrder) => {
    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newOrder),
      });
      const result = await res.json();

      if (!res.ok) {
        alert(Array.isArray(result.message) ? result.message.join('\n') : result.message);
        return;
      }

      setOrders([...orders, result]);
      setCurrentPage('table');
      alert('Pesanan berhasil disimpan ke server NestJS!');
    } catch (err) {
      alert('Gagal terhubung ke server backend.');
    }
  };

  const handleUpdateOrder = async (id, updatedFields) => {
    try {
      const res = await fetch(`${API_URL}/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedFields),
      });
      if (res.ok) {
        const updatedOrder = await res.json();
        setOrders(orders.map((o) => (o.id === id ? updatedOrder : o)));
      }
    } catch (err) {
      alert('Gagal memperbarui data.');
    }
  };

  const handleDeleteOrder = async (id) => {
    if (!confirm(`Yakin ingin menghapus pesanan #SBZ-${id}?`)) return;
    try {
      const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setOrders(orders.filter((o) => o.id !== id));
      }
    } catch (err) {
      alert('Gagal menghapus data.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 text-gray-800 font-sans">
      <Navbar currentPage={currentPage} setPage={setCurrentPage} />
      <main className="container mx-auto">
        {currentPage === 'dashboard' && <DashboardSummary orders={orders} />}
        {currentPage === 'table' && (
          <OrderTable
            orders={orders}
            onUpdateOrder={handleUpdateOrder}
            onDeleteOrder={handleDeleteOrder}
          />
        )}
        {currentPage === 'form' && <OrderForm onAddOrder={handleAddOrder} />}
        {currentPage === 'member' && <MemberList />}
      </main>
    </div>
  );
}