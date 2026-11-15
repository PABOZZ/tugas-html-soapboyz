import React, { useState } from 'react';

export default function OrderForm({ onAddOrder }) {
  const [customerName, setCustomerName] = useState('');
  const [service, setService] = useState('Fast Cleaning');
  const [price, setPrice] = useState(25000);
  const [isPaid, setIsPaid] = useState(false);

  const handleServiceChange = (selectedService) => {
    setService(selectedService);
    if (selectedService === 'Fast Cleaning') setPrice(25000);
    else if (selectedService === 'Deep Cleaning') setPrice(45000);
    else setPrice(60000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!customerName.trim()) {
      alert('Nama Pelanggan tidak boleh kosong!');
      return;
    }

    await onAddOrder({
      customerName,
      service,
      price: Number(price),
      isPaid,
    });

    setCustomerName('');
    setIsPaid(false);
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Tambah Pesanan Baru</h2>
      <div className="bg-white p-6 rounded-lg shadow max-w-lg">
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-gray-700 font-medium mb-2">Nama Pelanggan</label>
            <input
              type="text"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              className="w-full border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Minimal 3 karakter..."
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 font-medium mb-2">Pilih Layanan</label>
            <select
              value={service}
              onChange={(e) => handleServiceChange(e.target.value)}
              className="w-full border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="Fast Cleaning">Fast Cleaning (Rp 25.000)</option>
              <option value="Deep Cleaning">Deep Cleaning (Rp 45.000)</option>
              <option value="Unyellowing">Unyellowing (Rp 60.000)</option>
            </select>
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 font-medium mb-2">Harga (Rp)</label>
            <input
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="w-full border border-gray-300 p-2 rounded bg-gray-50"
            />
          </div>
          <div className="mb-6 flex items-center gap-2">
            <input
              id="isPaid"
              type="checkbox"
              checked={isPaid}
              onChange={(e) => setIsPaid(e.target.checked)}
              className="w-4 h-4"
            />
            <label htmlFor="isPaid" className="text-gray-700 text-sm">Sudah Lunas</label>
          </div>
          <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 w-full">
            Simpan ke Backend
          </button>
        </form>
      </div>
    </div>
  );
}