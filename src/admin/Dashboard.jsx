import React from 'react';
import { ANALYTICS_DATA, MOCK_ORDERS } from '../data/mockData';
import { DollarSign, ShoppingBag, Eye, TrendingUp, Users, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const { summary, monthlyRevenue, categoryShares } = ANALYTICS_DATA;

  // Render horizontal bar chart for category share
  const maxShare = Math.max(...categoryShares.map(c => c.percentage));

  // Determine standard grid items
  const stats = [
    {
      name: 'Total Revenue',
      value: `₹${summary.totalRevenue.toLocaleString('en-IN')}`,
      change: '+14.2%',
      isPositive: true,
      icon: DollarSign,
      color: 'bg-emerald-500/10 text-emerald-600'
    },
    {
      name: 'Total Sales',
      value: summary.totalSalesCount.toString(),
      change: '+8.4%',
      isPositive: true,
      icon: ShoppingBag,
      color: 'bg-indigo-500/10 text-indigo-600'
    },
    {
      name: 'Average Order Value',
      value: `₹${summary.averageOrderValue.toLocaleString('en-IN')}`,
      change: '+5.3%',
      isPositive: true,
      icon: TrendingUp,
      color: 'bg-amber-500/10 text-amber-600'
    },
    {
      name: 'Subscribers',
      value: summary.activeSubscribers.toString(),
      change: '+22.1%',
      isPositive: true,
      icon: Users,
      color: 'bg-rose-500/10 text-rose-600'
    }
  ];

  // Helper for status badge colors
  const getStatusColor = (status) => {
    switch (status) {
      case 'Delivered':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'Shipped':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Pending':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      default:
        return 'bg-slate-100 text-slate-800 border-slate-200';
    }
  };

  return (
    <div className="space-y-8 font-sans">
      {/* Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.name} className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm flex items-center justify-between">
              <div className="space-y-2">
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">{stat.name}</span>
                <span className="text-xl sm:text-2xl font-bold text-slate-800 block">{stat.value}</span>
                <span className="flex items-center space-x-1 text-xs">
                  <span className={stat.isPositive ? 'text-emerald-500 font-bold' : 'text-rose-500 font-bold'}>{stat.change}</span>
                  <span className="text-slate-400">vs last month</span>
                </span>
              </div>
              <div className={`p-4 rounded-xl ${stat.color}`}>
                <Icon className="h-6 w-6" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Sales Performance Graph */}
        <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm lg:col-span-2 space-y-6">
          <div className="flex justify-between items-center border-b border-slate-100 pb-4">
            <div>
              <h3 className="font-serif font-bold text-slate-800 uppercase text-sm tracking-wider">Revenue Trend</h3>
              <p className="text-[11px] text-slate-400 mt-0.5 uppercase tracking-wide">Monthly sales performance summary</p>
            </div>
            <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded">2026 FY</span>
          </div>

          {/* Clean Custom SVG/Tailwind Bar Chart */}
          <div className="h-64 flex items-end justify-between gap-2.5 pt-4 px-2">
            {monthlyRevenue.map((data) => {
              // Calculate relative height compared to max sales (3,60,000)
              const maxSales = 360000;
              const heightPercent = `${(data.sales / maxSales) * 100}%`;

              return (
                <div key={data.month} className="flex-1 flex flex-col items-center h-full justify-end group cursor-pointer">
                  {/* Tooltip on hover */}
                  <div className="bg-slate-800 text-white text-[10px] py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity absolute mb-16 transform -translate-y-8 pointer-events-none z-10">
                    ₹{data.sales.toLocaleString('en-IN')}
                  </div>
                  {/* Bar */}
                  <div
                    className="w-full bg-slate-200 group-hover:bg-brand-gold rounded-t transition-all duration-300 relative"
                    style={{ height: heightPercent }}
                  >
                    <div className="absolute inset-x-0 bottom-0 bg-brand-burgundy h-1/3 opacity-20 rounded-t" />
                  </div>
                  {/* Month Label */}
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-2.5">{data.month}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Category Share */}
        <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm space-y-6">
          <div className="border-b border-slate-100 pb-4">
            <h3 className="font-serif font-bold text-slate-800 uppercase text-sm tracking-wider">Sales by Category</h3>
            <p className="text-[11px] text-slate-400 mt-0.5 uppercase tracking-wide">Distribution of catalog sales share</p>
          </div>

          <div className="space-y-4">
            {categoryShares.map((cat) => (
              <div key={cat.name} className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-semibold text-slate-700">{cat.name}</span>
                  <span className="font-bold text-slate-900">{cat.percentage}%</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${cat.percentage}%`,
                      backgroundColor: cat.color
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Orders List */}
      <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row justify-between sm:items-center border-b border-slate-100 pb-4 gap-3">
          <div>
            <h3 className="font-serif font-bold text-slate-800 uppercase text-sm tracking-wider">Recent Transactions</h3>
            <p className="text-[11px] text-slate-400 mt-0.5 uppercase tracking-wide">Fulfillment logs of active purchases</p>
          </div>
          <Link
            to="/admin/orders"
            className="text-xs font-semibold text-brand-burgundy hover:text-brand-burgundy/80 flex items-center space-x-1 py-1.5 px-3 rounded-md bg-brand-gold/15 border border-brand-gold/25 transition-all uppercase tracking-wider"
          >
            <span>View All Orders</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-slate-50 text-slate-400 border-b border-slate-100 uppercase tracking-wider text-[10px] font-bold">
                <th className="px-6 py-4">Order Reference</th>
                <th className="px-6 py-4">Customer Details</th>
                <th className="px-6 py-4">Items count</th>
                <th className="px-6 py-4">Billing amount</th>
                <th className="px-6 py-4">Method</th>
                <th className="px-6 py-4">Fulfillment Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {MOCK_ORDERS.map((order) => (
                <tr key={order.id} className="hover:bg-slate-50/55 transition-colors">
                  <td className="px-6 py-4 font-bold text-slate-900">{order.id}</td>
                  <td className="px-6 py-4">
                    <span className="font-semibold block text-slate-900">{order.customer.name}</span>
                    <span className="text-[10px] text-slate-400 block mt-0.5">{order.customer.email}</span>
                  </td>
                  <td className="px-6 py-4 font-medium">{order.items.length} item(s)</td>
                  <td className="px-6 py-4 font-bold text-brand-burgundy">₹{order.totalAmount.toLocaleString('en-IN')}</td>
                  <td className="px-6 py-4 text-slate-500 font-light">{order.paymentMethod}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-block px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider rounded-full border ${getStatusColor(order.status)}`}>
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
