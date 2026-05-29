import { useState, useEffect } from 'react';
import { paymentAPI, orderAPI, customerAPI } from '../services/api';
import PaymentForm from '../components/PaymentForm';

const fmtRWF = (amount) => `RWF ${Number(amount).toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;

const Payments = () => {
  const [payments, setPayments] = useState([]);
  const [orders, setOrders] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPayments();
    fetchOrders();
    fetchCustomers();
  }, []);

  const fetchPayments = async () => {
    try {
      const { data } = await paymentAPI.getAll();
      setPayments(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchOrders = async () => {
    try {
      const { data } = await orderAPI.getAll();
      setOrders(data);
    } catch (err) {
      console.error(err);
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
      await paymentAPI.create(formData);
      setShowForm(false);
      fetchPayments();
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpdate = async (formData) => {
    try {
      await paymentAPI.update(editing._id, formData);
      setEditing(null);
      fetchPayments();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this payment record?')) return;
    try {
      await paymentAPI.delete(id);
      fetchPayments();
    } catch (err) {
      console.error(err);
    }
  };

  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-800',
    completed: 'bg-rwanda-green/10 text-rwanda-green',
    failed: 'bg-red-100 text-red-800',
    refunded: 'bg-gray-100 text-gray-800',
  };

  if (loading) return (
    <div className="flex items-center justify-center py-12" role="status" aria-live="polite">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-rwanda-blue" />
      <span className="sr-only">Loading payments...</span>
    </div>
  );

  return (
    <div className="space-y-4 md:space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <h2 className="text-xl md:text-2xl font-bold text-gray-800">Payments</h2>
        <button onClick={() => setShowForm(!showForm)} className="btn-primary">
          {showForm ? 'Cancel' : '+ Record Payment'}
        </button>
      </div>

      {showForm && <PaymentForm onSubmit={handleCreate} onCancel={() => setShowForm(false)} orders={orders} customers={customers} />}
      {editing && <PaymentForm onSubmit={handleUpdate} initialData={editing} onCancel={() => setEditing(null)} orders={orders} customers={customers} />}

      <div className="table-container" role="region" aria-label="Payments table">
        <div className="min-w-[700px]">
          <table className="w-full" aria-label="List of payments">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Transaction</th>
                <th scope="col" className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</th>
                <th scope="col" className="text-right px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                <th scope="col" className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Method</th>
                <th scope="col" className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th scope="col" className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider hidden md:table-cell">Date</th>
                <th scope="col" className="text-right px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {payments.map((p) => (
                <tr key={p._id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 text-sm font-mono text-gray-600">{p.transactionId || '--'}</td>
                  <td className="px-4 py-3 text-sm text-gray-800">{p.customer?.name || '--'}</td>
                  <td className="px-4 py-3 text-sm text-right font-semibold text-gray-800">{fmtRWF(p.amount)}</td>
                  <td className="px-4 py-3 text-sm capitalize text-gray-600">{p.method?.replace('_', ' ')}</td>
                  <td className="px-4 py-3 text-sm">
                    <span className={`status-badge ${statusColors[p.status]}`}>{p.status}</span>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-500 hidden md:table-cell">
                    {p.paidAt ? new Date(p.paidAt).toLocaleDateString() : '--'}
                  </td>
                  <td className="px-4 py-3 text-sm text-right space-x-3">
                    <button onClick={() => setEditing(p)} className="text-rwanda-blue hover:text-blue-700 font-medium" aria-label={`Edit payment ${p.transactionId || parseInt(p._id.slice(-6), 16)}`}>Edit</button>
                    <button onClick={() => handleDelete(p._id)} className="text-red-500 hover:text-red-700 font-medium" aria-label={`Delete payment ${p.transactionId || parseInt(p._id.slice(-6), 16)}`}>Delete</button>
                  </td>
                </tr>
              ))}
              {payments.length === 0 && (
                <tr><td colSpan="7" className="text-center py-8 text-gray-400 text-sm">No payments found</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Payments;