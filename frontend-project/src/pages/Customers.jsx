import { useState, useEffect } from 'react';
import { customerAPI } from '../services/api';
import CustomerForm from '../components/CustomerForm';

const Customers = () => {
  const [customers, setCustomers] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    try {
      const { data } = await customerAPI.getAll();
      setCustomers(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (formData) => {
    try {
      await customerAPI.create(formData);
      setShowForm(false);
      fetchCustomers();
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpdate = async (formData) => {
    try {
      await customerAPI.update(editing._id, formData);
      setEditing(null);
      fetchCustomers();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this customer?')) return;
    try {
      await customerAPI.delete(id);
      fetchCustomers();
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return (
    <div className="flex items-center justify-center py-12" role="status" aria-live="polite">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-rwanda-blue" />
      <span className="sr-only">Loading customers...</span>
    </div>
  );

  return (
    <div className="space-y-4 md:space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <h2 className="text-xl md:text-2xl font-bold text-gray-800">Customers</h2>
        <button onClick={() => setShowForm(!showForm)} className="btn-primary">
          {showForm ? 'Cancel' : '+ Add Customer'}
        </button>
      </div>

      {showForm && <CustomerForm onSubmit={handleCreate} onCancel={() => setShowForm(false)} />}
      {editing && <CustomerForm onSubmit={handleUpdate} initialData={editing} onCancel={() => setEditing(null)} />}

      <div className="table-container" role="region" aria-label="Customers table">
        <div className="min-w-[500px]">
          <table className="w-full" aria-label="List of customers">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                <th scope="col" className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                <th scope="col" className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider hidden sm:table-cell">Phone</th>
                <th scope="col" className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider hidden md:table-cell">City</th>
                <th scope="col" className="text-right px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {customers.map((c) => (
                <tr key={c._id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 text-sm font-medium text-gray-800">{c.name}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{c.email}</td>
                  <td className="px-4 py-3 text-sm text-gray-600 hidden sm:table-cell">{c.phone}</td>
                  <td className="px-4 py-3 text-sm text-gray-600 hidden md:table-cell">{c.address?.city || '--'}</td>
                  <td className="px-4 py-3 text-sm text-right space-x-3">
                    <button onClick={() => setEditing(c)} className="text-rwanda-blue hover:text-blue-700 font-medium" aria-label={`Edit customer ${c.name}`}>Edit</button>
                    <button onClick={() => handleDelete(c._id)} className="text-red-500 hover:text-red-700 font-medium" aria-label={`Delete customer ${c.name}`}>Delete</button>
                  </td>
                </tr>
              ))}
              {customers.length === 0 && (
                <tr><td colSpan="5" className="text-center py-8 text-gray-400 text-sm">No customers found</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Customers;