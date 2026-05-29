import { useState, useEffect, useCallback } from 'react';
import { reportAPI } from '../services/api';

const fmtRWF = (amount) => `RWF ${Number(amount).toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;

const PaymentStatusReport = () => {
  const [filters, setFilters] = useState({ startDate: '', endDate: '', status: '' });
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchReport = useCallback(async (currentFilters) => {
    try {
      setLoading(true);
      setError('');
      const params = {};
      if (currentFilters.startDate) params.startDate = currentFilters.startDate;
      if (currentFilters.endDate) params.endDate = currentFilters.endDate;
      if (currentFilters.status) params.status = currentFilters.status;
      const { data: result } = await reportAPI.getPaymentStatus(params);
      setData(result);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load report');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchReport(filters);
  }, []);

  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    fetchReport(filters);
  };

  return (
    <div className="space-y-4 md:space-y-6">
      <h2 className="text-xl md:text-2xl font-bold text-gray-800">Payment Status Report</h2>

      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 items-start sm:items-end bg-white p-4 rounded-xl shadow-sm border border-gray-100">
        <div className="w-full sm:w-auto">
          <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
          <input
            type="date" name="startDate" value={filters.startDate} onChange={handleChange}
            className="w-full sm:w-auto border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:ring-2 focus:ring-rwanda-blue focus:border-rwanda-blue outline-none"
          />
        </div>
        <div className="w-full sm:w-auto">
          <label className="block text-sm font-medium text-gray-700 mb-1">End Date</label>
          <input
            type="date" name="endDate" value={filters.endDate} onChange={handleChange}
            className="w-full sm:w-auto border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:ring-2 focus:ring-rwanda-blue focus:border-rwanda-blue outline-none"
          />
        </div>
        <div className="w-full sm:w-auto">
          <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
          <select
            name="status" value={filters.status} onChange={handleChange}
            className="w-full sm:w-auto border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:ring-2 focus:ring-rwanda-blue focus:border-rwanda-blue outline-none"
          >
            <option value="">All</option>
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
            <option value="failed">Failed</option>
            <option value="refunded">Refunded</option>
          </select>
        </div>
        <button type="submit" className="btn-primary w-full sm:w-auto">Generate</button>
      </form>

      {loading && (
        <div className="flex items-center justify-center py-8" role="status" aria-live="polite">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-rwanda-blue" />
          <span className="sr-only">Loading report...</span>
        </div>
      )}
      {error && <div role="alert" className="bg-red-50 border border-red-200 text-red-700 rounded-lg px-4 py-3 text-sm">{error}</div>}

      {data && !loading && (
        <>
          <div className="grid grid-cols-2 md:grid-cols-6 gap-3 md:gap-4">
            <div className="bg-white p-3 md:p-4 rounded-xl shadow-sm border border-gray-100">
              <p className="text-gray-500 text-xs md:text-sm">Total Payments</p>
              <p className="text-lg md:text-2xl font-bold mt-1">{data.summary.total}</p>
            </div>
            <div className="bg-white p-3 md:p-4 rounded-xl shadow-sm border border-gray-100">
              <p className="text-gray-500 text-xs md:text-sm">Total Amount</p>
              <p className="text-lg md:text-2xl font-bold mt-1 text-rwanda-blue">{fmtRWF(data.summary.totalAmount)}</p>
            </div>
            <div className="bg-white p-3 md:p-4 rounded-xl shadow-sm border border-gray-100">
              <p className="text-gray-500 text-xs md:text-sm">Pending</p>
              <p className="text-lg md:text-2xl font-bold mt-1 text-yellow-600">{data.summary.byStatus.pending}</p>
            </div>
            <div className="bg-white p-3 md:p-4 rounded-xl shadow-sm border border-gray-100">
              <p className="text-gray-500 text-xs md:text-sm">Completed</p>
              <p className="text-lg md:text-2xl font-bold mt-1 text-rwanda-green">{data.summary.byStatus.completed}</p>
            </div>
            <div className="bg-white p-3 md:p-4 rounded-xl shadow-sm border border-gray-100">
              <p className="text-gray-500 text-xs md:text-sm">Failed</p>
              <p className="text-lg md:text-2xl font-bold mt-1 text-red-600">{data.summary.byStatus.failed}</p>
            </div>
            <div className="bg-white p-3 md:p-4 rounded-xl shadow-sm border border-gray-100">
              <p className="text-gray-500 text-xs md:text-sm">Refunded</p>
              <p className="text-lg md:text-2xl font-bold mt-1 text-purple-600">{data.summary.byStatus.refunded}</p>
            </div>
          </div>

          {data.payments.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-xl shadow-sm border border-gray-100">
              <svg className="w-16 h-16 mx-auto text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <p className="mt-4 text-gray-500 text-sm">No payments found for the selected filters.</p>
            </div>
          ) : (
            <div className="table-container" role="region" aria-label="Payment status report table">
              <div className="min-w-[600px]">
                <table className="w-full" aria-label="Filtered payment records">
                  <thead className="bg-gray-50">
                    <tr>
                      <th scope="col" className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Transaction</th>
                      <th scope="col" className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</th>
                      <th scope="col" className="text-right px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                      <th scope="col" className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Method</th>
                      <th scope="col" className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                      <th scope="col" className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {data.payments.map((p) => (
                      <tr key={p._id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-4 py-3 text-sm font-mono text-gray-600">{p.transactionId}</td>
                        <td className="px-4 py-3 text-sm text-gray-800">{p.customer?.name}</td>
                        <td className="px-4 py-3 text-sm text-right font-semibold text-gray-800">{fmtRWF(p.amount)}</td>
                        <td className="px-4 py-3 text-sm capitalize text-gray-600">{p.method.replace('_', ' ')}</td>
                        <td className="px-4 py-3 text-sm">
                          <span className={`status-badge ${
                            p.status === 'completed' ? 'bg-rwanda-green/10 text-rwanda-green' :
                            p.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                            p.status === 'failed' ? 'bg-red-100 text-red-800' :
                            p.status === 'refunded' ? 'bg-purple-100 text-purple-800' :
                            'bg-gray-100 text-gray-800'
                          }`}>{p.status}</span>
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-500">{new Date(p.paidAt).toLocaleDateString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default PaymentStatusReport;