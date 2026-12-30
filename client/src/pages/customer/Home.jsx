import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import {
  FiSearch,
  FiCalendar,
  FiNavigation,
  FiShield,
  FiLock,
  FiHeadphones,
  FiTag,
  FiTruck,
  FiMapPin,
  FiArrowRight,
} from 'react-icons/fi';
import VehicleCard from '../../components/vehicle/VehicleCard';
import { getVehicles } from '../../redux/slices/vehicleSlice';
import { VEHICLE_CATEGORIES } from '../../utils/constants';

/* Animated counter hook */
const useCounter = (end, duration = 2000) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let start = 0;
    const step = end / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [end, duration]);
  return count;
};

const StatCard = ({ value, suffix, label, icon: Icon }) => {
  const count = useCounter(value);
  return (
    <div className="text-center">
      <div className="flex items-center justify-center gap-2 mb-1">
        <Icon className="w-5 h-5 text-primary-600" />
        <span className="text-3xl font-bold text-gray-900">
          {count}
          {suffix}
        </span>
      </div>
      <p className="text-sm text-gray-500">{label}</p>
    </div>
  );
};

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const Home = () => {
  const [searchForm, setSearchForm] = useState({
    location: '',
    category: '',
    date: '',
  });
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { vehicles, loading } = useSelector((state) => state.vehicle);

  useEffect(() => {
    dispatch(getVehicles({ limit: 6, sort: '-averageRating' }));
  }, [dispatch]);

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchForm.location) params.set('search', searchForm.location);
    if (searchForm.category) params.set('category', searchForm.category);
    navigate(`/vehicles?${params.toString()}`);
  };

  const steps = [
    {
      icon: FiSearch,
      title: 'Search & Compare',
      desc: 'Browse hundreds of vehicles across categories. Filter by location, price, and features to find your ideal ride.',
    },
    {
      icon: FiCalendar,
      title: 'Book & Pay',
      desc: 'Select your dates, review the pricing breakdown, and pay securely through our integrated payment system.',
    },
    {
      icon: FiNavigation,
      title: 'Drive & Enjoy',
      desc: 'Pick up your vehicle and hit the road! Enjoy your journey with 24/7 roadside assistance included.',
    },
  ];

  const features = [
    {
      icon: FiShield,
      title: 'Verified Vehicles',
      desc: 'Every vehicle is inspected and verified before listing. Drive with complete peace of mind.',
    },
    {
      icon: FiLock,
      title: 'Secure Payments',
      desc: 'Industry-standard encryption protects your payments. We support all major cards and UPI.',
    },
    {
      icon: FiHeadphones,
      title: '24/7 Support',
      desc: 'Our dedicated support team is available around the clock to assist you with any queries.',
    },
    {
      icon: FiTag,
      title: 'Best Prices',
      desc: 'Competitive pricing with no hidden charges. Get the best deals from verified vehicle owners.',
    },
  ];

  return (
    <div className="bg-white">
      {/* ============ HERO SECTION ============ */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-50 via-indigo-50/50 to-white">
        {/* Car photo background */}
        <img
          src="/hero-car.png"
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-25 pointer-events-none select-none"
        />
        {/* Car pattern background */}
        <div className="absolute inset-0 car-pattern-lg pointer-events-none" />
        {/* Background blobs */}
        <div className="absolute top-20 -left-40 w-[500px] h-[500px] bg-blue-400/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 -right-40 w-[500px] h-[500px] bg-indigo-400/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }} />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="space-y-8"
          >
            {/* Badge */}
            <motion.div variants={item}>
              <span className="inline-flex items-center gap-2 px-5 py-2 bg-white/80 backdrop-blur-sm border border-gray-200 rounded-full text-sm text-primary-700 shadow-sm font-medium">
                🚗 #1 Vehicle Rental Platform in India
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              variants={item}
              className="text-5xl md:text-7xl font-black tracking-tight leading-tight text-gray-900"
            >
              Find Your
              <br />
              <span className="gradient-text">Perfect Ride</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              variants={item}
              className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed"
            >
              Discover premium vehicles for any occasion. Book in minutes,
              drive in style. Your next adventure starts here.
            </motion.p>

            {/* Search Bar */}
            <motion.form
              variants={item}
              onSubmit={handleSearch}
              className="max-w-3xl mx-auto"
            >
              <div className="bg-white/80 backdrop-blur-xl border border-gray-200 rounded-2xl p-2 flex flex-col sm:flex-row gap-2 shadow-lg shadow-gray-200/50">
                <div className="relative flex-1">
                  <FiMapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Where do you need a vehicle?"
                    value={searchForm.location}
                    onChange={(e) =>
                      setSearchForm({ ...searchForm, location: e.target.value })
                    }
                    className="w-full pl-12 pr-4 py-3.5 bg-white border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all shadow-sm"
                  />
                </div>
                <div className="relative flex-1">
                  <FiTruck className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <select
                    value={searchForm.category}
                    onChange={(e) =>
                      setSearchForm({ ...searchForm, category: e.target.value })
                    }
                    className="w-full pl-12 pr-4 py-3.5 bg-white border border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all appearance-none shadow-sm"
                  >
                    <option value="">All Categories</option>
                    {VEHICLE_CATEGORIES.map((c) => (
                      <option key={c.value} value={c.value}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>
                <button
                  type="submit"
                  className="px-8 py-3.5 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-xl transition-all hover:shadow-lg active:scale-95 flex items-center justify-center gap-2"
                >
                  <FiSearch className="w-5 h-5" />
                  <span>Search</span>
                </button>
              </div>
            </motion.form>

            {/* Stats */}
            <motion.div
              variants={item}
              className="grid grid-cols-3 gap-8 max-w-lg mx-auto pt-8"
            >
              <StatCard value={500} suffix="+" label="Vehicles" icon={FiTruck} />
              <StatCard value={50} suffix="+" label="Cities" icon={FiMapPin} />
              <StatCard value={10} suffix="K+" label="Happy Rides" icon={FiNavigation} />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ============ CATEGORIES SECTION ============ */}
      <section className="py-24 relative bg-white overflow-hidden">
        <div className="absolute inset-0 car-pattern pointer-events-none opacity-60" />
        <div className="absolute top-0 left-0 w-[600px] h-[400px] bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="section-title mb-4">Browse by Category</h2>
            <p className="section-subtitle mx-auto">
              Choose from a wide range of vehicle categories to match your needs
            </p>
          </motion.div>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4"
          >
            {VEHICLE_CATEGORIES.map((cat) => (
              <motion.div key={cat.value} variants={item}>
                <Link
                  to={`/vehicles?category=${cat.value}`}
                  className="block bg-white border border-gray-200 rounded-2xl p-6 text-center hover:bg-gray-50 hover:border-gray-300 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 group"
                >
                  <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">{cat.icon}</div>
                  <h3 className="font-semibold text-gray-900 group-hover:text-primary-700 transition-colors">
                    {cat.label}
                  </h3>
                  <p className="text-xs text-gray-500 mt-1">Explore →</p>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ============ FEATURED VEHICLES ============ */}
      <section className="py-24 bg-gradient-to-b from-gray-50 to-slate-50 relative overflow-hidden">
        <div className="absolute inset-0 car-pattern pointer-events-none" />
        <div className="absolute -top-20 right-0 w-[500px] h-[500px] bg-blue-100/25 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-12"
          >
            <div>
              <h2 className="section-title mb-2">Featured Vehicles</h2>
              <p className="section-subtitle">
                Explore our top-rated vehicles hand-picked for you
              </p>
            </div>
            <Link
              to="/vehicles"
              className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 font-semibold transition-colors whitespace-nowrap"
            >
              View All
              <FiArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="bg-white border border-gray-200 rounded-2xl overflow-hidden animate-pulse"
                >
                  <div className="aspect-video bg-gray-200" />
                  <div className="p-4 space-y-3">
                    <div className="h-5 bg-gray-200 rounded w-3/4" />
                    <div className="h-4 bg-gray-200 rounded w-1/2" />
                    <div className="h-4 bg-gray-200 rounded w-full" />
                    <div className="h-6 bg-gray-200 rounded w-1/3" />
                  </div>
                </div>
              ))}
            </div>
          ) : vehicles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {vehicles.slice(0, 6).map((v, i) => (
                <VehicleCard key={v._id} vehicle={v} index={i} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-gray-500 bg-white border border-gray-200 rounded-2xl shadow-sm">
              No featured vehicles found at the moment. Check back later!
            </div>
          )}
        </div>
      </section>

      {/* ============ HOW IT WORKS ============ */}
      <section className="py-24 bg-white relative overflow-hidden" id="how-it-works">
        <img src="/hero-car.png" alt="" className="absolute inset-0 w-full h-full object-cover opacity-10 pointer-events-none select-none" />
        <div className="absolute inset-0 car-pattern-lg pointer-events-none opacity-50" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="section-title mb-4">How It Works</h2>
            <p className="section-subtitle mx-auto">
              Renting a vehicle has never been this simple
            </p>
          </motion.div>

          <div className="relative">
            {/* Connecting line (desktop) */}
            <div className="hidden md:block absolute top-16 left-1/6 right-1/6 h-0.5 bg-gray-200" style={{ left: '16%', right: '16%' }} />

            <motion.div
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-3 gap-8"
            >
              {steps.map((step, i) => (
                <motion.div
                  key={step.title}
                  variants={item}
                  className="relative text-center"
                >
                  {/* Number badge */}
                  <div className="relative z-10 w-14 h-14 rounded-2xl bg-primary-600 flex items-center justify-center mx-auto mb-6 shadow-md shadow-primary-500/25">
                    <span className="text-xl font-bold text-white">
                      {i + 1}
                    </span>
                  </div>
                  <div className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-lg transition-all duration-300">
                    <step.icon className="w-8 h-8 text-primary-600 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      {step.title}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============ WHY CHOOSE US ============ */}
      <section className="py-24 bg-gradient-to-b from-gray-50 to-indigo-50/20 relative overflow-hidden">
        <div className="absolute inset-0 car-pattern pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 -translate-x-1/2 w-96 h-96 bg-indigo-100/20 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="section-title mb-4">Why Choose DriveHub</h2>
            <p className="section-subtitle mx-auto">
              We go the extra mile to ensure your rental experience is exceptional
            </p>
          </motion.div>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {features.map((feat) => (
              <motion.div
                key={feat.title}
                variants={item}
                className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group"
              >
                <div className="w-12 h-12 rounded-xl bg-primary-50 border border-primary-100 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-primary-100 transition-all">
                  <feat.icon className="w-6 h-6 text-primary-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {feat.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {feat.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ============ TESTIMONIALS / CUSTOMER REVIEWS ============ */}
      <section className="py-24 bg-white relative overflow-hidden">
        <img src="/hero-car.png" alt="" className="absolute inset-0 w-full h-full object-cover opacity-[0.04] pointer-events-none select-none" />
        <div className="absolute inset-0 car-pattern pointer-events-none opacity-40" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="text-primary-600 font-semibold text-sm uppercase tracking-widest">Testimonials</span>
            <h2 className="section-title mt-2 mb-4">What Our Customers Say</h2>
            <p className="section-subtitle mx-auto">
              Real stories from real riders who chose DriveHub
            </p>
          </motion.div>

          {/* Sliding carousel */}
          <div className="relative overflow-hidden">
            {/* Fade edges */}
            <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

            <div className="flex gap-6 animate-scroll">
              {[
                { name: 'Aarav Patel', city: 'Ahmedabad', rating: 4.8, avatar: 'https://randomuser.me/api/portraits/men/32.jpg', review: 'Very professional and trustworthy service. The car was in perfect condition and the booking process was seamless. Highly recommend DriveHub!' },
                { name: 'Priya Sharma', city: 'Mumbai', rating: 4.9, avatar: 'https://randomuser.me/api/portraits/women/44.jpg', review: 'Excellent experience! Quick pickup, well-maintained car, and amazing customer support. Will definitely use again for my next trip.' },
                { name: 'Nischith PM', city: 'Bangalore', rating: 4.5, avatar: 'https://randomuser.me/api/portraits/men/75.jpg', review: 'Rented with DriveHub during my visit — pickup took only 5 minutes. The SUV was clean, fuel was full, and the price was unbeatable.' },
                { name: 'Roop Singh', city: 'Delhi', rating: 4.9, avatar: 'https://randomuser.me/api/portraits/men/62.jpg', review: 'Best car rental platform in India. Transparent pricing, no hidden charges, and the owner was super cooperative. Five stars!' },
                { name: 'Sneha Reddy', city: 'Hyderabad', rating: 4.7, avatar: 'https://randomuser.me/api/portraits/women/68.jpg', review: 'Booked a sedan for a family trip. The entire process from booking to return was smooth and hassle-free. Great value for money.' },
                { name: 'Kamalesh Parmar', city: 'Pune', rating: 4.8, avatar: 'https://randomuser.me/api/portraits/men/45.jpg', review: 'DriveHub made my weekend getaway perfect. The car was spotless and the owner even gave us local travel tips. Amazing!' },
                { name: 'Anita Joshi', city: 'Jaipur', rating: 5.0, avatar: 'https://randomuser.me/api/portraits/women/33.jpg', review: 'I was skeptical at first but DriveHub exceeded all my expectations. The verified owners give you so much confidence. Top notch!' },
                { name: 'Vikram Mehra', city: 'Chennai', rating: 4.6, avatar: 'https://randomuser.me/api/portraits/men/22.jpg', review: 'Used DriveHub for a business trip. Professional, punctual, and the luxury car option was incredible. Will be a repeat customer.' },
              ].reduce((acc, element) => acc.concat([element, element]), []).map((t, i) => (
                <div
                  key={i}
                  className="flex-shrink-0 w-[320px] bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-lg transition-shadow duration-300"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <img
                      src={t.avatar}
                      alt={t.name}
                      className="w-14 h-14 rounded-full object-cover border-2 border-primary-100"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-lg font-bold text-gray-900">{t.rating}</span>
                        <span className="text-sm text-gray-500">stars</span>
                      </div>
                      <div className="flex gap-0.5">
                        {Array.from({ length: 5 }).map((_, si) => (
                          <svg key={si} className={`w-4 h-4 ${si < Math.round(t.rating) ? 'text-amber-400' : 'text-gray-200'}`} fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed mb-4 line-clamp-4">"{t.review}"</p>
                  <div className="border-t border-gray-100 pt-3">
                    <p className="font-semibold text-gray-900 text-sm">{t.name}</p>
                    <p className="text-xs text-gray-500">{t.city}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============ CTA SECTION ============ */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-3xl bg-primary-600 shadow-xl"
          >
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDE0djJoLTJ2LTJoMnptMCAyMHYyaC0ydi0yaDJ6bTAtMTB2MmgtMnYtMmgyem0xMCAxMHYyaC0ydi0yaDJ6bS0xMCAwdjJoLTJ2LTJoMnptLTEwIDB2MmgtMnYtMmgyem0xMC0xMHYyaC0ydi0yaDJ6bS0xMCAwdjJoLTJ2LTJoMnptLTEwIDB2MmgtMnYtMmgyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />

            <div className="relative px-8 py-16 md:py-20 text-center">
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
                Ready to Hit the Road?
              </h2>
              <p className="text-primary-100 text-lg max-w-xl mx-auto mb-8">
                Join thousands of satisfied customers. We have the perfect ride waiting for you.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  to="/vehicles"
                  className="px-8 py-4 bg-white text-primary-700 font-bold rounded-xl hover:bg-gray-50 transition-all hover:shadow-lg active:scale-95"
                >
                  Browse Vehicles
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
