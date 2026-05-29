import { useState, useEffect } from 'react';
import { reportAPI } from '../services/api';

const fmtRWF = (amount) => `RWF ${Number(amount).toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;

const DailyReport = () => {
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchReport();
  }, []);

  const fetchReport = async () => {
    try {
      setLoading(true);
      const { data } = await reportAPI.getDaily();
      setReport(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load report');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return (
    <div className="flex items-center justify-center py-12" role="status" aria-live="polite">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-rwanda-blue" />
      <span className="sr-only">Loading daily report...</span>
    </div>
  );
  if (error) return <div role="alert" className="bg-red-50 border border-red-200 text-red-700 rounded-lg px-4 py-3 text-sm">{error}</div>;
  if (!report) return <p className="text-gray-500 text-center py-8">No data available.</p>;

  const cards = [
    { label: 'Total Orders', value: report.orders.total, color: 'text-gray-800' },
    { label: 'Completed Orders', value: report.orders.completed, color: 'text-rwanda-green' },
    { label: 'Pending Orders', value: report.orders.pending, color: 'text-yellow-600' },
    { label: 'Total Payments', value: report.payments.total, color: 'text-gray-800' },
    { label: 'Completed Payments', value: report.payments.completed, color: 'text-rwanda-green' },
    { label: 'Total Revenue', value: fmtRWF(report.payments.totalRevenue), color: 'text-rwanda-blue' },
  ];

  return (
    <div className="space-y-4 md:space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <h2 className="text-xl md:text-2xl font-bold text-gray-800">Daily Report - {report.date}</h2>
        <button onClick={fetchReport} className="btn-primary">Refresh</button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
        {cards.map((card) => (
          <div key={card.label} className="bg-white p-3 md:p-4 rounded-xl shadow-sm border border-gray-100">
            <p className="text-gray-500 text-xs md:text-sm">{card.label}</p>
            <p className={`text-lg md:text-2xl font-bold mt-1 ${card.color}`}>{card.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DailyReport;