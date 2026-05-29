import { useState, useEffect } from 'react';
import { orderAPI, customerAPI } from '../services/api';
import OrderForm from '../components/OrderForm';

const fmtRWF = (amount) => `RWF ${Number(amount).toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
    fetchCustomers();
  }, []);

  const fetchOrders = async () => {
    try {
      const { data } = await orderAPI.getAll();
      setOrders(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchCustomers = async () => {
    try {
      const { data } = await customerAPI.getAll();
      setCustomers(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreate = async (formData) => {
    try {
      await orderAPI.create(formData);
      setShowForm(false);
      fetchOrders();
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpdate = async (formData) => {
    try {
      await orderAPI.update(editing._id, formData);
      setEditing(null);
      fetchOrders();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this order?')) return;
    try {
      await orderAPI.delete(id);
      fetchOrders();
    } catch (err) {
      console.error(err);
    }
  };

  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-800',
    processing: 'bg-blue-100 text-blue-800',
    completed: 'bg-rwanda-green/10 text-rwanda-green',
    cancelled: 'bg-red-100 text-red-800',
  };

  if (loading) return (
    <div className="flex items-center justify-center py-12" role="status" aria-live="polite">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-rwanda-blue" />
      <span className="sr-only">Loading orders...</span>
    </div>
  );

  return (
    <div className="space-y-4 md:space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <h2 className="text-xl md:text-2xl font-bold text-gray-800">Orders</h2>
        <button onClick={() => setShowForm(!showForm)} className="btn-primary">
          {showForm ? 'Cancel' : '+ Create Order'}
        </button>
      </div>

      {showForm && <OrderForm onSubmit={handleCreate} onCancel={() => setShowForm(false)} customers={customers} />}
      {editing && <OrderForm onSubmit={handleUpdate} initialData={editing} onCancel={() => setEditing(null)} customers={customers} />}

      <div className="table-container" role="region" aria-label="Orders table">
        <div className="min-w-[600px]">
          <table className="w-full" aria-label="List of orders">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Order ID</th>
                <th scope="col" className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</th>
                <th scope="col" className="text-right px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Items</th>
                <th scope="col" className="text-right px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Total</th>
                <th scope="col" className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th scope="col" className="text-right px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {orders.map((o, idx) => (
                <tr key={o._id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 text-sm font-mono text-gray-600">{idx + 1}</td>
                  <td className="px-4 py-3 text-sm text-gray-800">{o.customer?.name || 'Deleted'}</td>
                  <td className="px-4 py-3 text-sm text-right text-gray-600">{o.items?.length || 0}</td>
                  <td className="px-4 py-3 text-sm text-right font-semibold text-gray-800">{fmtRWF(o.totalAmount)}</td>
                  <td className="px-4 py-3 text-sm">
                    <span className={`status-badge ${statusColors[o.status]}`}>{o.status}</span>
                  </td>
                  <td className="px-4 py-3 text-sm text-right space-x-3">
                    <button onClick={() => setEditing(o)} className="text-rwanda-blue hover:text-blue-700 font-medium" aria-label={`Edit order ${idx + 1}`}>Edit</button>
                    <button onClick={() => handleDelete(o._id)} className="text-red-500 hover:text-red-700 font-medium" aria-label={`Delete order ${idx + 1}`}>Delete</button>
                  </td>
                </tr>
              ))}
              {orders.length === 0 && (
                <tr><td colSpan="6" className="text-center py-8 text-gray-400 text-sm">No orders found</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Orders;