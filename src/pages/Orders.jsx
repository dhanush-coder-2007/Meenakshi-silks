import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, ArrowLeft, Package, Calendar } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { MOCK_ORDERS } from '../data/mockData';

const getStatusBadgeClasses = (status) => {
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

export default function Orders() {
  const { customerUser } = useAuth();
  const customerEmail = customerUser?.email?.toLowerCase() || '';

  const customerOrders = MOCK_ORDERS.filter(
    (order) => order.customer?.email?.toLowerCase() === customerEmail
  );

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 font-sans">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-brand-gold/20 pb-6 mb-8">
        <div>
          <Link
            to="/account"
            className="inline-flex items-center text-xs font-semibold text-brand-charcoal/70 hover:text-brand-burgundy uppercase tracking-wider transition-colors mb-2"
          >
            <ArrowLeft className="h-3.5 w-3.5 mr-1" />
            <span>Back to Account</span>
          </Link>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-brand-burgundy uppercase tracking-wider">
            My Orders
          </h1>
          <p className="text-xs text-brand-charcoal/70 mt-1">
            Order history for <span className="font-semibold">{customerUser?.email}</span>
          </p>
        </div>

        <Link
          to="/shop"
          className="inline-flex items-center justify-center px-5 py-2.5 bg-brand-burgundy text-white hover:bg-brand-gold hover:text-brand-charcoal rounded text-xs font-bold uppercase tracking-wider transition-colors"
        >
          Explore Collection
        </Link>
      </div>

      {customerOrders.length === 0 ? (
        <div className="bg-white rounded-xl border border-brand-gold/20 p-12 text-center shadow-sm space-y-4">
          <div className="inline-flex p-4 rounded-full bg-brand-cream border border-brand-gold/20 text-brand-burgundy">
            <ShoppingBag className="h-8 w-8" />
          </div>
          <h2 className="font-serif text-xl font-bold text-brand-burgundy uppercase tracking-wider">
            No Orders Yet
          </h2>
          <p className="text-sm text-brand-charcoal/70 max-w-md mx-auto font-light">
            You have not placed any orders under {customerUser?.email} yet. Discover our handwoven Kanjeevaram sarees and bridal collections.
          </p>
          <div className="pt-2">
            <Link
              to="/shop"
              className="inline-block px-6 py-3 bg-brand-burgundy text-white hover:bg-brand-gold hover:text-brand-charcoal rounded text-xs font-bold uppercase tracking-wider transition-colors"
            >
              Start Shopping
            </Link>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {customerOrders.map((order) => (
            <div
              key={order.id}
              className="bg-white rounded-xl border border-brand-gold/20 p-6 shadow-sm space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-brand-gold/10 pb-4">
                <div className="flex items-center space-x-3">
                  <Package className="h-5 w-5 text-brand-gold" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-brand-burgundy">
                      Order {order.id}
                    </p>
                    <p className="text-[11px] text-brand-charcoal/60 flex items-center gap-1 mt-0.5">
                      <Calendar className="h-3 w-3" />
                      <span>
                        {new Date(order.orderDate).toLocaleDateString('en-IN', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                        })}
                      </span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span
                    className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border ${getStatusBadgeClasses(
                      order.status
                    )}`}
                  >
                    {order.status}
                  </span>
                  <span className="text-sm font-bold text-brand-burgundy">
                    ₹{order.totalAmount.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                {order.items.map((item, idx) => (
                  <div
                    key={`${order.id}-${item.productId || idx}`}
                    className="flex items-center justify-between text-xs text-brand-charcoal/80"
                  >
                    <span>
                      {item.name} × {item.quantity}
                    </span>
                    <span className="font-semibold">
                      ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
