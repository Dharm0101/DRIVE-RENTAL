import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getMyBookings } from '../../redux/slices/bookingSlice';
import Spinner from '../../components/common/Spinner';
import EmptyState from '../../components/common/EmptyState';
import { FiCreditCard, FiDownload, FiCalendar, FiCheckCircle, FiClock, FiAlertCircle } from 'react-icons/fi';

const Payments = () => {
  const dispatch = useDispatch();
  const { bookings, loading } = useSelector((state) => state.booking);

  useEffect(() => {
    dispatch(getMyBookings());
  }, [dispatch]);

  // Extract payment information from bookings
  const payments = bookings
    .filter((b) => b.totalPrice && b.paymentStatus)
    .map((b) => ({
      id: b._id,
      transactionId: b.paymentDetails?.transactionId || `TXN-${b._id.slice(-8).toUpperCase()}`,
      vehicleName: `${b.vehicle?.brand} ${b.vehicle?.model}`,
      amount: b.totalPrice,
      date: new Date(b.createdAt).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
      status: b.paymentStatus, // paid, pending, refunded
      method: b.paymentDetails?.method || 'Card',
      startDate: new Date(b.startDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }),
      endDate: new Date(b.endDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }),
    }));

  if (loading && payments.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <Spinner size="lg" />
      </div>
    );
  }

  const getStatusBadge = (status) => {
    switch (status.toLowerCase()) {
      case 'completed':
      case 'paid':
        return <span className="badge-success">Paid</span>;
      case 'pending':
        return <span className="badge-warning">Pending</span>;
      default:
        return <span className="badge-danger">{status}</span>;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-neutral-900 pb-5">
        <div>
          <h1 className="text-2xl font-bold text-white">Payment Transactions</h1>
          <p className="text-gray-400 text-sm mt-1">
            View your transaction statements, payment logs, and invoices.
          </p>
        </div>
        <div className="p-3 bg-neutral-950 border border-neutral-900 rounded-2xl text-primary-400">
          <FiCreditCard className="w-6 h-6" />
        </div>
      </div>

      {payments.length > 0 ? (
        <div className="bg-neutral-950/80 border border-neutral-900 rounded-2xl overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-gray-400">
              <thead className="bg-neutral-900 text-xs font-bold text-white uppercase tracking-wider">
                <tr>
                  <th className="px-6 py-4">Transaction ID</th>
                  <th className="px-6 py-4">Vehicle Details</th>
                  <th className="px-6 py-4">Billing Date</th>
                  <th className="px-6 py-4">Method</th>
                  <th className="px-6 py-4">Amount</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-center">Receipt</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-900">
                {payments.map((payment) => (
                  <tr key={payment.id} className="hover:bg-neutral-900/30 transition-colors">
                    <td className="px-6 py-4 font-mono font-semibold text-white">
                      {payment.transactionId}
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-semibold text-white">{payment.vehicleName}</p>
                        <p className="text-xs text-gray-500 mt-0.5">
                          {payment.startDate} - {payment.endDate}
                        </p>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-400">{payment.date}</td>
                    <td className="px-6 py-4 text-gray-400">{payment.method}</td>
                    <td className="px-6 py-4 font-bold text-white">
                      ₹{payment.amount.toLocaleString('en-IN')}
                    </td>
                    <td className="px-6 py-4">{getStatusBadge(payment.status)}</td>
                    <td className="px-6 py-4 text-center">
                      <button
                        onClick={() => window.print()}
                        className="p-2 bg-neutral-900 border border-neutral-850 hover:bg-neutral-800 text-primary-400 hover:text-white rounded-xl transition-all shadow-sm"
                        title="Download Invoice"
                      >
                        <FiDownload className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <EmptyState
          icon={FiCreditCard}
          title="No transactions found"
          description="You haven't made any booking payments yet. Once you rent a vehicle, the details will appear here."
        />
      )}
    </div>
  );
};

export default Payments;
