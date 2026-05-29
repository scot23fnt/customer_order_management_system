import { useState, useEffect, useId } from 'react';

const initialForm = { order: '', customer: '', amount: '', method: 'cash' };

const PaymentForm = ({ onSubmit, initialData, onCancel, orders, customers }) => {
  const [form, setForm] = useState(initialForm);
  const orderId = useId();
  const customerId = useId();
  const amountId = useId();
  const methodId = useId();

  useEffect(() => {
    if (initialData) {
      setForm({
        order: initialData.order?._id || '',
        customer: initialData.customer?._id || '',
        amount: initialData.amount || '',
        method: initialData.method || 'cash',
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));

    if (name === 'order') {
      const selectedOrder = orders.find(o => o._id === value);
      if (selectedOrder) {
        setForm(prev => ({ ...prev, amount: selectedOrder.totalAmount, customer: selectedOrder.customer?._id || '' }));
      }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ ...form, amount: Number(form.amount) });
    if (!initialData) setForm(initialForm);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 bg-white p-4 md:p-6 rounded-xl shadow-sm border border-gray-100" aria-label={initialData ? 'Edit payment form' : 'Record payment form'}>
      <h3 className="text-base md:text-lg font-semibold text-gray-800">{initialData ? 'Edit Payment' : 'Record Payment'}</h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor={orderId} className="block text-sm font-medium text-gray-700 mb-1">Order</label>
          <select
            id={orderId}
            name="order" value={form.order} onChange={handleChange} required
            aria-required="true"
            className="w-full border border-gray-300 rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-rwanda-blue focus:border-rwanda-blue outline-none text-sm"
          >
            <option value="">Select order</option>
            {orders.map((o, idx) => (
              <option key={o._id} value={o._id}>
                Order {idx + 1} - RWF {Number(o.totalAmount).toLocaleString('en-US')}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor={customerId} className="block text-sm font-medium text-gray-700 mb-1">Customer</label>
          <select
            id={customerId}
            name="customer" value={form.customer} onChange={handleChange} required
            aria-required="true"
            className="w-full border border-gray-300 rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-rwanda-blue focus:border-rwanda-blue outline-none text-sm"
          >
            <option value="">Select customer</option>
            {customers.map((c) => (
              <option key={c._id} value={c._id}>{c.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor={amountId} className="block text-sm font-medium text-gray-700 mb-1">Amount (RWF)</label>
          <input
            id={amountId}
            name="amount" type="number" min="0" step="1"
            value={form.amount} onChange={handleChange} required
            aria-required="true"
            className="w-full border border-gray-300 rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-rwanda-blue focus:border-rwanda-blue outline-none text-sm"
          />
        </div>
        <div>
          <label htmlFor={methodId} className="block text-sm font-medium text-gray-700 mb-1">Method</label>
          <select
            id={methodId}
            name="method" value={form.method} onChange={handleChange} required
            aria-required="true"
            className="w-full border border-gray-300 rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-rwanda-blue focus:border-rwanda-blue outline-none text-sm"
          >
            <option value="cash">Cash</option>
            <option value="card">Card</option>
            <option value="mobile_money">Mobile Money</option>
            <option value="bank_transfer">Bank Transfer</option>
          </select>
        </div>
      </div>

      <div className="flex gap-3 pt-2">
        <button type="submit" className="btn-primary">
          {initialData ? 'Update' : 'Record Payment'}
        </button>
        {onCancel && (
          <button type="button" onClick={onCancel} className="btn-secondary">
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default PaymentForm;