import { useState, useEffect, useId } from 'react';

const initialForm = { name: '', email: '', phone: '', address: { street: '', city: '', state: '', zip: '' } };

const CustomerForm = ({ onSubmit, initialData, onCancel }) => {
  const [form, setForm] = useState(initialForm);
  const nameId = useId();
  const emailId = useId();
  const phoneId = useId();
  const streetId = useId();
  const cityId = useId();
  const stateId = useId();
  const zipId = useId();

  useEffect(() => {
    if (initialData) {
      setForm({
        name: initialData.name || '',
        email: initialData.email || '',
        phone: initialData.phone || '',
        address: {
          street: initialData.address?.street || '',
          city: initialData.address?.city || '',
          state: initialData.address?.state || '',
          zip: initialData.address?.zip || '',
        },
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name.startsWith('address.')) {
      const field = name.split('.')[1];
      setForm(prev => ({ ...prev, address: { ...prev.address, [field]: value } }));
    } else {
      setForm(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
    if (!initialData) setForm(initialForm);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 bg-white p-4 md:p-6 rounded-xl shadow-sm border border-gray-100" aria-label={initialData ? 'Edit customer form' : 'Add customer form'}>
      <h3 className="text-base md:text-lg font-semibold text-gray-800">{initialData ? 'Edit Customer' : 'Add Customer'}</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor={nameId} className="block text-sm font-medium text-gray-700 mb-1">Name</label>
          <input
            id={nameId}
            name="name" value={form.name} onChange={handleChange} required
            aria-required="true"
            className="w-full border border-gray-300 rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-rwanda-blue focus:border-rwanda-blue outline-none text-sm"
          />
        </div>
        <div>
          <label htmlFor={emailId} className="block text-sm font-medium text-gray-700 mb-1">Email</label>
          <input
            id={emailId}
            name="email" type="email" value={form.email} onChange={handleChange} required
            aria-required="true"
            autoComplete="email"
            className="w-full border border-gray-300 rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-rwanda-blue focus:border-rwanda-blue outline-none text-sm"
          />
        </div>
        <div>
          <label htmlFor={phoneId} className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
          <input
            id={phoneId}
            name="phone" value={form.phone} onChange={handleChange} required
            aria-required="true"
            autoComplete="tel"
            className="w-full border border-gray-300 rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-rwanda-blue focus:border-rwanda-blue outline-none text-sm"
          />
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor={streetId} className="block text-sm font-medium text-gray-700 mb-1">Street</label>
          <input
            id={streetId}
            name="address.street" value={form.address.street} onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-rwanda-blue focus:border-rwanda-blue outline-none text-sm"
          />
        </div>
        <div>
          <label htmlFor={cityId} className="block text-sm font-medium text-gray-700 mb-1">City</label>
          <input
            id={cityId}
            name="address.city" value={form.address.city} onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-rwanda-blue focus:border-rwanda-blue outline-none text-sm"
          />
        </div>
        <div>
          <label htmlFor={stateId} className="block text-sm font-medium text-gray-700 mb-1">State</label>
          <input
            id={stateId}
            name="address.state" value={form.address.state} onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-rwanda-blue focus:border-rwanda-blue outline-none text-sm"
          />
        </div>
        <div>
          <label htmlFor={zipId} className="block text-sm font-medium text-gray-700 mb-1">ZIP</label>
          <input
            id={zipId}
            name="address.zip" value={form.address.zip} onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-rwanda-blue focus:border-rwanda-blue outline-none text-sm"
          />
        </div>
      </div>
      <div className="flex gap-3 pt-2">
        <button type="submit" className="btn-primary">
          {initialData ? 'Update' : 'Save'}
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

export default CustomerForm;