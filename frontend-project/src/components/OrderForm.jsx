import { useState, useEffect, useId } from 'react';

const initialItem = { itemName: '', quantity: 1, price: 0 };

const fmtRWF = (amount) => `RWF ${Number(amount).toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;

const OrderForm = ({ onSubmit, initialData, onCancel, customers }) => {
  const [form, setForm] = useState({
    customer: '',
    items: [{ ...initialItem }],
  });

  useEffect(() => {
    if (initialData) {
      setForm({
        customer: initialData.customer?._id || '',
        items: initialData.items || [{ ...initialItem }],
      });
    }
  }, [initialData]);

  const handleItemChange = (index, field, value) => {
    const items = [...form.items];
    items[index] = { ...items[index], [field]: field === 'itemName' ? value : Number(value) };
    setForm({ ...form, items });
  };

  const addItem = () => {
    setForm({ ...form, items: [...form.items, { ...initialItem }] });
  };

  const removeItem = (index) => {
    if (form.items.length === 1) return;
    setForm({ ...form, items: form.items.filter((_, i) => i !== index) });
  };

  const total = form.items.reduce((sum, item) => sum + item.quantity * item.price, 0);

  const generateId = (prefix) => `${prefix}-${Math.random().toString(36).slice(2, 7)}`;
  const customerId = useId();

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ customer: form.customer, items: form.items });
    if (!initialData) setForm({ customer: '', items: [{ ...initialItem }] });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 bg-white p-4 md:p-6 rounded-xl shadow-sm border border-gray-100" aria-label={initialData ? 'Edit order form' : 'Create order form'}>
      <h3 className="text-base md:text-lg font-semibold text-gray-800">{initialData ? 'Edit Order' : 'Create Order'}</h3>

      <div>
        <label htmlFor={customerId} className="block text-sm font-medium text-gray-700 mb-1">Customer</label>
        <select
          id={customerId}
          name="customer"
          value={form.customer}
          onChange={(e) => setForm({ ...form, customer: e.target.value })}
          required
          aria-required="true"
          className="w-full border border-gray-300 rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-rwanda-blue focus:border-rwanda-blue outline-none text-sm"
        >
          <option value="">Select customer</option>
          {customers.map((c) => (
            <option key={c._id} value={c._id}>{c.name} - {c.email}</option>
          ))}
        </select>
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">Items</label>
        {form.items.map((item, idx) => {
          const itemNameId = `${generateId('item-name')}`;
          const qtyId = `${generateId('qty')}`;
          const priceId = `${generateId('price')}`;
          return (
            <div key={idx} className="flex flex-col sm:flex-row gap-2 items-start sm:items-end" role="group" aria-label={`Item ${idx + 1}`}>
              <div className="flex-1 w-full">
                <input
                  id={itemNameId}
                  placeholder="Item name"
                  value={item.itemName}
                  onChange={(e) => handleItemChange(idx, 'itemName', e.target.value)}
                  required
                  aria-required="true"
                  aria-label={`Item ${idx + 1} name`}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-rwanda-blue focus:border-rwanda-blue outline-none text-sm"
                />
              </div>
              <div className="flex gap-2 w-full sm:w-auto">
                <div className="w-20">
                  <input
                    id={qtyId}
                    type="number" placeholder="Qty" min="1"
                    value={item.quantity}
                    onChange={(e) => handleItemChange(idx, 'quantity', e.target.value)}
                    required
                    aria-required="true"
                    aria-label={`Item ${idx + 1} quantity`}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-rwanda-blue focus:border-rwanda-blue outline-none text-sm"
                  />
                </div>
                <div className="w-28">
                  <input
                    id={priceId}
                    type="number" placeholder="Price (RWF)" min="0" step="1"
                    value={item.price}
                    onChange={(e) => handleItemChange(idx, 'price', e.target.value)}
                    required
                    aria-required="true"
                    aria-label={`Item ${idx + 1} price in RWF`}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-rwanda-blue focus:border-rwanda-blue outline-none text-sm"
                  />
                </div>
                <button type="button" onClick={() => removeItem(idx)} className="text-red-400 hover:text-red-600 px-2 py-2.5" aria-label={`Remove item ${idx + 1}`}>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </div>
          );
        })}
        <button type="button" onClick={addItem} className="text-rwanda-blue text-sm hover:text-blue-700 font-medium">
          + Add item
        </button>
      </div>

      <p className="text-right text-base md:text-lg font-bold text-gray-800" aria-live="polite" aria-atomic="true">
        Total: {fmtRWF(total)}
      </p>

      <div className="flex gap-3 pt-2">
        <button type="submit" className="btn-primary">
          {initialData ? 'Update' : 'Create'}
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

export default OrderForm;