import React from 'react';

export default function OrderItem({ order, onUpdateOrder, onDeleteOrder }) {
  const nextStatus =
    order.status === 'Pesanan Baru'
      ? 'Proses Cuci'
      : order.status === 'Proses Cuci'
      ? 'Selesai'
      : 'Pesanan Baru';

  return (
    <tr className="border-b hover:bg-gray-50">
      <td className="p-4 font-semibold">#SBZ-{order.id}</td>
      <td className="p-4">{order.customerName}</td>
      <td className="p-4">{order.service}</td>
      <td className="p-4">Rp {order.price.toLocaleString('id-ID')}</td>
      <td className="p-4">
        <span
          className={`py-1 px-3 rounded-full text-xs ${
            order.status === 'Selesai'
              ? 'bg-green-200 text-green-800'
              : order.status === 'Proses Cuci'
              ? 'bg-yellow-200 text-yellow-800'
              : 'bg-blue-200 text-blue-800'
          }`}
        >
          {order.status}
        </span>
      </td>
      <td className="p-4">
        <button
          onClick={() => onUpdateOrder(order.id, { isPaid: !order.isPaid })}
          className={`py-1 px-2 rounded text-xs font-medium ${
            order.isPaid ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-700'
          }`}
        >
          {order.isPaid ? 'Lunas' : 'Belum Bayar'}
        </button>
      </td>
      <td className="p-4 space-x-2">
        <button
          onClick={() => onUpdateOrder(order.id, { status: nextStatus })}
          className="bg-amber-500 text-white px-2.5 py-1 rounded text-xs hover:bg-amber-600"
        >
          Ubah Status
        </button>
        <button
          onClick={() => onDeleteOrder(order.id)}
          className="bg-red-600 text-white px-2.5 py-1 rounded text-xs hover:bg-red-700"
        >
          Hapus
        </button>
      </td>
    </tr>
  );
} 