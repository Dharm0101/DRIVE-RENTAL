import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import toast from 'react-hot-toast';
import { FiCalendar, FiCreditCard, FiShield, FiCheck, FiLock, FiX, FiCheckCircle, FiInfo } from 'react-icons/fi';
import { getVehicle } from '../../redux/slices/vehicleSlice';
import { createBooking } from '../../redux/slices/bookingSlice';
import api from '../../services/api';
import useAuth from '../../hooks/useAuth';
import Spinner from '../../components/common/Spinner';
import Button from '../../components/common/Button';

const Checkout = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useAuth();

  const { vehicle, loading } = useSelector((state) => state.vehicle);
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [processing, setProcessing] = useState(false);
  const [bookedDates, setBookedDates] = useState([]);

  // Simulated Payment Gateway states
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [mockCardNumber, setMockCardNumber] = useState('4111 2222 3333 4444');
  const [mockExpiry, setMockExpiry] = useState('12/29');
  const [mockCvv, setMockCvv] = useState('123');
  const [mockUpiId, setMockUpiId] = useState(user?.email ? `${user.email.split('@')[0]}@ybl` : 'drivehub@upi');
  const [paymentStep, setPaymentStep] = useState('idle');
  const [createdOrder, setCreatedOrder] = useState(null);

  useEffect(() => {
    dispatch(getVehicle(id));

    // Fetch booked dates for this vehicle
    const fetchBookedDates = async () => {
      try {
        const { data } = await api.get(`/bookings/vehicle/${id}/booked-dates`);
        const dates = (data.data?.bookedDates || []).map((d) => new Date(d));
        setBookedDates(dates);
      } catch (error) {
        console.error('Failed to fetch booked dates', error);
      }
    };
    fetchBookedDates();
  }, [dispatch, id]);

  const diffMs = startDate && endDate ? Math.abs(endDate.getTime() - startDate.getTime()) : 0;
  const totalDays = Math.max(Math.ceil(diffMs / 86400000), 1);
  const totalAmount = startDate && endDate ? totalDays * vehicle?.pricePerDay : 0;
  const platformFee = totalAmount * 0.05;
  const grandTotal = totalAmount + platformFee;

  const handlePayment = async (bookingId) => {
    try {
      // Create Order on the server (mocked to not require Razorpay credentials)
      const { data } = await api.post('/payments/create-order', { bookingId });
      setCreatedOrder(data.data);
      setShowPaymentModal(true);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not initiate simulated payment');
      setProcessing(false);
    }
  };

  const confirmMockPayment = async () => {
    try {
      setPaymentStep('securing');
      await new Promise((resolve) => setTimeout(resolve, 600));

      setPaymentStep('authorizing');
      await new Promise((resolve) => setTimeout(resolve, 600));

      setPaymentStep('verifying');
      await new Promise((resolve) => setTimeout(resolve, 600));

      const mockPaymentId = `pay_mock_${Math.random().toString(36).substring(2, 11)}`;
      const mockSignature = `sig_mock_${Math.random().toString(36).substring(2, 11)}`;

      await api.post('/payments/verify', {
        razorpay_order_id: createdOrder.order.id,
        razorpay_payment_id: mockPaymentId,
        razorpay_signature: mockSignature,
      });

      setPaymentStep('success');
      await new Promise((resolve) => setTimeout(resolve, 800));

      toast.success('Payment successful! Booking confirmed.');
      setShowPaymentModal(false);
      navigate('/customer/my-bookings');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Payment verification failed');
      setPaymentStep('idle');
    }
  };

  const handleBooking = async () => {
    if (!startDate || !endDate) {
      return toast.error('Please select both start and end dates');
    }
    
    setProcessing(true);
    try {
      const payload = await dispatch(
        createBooking({
          vehicleId: vehicle._id,
          startDate: startDate.toISOString(),
          endDate: endDate.toISOString(),
        })
      ).unwrap();

      const bookingId = payload.booking?._id || payload.data?.booking?._id || payload.data?._id;

      if (!bookingId) throw new Error('Booking ID not returned from server');

      // Initiate mock payment sequence
      await handlePayment(bookingId);
    } catch (err) {
      toast.error(err || 'Failed to create booking');
      setProcessing(false);
    }
  };

  if (loading || !vehicle) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-16">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-slate-50 to-indigo-50/30 relative overflow-hidden">
      <div className="absolute inset-0 car-pattern pointer-events-none" />
      <div className="absolute -top-10 left-1/3 w-[500px] h-[500px] bg-indigo-100/20 rounded-full blur-3xl pointer-events-none" />
    <div className="pt-20 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Checkout</h1>
        <p className="text-gray-500">Complete your booking for {vehicle.title}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Dates & Details */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center gap-2">
              <FiCalendar className="text-primary-500" />
              Select Dates
            </h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-dark-200 mb-2">Pick-up Date</label>
                <DatePicker
                  selected={startDate}
                  onChange={(date) => setStartDate(date)}
                  selectsStart
                  startDate={startDate}
                  endDate={endDate}
                  minDate={new Date()}
                  excludeDates={bookedDates}
                  className="w-full px-4 py-2.5 bg-white border border-gray-300 rounded-xl text-gray-900 focus:ring-2 focus:ring-primary-500/50 transition-all shadow-sm"
                  placeholderText="Select start date"
                  wrapperClassName="w-full"
                  dayClassName={(date) =>
                    bookedDates.some((d) => d.toDateString() === date.toDateString())
                      ? 'bg-red-100 text-red-400 line-through cursor-not-allowed'
                      : undefined
                  }
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-dark-200 mb-2">Drop-off Date</label>
                <DatePicker
                  selected={endDate}
                  onChange={(date) => setEndDate(date)}
                  selectsEnd
                  startDate={startDate}
                  endDate={endDate}
                  minDate={startDate || new Date()}
                  excludeDates={bookedDates}
                  className="w-full px-4 py-2.5 bg-white border border-gray-300 rounded-xl text-gray-900 focus:ring-2 focus:ring-primary-500/50 transition-all shadow-sm"
                  placeholderText="Select end date"
                  wrapperClassName="w-full"
                  dayClassName={(date) =>
                    bookedDates.some((d) => d.toDateString() === date.toDateString())
                      ? 'bg-red-100 text-red-400 line-through cursor-not-allowed'
                      : undefined
                  }
                />
              </div>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-2xl p-6 space-y-4 shadow-sm">
            <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <FiShield className="text-green-500" />
              Protection & Benefits
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-green-500/10 rounded-lg text-green-500"><FiCheck /></div>
                <div>
                  <h4 className="text-sm font-semibold text-gray-900">Verified Owner</h4>
                  <p className="text-xs text-gray-500">Owner has been verified by DriveHub</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2 bg-green-500/10 rounded-lg text-green-500"><FiCheck /></div>
                <div>
                  <h4 className="text-sm font-semibold text-gray-900">Secure Payments</h4>
                  <p className="text-xs text-gray-500">100% secure payments via Razorpay</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2 bg-green-500/10 rounded-lg text-green-500"><FiCheck /></div>
                <div>
                  <h4 className="text-sm font-semibold text-gray-900">24/7 Support</h4>
                  <p className="text-xs text-gray-500">We are here to help anytime</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white border border-gray-200 rounded-2xl p-6 sticky top-24 shadow-sm">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Booking Summary</h2>
            
            <div className="flex gap-4 mb-6 pb-6 border-b border-gray-100">
              <div className="w-20 h-20 rounded-xl bg-gray-100 overflow-hidden flex-shrink-0">
                <img 
                  src={vehicle.images?.[0]?.url || vehicle.images?.[0] || 'https://via.placeholder.com/150'} 
                  alt={vehicle.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h3 className="text-gray-900 font-medium line-clamp-1">{vehicle.title}</h3>
                <p className="text-sm text-gray-500">{vehicle.brand} {vehicle.model}</p>
                <div className="mt-1 flex items-baseline gap-1">
                  <span className="text-primary-600 font-semibold">₹{vehicle.pricePerDay?.toLocaleString()}</span>
                  <span className="text-xs text-gray-500">/day</span>
                </div>
              </div>
            </div>

            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Days</span>
                <span className="text-gray-900 font-medium">{startDate && endDate ? totalDays : 0}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Rental Fee</span>
                <span className="text-gray-900 font-medium">₹{totalAmount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Platform Fee (5%)</span>
                <span className="text-gray-900 font-medium">₹{platformFee.toLocaleString()}</span>
              </div>
            </div>

            <div className="flex justify-between items-center pt-6 border-t border-gray-100 mb-8">
              <span className="text-gray-900 font-medium">Total Amount</span>
              <span className="text-2xl font-bold text-primary-600">₹{grandTotal.toLocaleString()}</span>
            </div>

            <Button 
              className="w-full flex items-center justify-center gap-2" 
              size="lg" 
              onClick={handleBooking}
              disabled={!startDate || !endDate || processing}
            >
              {processing && !showPaymentModal ? <Spinner size="sm" /> : (
                <>
                  <FiCreditCard />
                  Proceed to Pay
                </>
              )}
            </Button>
            <p className="text-xs text-dark-400 text-center mt-4">
              By proceeding, you agree to our Terms of Service & Cancellation Policy.
            </p>
          </div>
        </div>
      </div>

      {/* Simulated Secure Payment Gateway Modal */}
      {showPaymentModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm transition-all duration-300">
          <div className="relative w-full max-w-md overflow-hidden bg-white border border-gray-100 shadow-2xl rounded-2xl transition-all transform scale-100">
            {/* Modal Header */}
            <div className="px-6 py-4 bg-gray-50 border-b border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-2 text-gray-900 font-semibold">
                <FiLock className="text-primary-600" />
                <span>Secure Mock Checkout</span>
              </div>
              <button 
                onClick={() => {
                  setShowPaymentModal(false);
                  setProcessing(false);
                  setPaymentStep('idle');
                }}
                disabled={paymentStep !== 'idle' && paymentStep !== ''}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <FiX className="w-5 h-5" />
              </button>
            </div>

            {paymentStep && paymentStep !== 'idle' ? (
              /* Processing Payment Steps */
              <div className="p-8 flex flex-col items-center justify-center min-h-[320px] text-center space-y-4">
                {paymentStep === 'success' ? (
                  <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-3xl animate-bounce">
                    <FiCheckCircle />
                  </div>
                ) : (
                  <div className="relative w-16 h-16 flex items-center justify-center">
                    <div className="absolute inset-0 rounded-full border-4 border-primary-200"></div>
                    <div className="absolute inset-0 rounded-full border-4 border-primary-600 border-t-transparent animate-spin"></div>
                  </div>
                )}
                <h3 className="text-lg font-semibold text-gray-900 mt-2">
                  {paymentStep === 'securing' && 'Securing Connection...'}
                  {paymentStep === 'authorizing' && 'Authorizing Transaction...'}
                  {paymentStep === 'verifying' && 'Verifying Payment on Server...'}
                  {paymentStep === 'success' && 'Payment Verified!'}
                </h3>
                <p className="text-sm text-gray-500 max-w-xs">
                  {paymentStep === 'securing' && 'Establishing encrypted handshake with simulated payment gateway.'}
                  {paymentStep === 'authorizing' && 'Checking balance and running simulated security scans.'}
                  {paymentStep === 'verifying' && 'Recording paid booking status in the backend database.'}
                  {paymentStep === 'success' && 'Your booking has been successfully confirmed. Redirecting...'}
                </p>
              </div>
            ) : (
              /* Payment Forms */
              <div className="p-6 space-y-6">
                {/* Due Amount Panel */}
                <div className="flex justify-between items-center bg-indigo-50/50 p-4 rounded-xl border border-indigo-100/50">
                  <div>
                    <p className="text-xs text-indigo-700 font-semibold uppercase tracking-wider">Amount Due</p>
                    <h3 className="text-2xl font-bold text-indigo-600">₹{grandTotal.toLocaleString('en-IN')}</h3>
                  </div>
                  <div className="text-right text-xs text-gray-500">
                    <p className="font-mono">ID: {createdOrder?.order?.id?.slice(-10)}</p>
                    <p>Currency: {createdOrder?.order?.currency || 'INR'}</p>
                  </div>
                </div>

                {/* Tabs */}
                <div className="flex bg-gray-100 p-1 rounded-xl">
                  <button
                    onClick={() => setPaymentMethod('card')}
                    className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${
                      paymentMethod === 'card' 
                        ? 'bg-white text-gray-950 shadow-sm' 
                        : 'text-gray-500 hover:text-gray-900'
                    }`}
                  >
                    Credit/Debit Card
                  </button>
                  <button
                    onClick={() => setPaymentMethod('upi')}
                    className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${
                      paymentMethod === 'upi' 
                        ? 'bg-white text-gray-950 shadow-sm' 
                        : 'text-gray-500 hover:text-gray-900'
                    }`}
                  >
                    UPI ID
                  </button>
                </div>

                {/* Credit Card inputs */}
                {paymentMethod === 'card' && (
                  <div className="space-y-4 text-left">
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Cardholder Name</label>
                      <input
                        type="text"
                        value={user?.name || 'Demo Customer'}
                        disabled
                        className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-gray-700 text-sm focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Card Number (Simulated)</label>
                      <input
                        type="text"
                        value={mockCardNumber}
                        onChange={(e) => setMockCardNumber(e.target.value)}
                        className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-gray-900 text-sm focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 focus:outline-none transition-all"
                        placeholder="4111 2222 3333 4444"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Expiry</label>
                        <input
                          type="text"
                          value={mockExpiry}
                          onChange={(e) => setMockExpiry(e.target.value)}
                          className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-gray-900 text-sm focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 focus:outline-none transition-all"
                          placeholder="MM/YY"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">CVV</label>
                        <input
                          type="password"
                          value={mockCvv}
                          onChange={(e) => setMockCvv(e.target.value)}
                          className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-gray-900 text-sm focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 focus:outline-none transition-all"
                          placeholder="123"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* UPI inputs */}
                {paymentMethod === 'upi' && (
                  <div className="space-y-4 text-left">
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">UPI Address (Simulated)</label>
                      <input
                        type="text"
                        value={mockUpiId}
                        onChange={(e) => setMockUpiId(e.target.value)}
                        className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-gray-900 text-sm focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 focus:outline-none transition-all"
                        placeholder="username@bank"
                      />
                      <p className="text-xs text-gray-400 mt-1">Enter any virtual payment address to simulate verification.</p>
                    </div>
                  </div>
                )}

                <div className="bg-amber-50 border border-amber-200/50 rounded-xl p-3 flex gap-2 text-amber-800 text-xs text-left">
                  <FiInfo className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <p>
                    This is a sandbox simulation environment. No real funds will be processed.
                  </p>
                </div>

                {/* Pay button */}
                <button
                  onClick={confirmMockPayment}
                  className="w-full py-3 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 rounded-xl shadow-lg shadow-indigo-500/20 active:shadow-none hover:shadow-indigo-500/30 transition-all flex items-center justify-center gap-2"
                >
                  <FiLock className="w-4 h-4" />
                  Complete Payment (Simulated)
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
    </div>
  );
};

export default Checkout;
