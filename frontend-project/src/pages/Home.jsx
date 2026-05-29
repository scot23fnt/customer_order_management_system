import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { customerAPI, orderAPI, paymentAPI } from '../services/api';

const fmtRWF = (amount) => `RWF ${Number(amount).toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;

const Home = () => {
  const user = JSON.parse(localStorage.getItem('user'));
  const [stats, setStats] = useState({
    customers: 0,
    orders: 0,
    payments: 0,
    revenue: 0,
    pendingOrders: 0,
    completedPayments: 0,
  });
  const [recentOrders, setRecentOrders] = useState([]);
  const [recentPayments, setRecentPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [customersRes, ordersRes, paymentsRes] = await Promise.all([
        customerAPI.getAll(),
        orderAPI.getAll(),
        paymentAPI.getAll(),
      ]);

      const customers = customersRes.data;
      const orders = ordersRes.data;
      const payments = paymentsRes.data;

      setStats({
        customers: customers.length,
        orders: orders.length,
        payments: payments.length,
        revenue: payments.filter(p => p.status === 'completed').reduce((sum, p) => sum + p.amount, 0),
        pendingOrders: orders.filter(o => o.status === 'pending').length,
        completedPayments: payments.filter(p => p.status === 'completed').length,
      });

      setRecentOrders(orders.slice(-5).reverse());
      setRecentPayments(payments.slice(-5).reverse());
    } catch (err) {
      console.error('Failed to load dashboard data', err);
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    {
      label: 'Total Customers',
      value: stats.customers,
      link: '/customers',
      gradient: 'from-rwanda-blue to-blue-700',
      icon: (
        <svg className="w-6 h-6 md:w-8 md:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
    },
    {
      label: 'Total Orders',
      value: stats.orders,
      link: '/orders',
      gradient: 'from-rwanda-green to-green-700',
      icon: (
        <svg className="w-6 h-6 md:w-8 md:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
        </svg>
      ),
      badge: `${stats.pendingOrders} pending`,
    },
    {
      label: 'Total Payments',
      value: stats.payments,
      link: '/payments',
      gradient: 'from-violet-500 to-violet-700',
      icon: (
        <svg className="w-6 h-6 md:w-8 md:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      badge: `${stats.completedPayments} completed`,
    },
    {
      label: 'Total Revenue',
      value: fmtRWF(stats.revenue),
      link: '/reports',
      gradient: 'from-orange-500 to-orange-700',
      icon: (
        <svg className="w-6 h-6 md:w-8 md:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      ),
    },
  ];

  const statusBadge = (status) => {
    const colors = {
      pending: 'bg-yellow-100 text-yellow-800',
      processing: 'bg-blue-100 text-blue-800',
      completed: 'bg-rwanda-green/10 text-rwanda-green',
      cancelled: 'bg-red-100 text-red-800',
      failed: 'bg-red-100 text-red-800',
      refunded: 'bg-gray-100 text-gray-800',
    };
    return (
      <span className={`status-badge ${colors[status] || 'bg-gray-100 text-gray-800'}`}>
        {status}
      </span>
    );
  };

  return (
    <div className="space-y-4 md:space-y-6" aria-live="polite" aria-atomic="false">
      <div className="bg-gradient-to-r from-rwanda-blue via-blue-700 to-blue-900 rounded-xl p-4 md:p-6 text-white shadow-lg">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <div>
            <h1 className="text-xl md:text-2xl font-bold">Welcome back, {user?.name || 'User'}</h1>
            <p className="text-blue-200 text-sm mt-1">Here's what's happening with your business today.</p>
          </div>
          <button
            onClick={fetchDashboardData}
            className="bg-white/20 hover:bg-white/30 px-3 md:px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 whitespace-nowrap"
          >
            <svg className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            <span>Refresh</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
        {statCards.map((card) => (
          <Link key={card.label} to={card.link} className="group block">
            <div className={`bg-gradient-to-br ${card.gradient} stat-card`}>
              <div className="flex justify-between items-start">
                <div className="min-w-0">
                  <p className="text-blue-100 text-xs md:text-sm font-medium truncate">{card.label}</p>
                  {loading ? (
                    <div className="h-6 md:h-8 w-16 bg-white/20 rounded mt-1 animate-pulse" />
                  ) : (
                    <p className="text-lg md:text-3xl font-bold mt-1 truncate">{card.value}</p>
                  )}
                </div>
                <div className="opacity-80 group-hover:opacity-100 transition-opacity shrink-0">
                  {card.icon}
                </div>
              </div>
              {card.badge && (
                <div className="mt-2 md:mt-3">
                  <span className="inline-block bg-white/20 text-white text-xs px-2 py-0.5 md:px-2.5 md:py-1 rounded-full">
                    {card.badge}
                  </span>
                </div>
              )}
            </div>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
        <div className="card">
          <div className="px-4 md:px-6 py-3 md:py-4 border-b border-gray-100 flex justify-between items-center">
            <h2 className="font-semibold text-gray-800 text-sm md:text-base">Recent Orders</h2>
            <Link to="/orders" className="text-xs md:text-sm text-rwanda-blue hover:text-blue-700 font-medium">View all →</Link>
          </div>
          <div className="p-4 md:p-6">
            {loading ? (
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="h-12 bg-gray-100 rounded animate-pulse" />
                ))}
              </div>
            ) : recentOrders.length === 0 ? (
              <p className="text-gray-400 text-sm text-center py-6">No orders yet</p>
            ) : (
              <div className="space-y-2 md:space-y-3">
                {recentOrders.map((order, idx) => (
                  <Link key={order._id} to={`/orders`} className="flex items-center justify-between p-2 md:p-3 rounded-lg hover:bg-rwanda-sky transition-colors">
                    <div className="flex items-center gap-2 md:gap-3 min-w-0">
                      <div className="w-8 h-8 md:w-9 md:h-9 rounded-full bg-rwanda-sky flex items-center justify-center text-rwanda-blue text-xs md:text-sm font-bold shrink-0">
                        {idx + 1}
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs md:text-sm font-medium text-gray-800 truncate">{order.customer?.name || 'Unknown'}</p>
                        <p className="text-xs text-gray-400">{order.items?.length || 0} item(s)</p>
                      </div>
                    </div>
                    <div className="text-right flex items-center gap-2 md:gap-3 shrink-0">
                      <span className="text-xs md:text-sm font-semibold text-gray-700">{fmtRWF(order.totalAmount)}</span>
                      {statusBadge(order.status)}
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="card">
          <div className="px-4 md:px-6 py-3 md:py-4 border-b border-gray-100 flex justify-between items-center">
            <h2 className="font-semibold text-gray-800 text-sm md:text-base">Recent Payments</h2>
            <Link to="/payments" className="text-xs md:text-sm text-rwanda-blue hover:text-blue-700 font-medium">View all →</Link>
          </div>
          <div className="p-4 md:p-6">
            {loading ? (
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="h-12 bg-gray-100 rounded animate-pulse" />
                ))}
              </div>
            ) : recentPayments.length === 0 ? (
              <p className="text-gray-400 text-sm text-center py-6">No payments yet</p>
            ) : (
              <div className="space-y-2 md:space-y-3">
                {recentPayments.map((payment) => (
                  <Link key={payment._id} to={`/payments`} className="flex items-center justify-between p-2 md:p-3 rounded-lg hover:bg-rwanda-mint transition-colors">
                    <div className="flex items-center gap-2 md:gap-3 min-w-0">
                      <div className="w-8 h-8 md:w-9 md:h-9 rounded-full bg-rwanda-mint flex items-center justify-center text-rwanda-green text-xs md:text-sm font-bold shrink-0">
                        R
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs md:text-sm font-medium text-gray-800 truncate">{payment.customer?.name || 'Unknown'}</p>
                        <p className="text-xs text-gray-400 capitalize truncate">{payment.method?.replace('_', ' ')}</p>
                      </div>
                    </div>
                    <div className="text-right flex items-center gap-2 md:gap-3 shrink-0">
                      <span className="text-xs md:text-sm font-semibold text-gray-700">{fmtRWF(payment.amount)}</span>
                      {statusBadge(payment.status)}
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="card p-4 md:p-6">
        <h2 className="font-semibold text-gray-800 text-sm md:text-base mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          <Link to="/customers" className="flex flex-col items-center gap-2 p-3 md:p-4 border-2 border-dashed border-gray-200 rounded-xl hover:border-rwanda-blue hover:bg-rwanda-sky transition-all group">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-rwanda-sky flex items-center justify-center group-hover:bg-rwanda-blue/20 transition-colors">
              <svg className="w-5 h-5 md:w-6 md:h-6 text-rwanda-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
              </svg>
            </div>
            <span className="text-xs md:text-sm font-medium text-gray-600 group-hover:text-rwanda-blue">Add Customer</span>
          </Link>
          <Link to="/orders" className="flex flex-col items-center gap-2 p-3 md:p-4 border-2 border-dashed border-gray-200 rounded-xl hover:border-rwanda-green hover:bg-rwanda-mint transition-all group">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-rwanda-mint flex items-center justify-center group-hover:bg-rwanda-green/20 transition-colors">
              <svg className="w-5 h-5 md:w-6 md:h-6 text-rwanda-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
            </div>
            <span className="text-xs md:text-sm font-medium text-gray-600 group-hover:text-rwanda-green">New Order</span>
          </Link>
          <Link to="/payments" className="flex flex-col items-center gap-2 p-3 md:p-4 border-2 border-dashed border-gray-200 rounded-xl hover:border-violet-400 hover:bg-violet-50 transition-all group">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-violet-100 flex items-center justify-center group-hover:bg-violet-200 transition-colors">
              <svg className="w-5 h-5 md:w-6 md:h-6 text-violet-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <span className="text-xs md:text-sm font-medium text-gray-600 group-hover:text-violet-600">Record Payment</span>
          </Link>
          <Link to="/reports" className="flex flex-col items-center gap-2 p-3 md:p-4 border-2 border-dashed border-gray-200 rounded-xl hover:border-orange-400 hover:bg-orange-50 transition-all group">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-orange-100 flex items-center justify-center group-hover:bg-orange-200 transition-colors">
              <svg className="w-5 h-5 md:w-6 md:h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <span className="text-xs md:text-sm font-medium text-gray-600 group-hover:text-orange-600">View Reports</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;