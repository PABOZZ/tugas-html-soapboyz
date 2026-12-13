import React, { useState } from 'react';

export default function OrderForm({ onAddOrder }) {
  const [rawChat, setRawChat] = useState('');
  const [isLoadingAi, setIsLoadingAi] = useState(false);
  const [aiNotice, setAiNotice] = useState('');
  const [aiError, setAiError] = useState('');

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

  const handleGenerateDraft = async () => {
    if (!rawChat.trim()) {
      setAiError('Masukkan teks pesan pelanggan terlebih dahulu.');
      return;
    }

    setIsLoadingAi(true);
    setAiError('');
    setAiNotice('');

    try {
      const token =
        localStorage.getItem('token') || 'soapboyz-admin-session-token';
      const res = await fetch('http://localhost:3000/ai/parse-order', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ rawText: rawChat }),
      });

      const data = await res.json();

      if (!res.ok) {
        const msg = Array.isArray(data.message)
          ? data.message.join(', ')
          : data.message || 'Gagal memproses draf AI.';
        setAiError(msg);
        return;
      }

      // Mengisi form hanya sebagai draf (Human-in-the-Loop)
      setCustomerName(data.customerName);
      setService(data.service);
      setPrice(data.price);
      setIsPaid(data.isPaid);
      setAiNotice(
        'Draf berhasil diisi oleh AI. Periksa kembali isian di bawah sebelum menekan "Simpan ke Backend".',
      );
    } catch {
      setAiError('Tidak dapat terhubung ke server backend.');
    } finally {
      setIsLoadingAi(false);
    }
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
    setRawChat('');
    setAiNotice('');
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Tambah Pesanan Baru</h2>

      <div className="bg-indigo-50 border border-indigo-200 p-5 rounded-lg shadow-sm max-w-lg mb-6">
        <h3 className="font-semibold text-indigo-900 mb-1">
          Asisten Draf Pesanan (AI)
        </h3>
        <p className="text-xs text-indigo-700 mb-3">
          Tempel pesan chat dari pelanggan. AI akan mengekstrak draf form tanpa menyimpannya otomatis.
        </p>
        <textarea
          rows={3}
          value={rawChat}
          onChange={(e) => setRawChat(e.target.value)}
          placeholder='Contoh: "Halo min, atas nama Rizky mau layanan Unyellowing, sudah transfer lunas ya"'
          className="w-full border border-indigo-300 p-2 rounded text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 mb-3"
        />
        <button
          type="button"
          onClick={handleGenerateDraft}
          disabled={isLoadingAi}
          className="bg-indigo-600 text-white px-4 py-2 rounded text-sm font-medium hover:bg-indigo-700 disabled:opacity-50"
        >
          {isLoadingAi ? 'Memproses Draf...' : 'Buat Draf dengan AI'}
        </button>

        {aiError && (
          <div className="mt-3 p-2.5 bg-red-100 border border-red-300 text-red-800 text-xs rounded">
            {aiError}
          </div>
        )}
        {aiNotice && (
          <div className="mt-3 p-2.5 bg-amber-100 border border-amber-300 text-amber-900 text-xs rounded">
            {aiNotice}
          </div>
        )}
      </div>

      <div className="bg-white p-6 rounded-lg shadow max-w-lg">
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-gray-700 font-medium mb-2">
              Nama Pelanggan
            </label>
            <input
              type="text"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              className="w-full border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Minimal 3 karakter..."
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 font-medium mb-2">
              Pilih Layanan
            </label>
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
            <label className="block text-gray-700 font-medium mb-2">
              Harga (Rp)
            </label>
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
            <label htmlFor="isPaid" className="text-gray-700 text-sm">
              Sudah Lunas
            </label>
          </div>
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 w-full"
          >
            Simpan ke Backend
          </button>
        </form>
      </div>
    </div>
  );
}