import { useState } from 'react';
import DailyReport from '../components/DailyReport';
import PaymentStatusReport from '../components/PaymentStatusReport';

const Reports = () => {
  const [tab, setTab] = useState('daily');

  const tabs = [
    { key: 'daily', label: 'Daily Report' },
    { key: 'payment-status', label: 'Payment Status Report' },
  ];

  return (
    <div className="space-y-4 md:space-y-6">
      <h2 className="text-xl md:text-2xl font-bold text-gray-800">Reports</h2>

      <div className="flex gap-1 bg-gray-100 p-1 rounded-lg w-fit" role="tablist" aria-label="Report tabs">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            role="tab"
            aria-selected={tab === t.key}
            aria-controls={`panel-${t.key}`}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-all duration-200 ${
              tab === t.key
                ? 'bg-white text-rwanda-blue shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div role="tabpanel" id={`panel-${tab}`} aria-label={`${tab === 'daily' ? 'Daily Report' : 'Payment Status Report'} tab panel`}>
        {tab === 'daily' && <DailyReport />}
        {tab === 'payment-status' && <PaymentStatusReport />}
      </div>
    </div>
  );
};

export default Reports;