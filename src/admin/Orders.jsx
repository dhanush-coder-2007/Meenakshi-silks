import React, { useState } from 'react';
import { MOCK_ORDERS } from '../data/mockData';
import { Search, Eye, AlertCircle, ShoppingCart, User, Mail, MapPin, Calendar, Clock, DollarSign } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Orders() {
  const [orders, setOrders] = useState(MOCK_ORDERS);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedOrder, setSelectedOrder] = useState(null);

  const handleStatusChange = (orderId, newStatus) => {
    setOrders(prevOrders =>
      prevOrders.map(order =>
        order.id === orderId ? { ...order, status: newStatus } : order
      )
    );
    // Sync detailed view state if it is currently selected
    if (selectedOrder && selectedOrder.id === orderId) {
      setSelectedOrder(prev => ({ ...prev, status: newStatus }));
    }
  };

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

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customer.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6 font-sans">
      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 flex-grow max-w-xl">
          {/* Search order reference or customer */}
          <div className="relative flex-grow">
            <input
              type="text"
              placeholder="Search reference ID, customer..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 pr-4 py-2 border border-slate-200 rounded-md focus:outline-none focus:border-brand-burgundy text-xs bg-slate-50 w-full"
            />
            <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
          </div>

          {/* Status selector */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 border border-slate-200 rounded-md focus:outline-none focus:border-brand-burgundy text-xs bg-slate-50"
          >
            <option value="all">All Statuses</option>
            <option value="Pending">Pending</option>
            <option value="Shipped">Shipped</option>
            <option value="Delivered">Delivered</option>
          </select>
        </div>
      </div>

      {/* Orders Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Orders Table Column */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          {filteredOrders.length === 0 ? (
            <div className="text-center py-16 p-6">
              <ShoppingCart className="h-8 w-8 text-slate-300 mx-auto mb-2" />
              <p className="text-slate-500 text-sm">No orders matching your criteria.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="bg-slate-50 text-slate-400 border-b border-slate-100 uppercase tracking-wider text-[10px] font-bold">
                    <th className="px-6 py-4">Reference</th>
                    <th className="px-6 py-4">Customer</th>
                    <th className="px-6 py-4">Items Count</th>
                    <th className="px-6 py-4">Grand Total</th>
                    <th className="px-6 py-4 text-center">Fulfillment</th>
                    <th className="px-6 py-4 text-right">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700 font-sans">
                  {filteredOrders.map((order) => (
                    <tr
                      key={order.id}
                      className={`hover:bg-slate-50/50 transition-colors cursor-pointer ${
                        selectedOrder && selectedOrder.id === order.id ? 'bg-slate-50 font-medium' : ''
                      }`}
                      onClick={() => setSelectedOrder(order)}
                    >
                      <td className="px-6 py-4 font-bold text-slate-900">{order.id}</td>
                      <td className="px-6 py-4 font-semibold text-slate-900">{order.customer.name}</td>
                      <td className="px-6 py-4 text-slate-500">{order.items.length} item(s)</td>
                      <td className="px-6 py-4 font-bold text-brand-burgundy">₹{order.totalAmount.toLocaleString('en-IN')}</td>
                      <td className="px-6 py-4 text-center">
                        <select
                          value={order.status}
                          onChange={(e) => {
                            e.stopPropagation();
                            handleStatusChange(order.id, e.target.value);
                          }}
                          className={`px-2 py-1 text-[10px] font-bold border rounded-full uppercase outline-none ${getStatusColor(order.status)}`}
                          onClick={(e) => e.stopPropagation()} // prevent row toggle
                        >
                          <option value="Pending">Pending</option>
                          <option value="Shipped">Shipped</option>
                          <option value="Delivered">Delivered</option>
                        </select>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedOrder(order);
                          }}
                          className="p-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-md transition-colors inline-block"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Selected Order Details Panel (Side-by-side) */}
        <div className="space-y-6">
          <AnimatePresence mode="wait">
            {selectedOrder ? (
              <motion.div
                key={selectedOrder.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-6"
              >
                {/* Header Info */}
                <div className="flex justify-between items-start border-b border-slate-100 pb-4">
                  <div>
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Active Fulfillment Detail</h3>
                    <h2 className="font-serif text-lg font-bold text-slate-900 mt-1">{selectedOrder.id}</h2>
                  </div>
                  <span className={`px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider rounded-full border ${getStatusColor(selectedOrder.status)}`}>
                    {selectedOrder.status}
                  </span>
                </div>

                {/* Customer Details */}
                <div className="space-y-3.5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
                    <User className="h-4 w-4 text-brand-gold" />
                    <span>Customer Details</span>
                  </h4>
                  
                  <div className="text-xs space-y-2 bg-slate-50 p-3 rounded-lg border">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Name:</span>
                      <span className="font-semibold text-slate-800">{selectedOrder.customer.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Email:</span>
                      <span className="font-medium text-slate-800">{selectedOrder.customer.email}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Phone:</span>
                      <span className="font-medium text-slate-800">{selectedOrder.customer.phone}</span>
                    </div>
                    <div className="pt-2 border-t flex flex-col space-y-1">
                      <span className="text-slate-400 flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        <span>Shipping Address:</span>
                      </span>
                      <span className="font-light text-slate-700 leading-relaxed">{selectedOrder.customer.address}</span>
                    </div>
                  </div>
                </div>

                {/* Items Detail */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
                    <ShoppingCart className="h-4 w-4 text-brand-gold" />
                    <span>Ordered Items</span>
                  </h4>

                  <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
                    {selectedOrder.items.map((item, idx) => (
                      <div key={idx} className="flex justify-between items-center text-xs p-2.5 bg-slate-50 border rounded-lg">
                        <div className="min-w-0 flex-grow">
                          <span className="font-semibold text-slate-800 truncate block pr-2" title={item.name}>{item.name}</span>
                          <span className="text-[10px] text-slate-400">Qty: {item.quantity}</span>
                        </div>
                        <span className="font-bold text-brand-burgundy ml-2">₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Status Update Quick Dropdown */}
                <div className="pt-4 border-t border-slate-100 space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-700 block">Fulfillment Actions</label>
                  <select
                    value={selectedOrder.status}
                    onChange={(e) => handleStatusChange(selectedOrder.id, e.target.value)}
                    className="w-full px-3 py-2 border rounded focus:outline-none focus:border-brand-burgundy text-xs bg-slate-50 font-bold uppercase tracking-wider text-slate-800 cursor-pointer"
                  >
                    <option value="Pending">Mark as: Pending</option>
                    <option value="Shipped">Mark as: Shipped</option>
                    <option value="Delivered">Mark as: Delivered</option>
                  </select>
                </div>
              </motion.div>
            ) : (
              <div className="bg-slate-100 border border-slate-200 border-dashed rounded-xl p-8 text-center text-slate-400 flex flex-col items-center justify-center h-64 text-xs font-light">
                <AlertCircle className="h-8 w-8 text-slate-300 mb-2" />
                <p>Select a transaction from the list to preview customer shipping labels and itemized invoices.</p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
