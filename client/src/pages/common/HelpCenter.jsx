import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FiSearch,
  FiHelpCircle,
  FiBookOpen,
  FiCreditCard,
  FiShield,
  FiMessageSquare,
  FiPhone,
  FiMail,
} from 'react-icons/fi';

const helpCategories = [
  {
    id: 'bookings',
    icon: FiBookOpen,
    title: 'Bookings & Cancellations',
    questions: [
      {
        q: 'How do I cancel my booking?',
        a: 'You can cancel your booking directly from your Customer Dashboard under "My Bookings". Please review our Cancellation Policy for details regarding refunds.',
      },
      {
        q: 'Can I extend my rental period?',
        a: 'Yes, if the vehicle is available. Go to "My Bookings" in your dashboard, click "Extend", select the new date, and pay the additional fee.',
      },
      {
        q: 'What documents are required at pickup?',
        a: 'You must present a valid physical Driver\'s License, a government ID (Aadhar/Passport), and the credit/debit card used for the booking.',
      },
    ],
  },
  {
    id: 'payments',
    icon: FiCreditCard,
    title: 'Payments & Refunds',
    questions: [
      {
        q: 'When will I get my refund?',
        a: 'Refunds are processed within 24 hours of cancellation. The amount will reflect in your account within 5-7 business days depending on your bank.',
      },
      {
        q: 'What payment methods do you support?',
        a: 'We support all major credit cards, debit cards, net banking, UPI, and major digital wallets through our secure payment gateway.',
      },
      {
        q: 'Is there a security deposit?',
        a: 'Yes, some vehicles require a small refundable security deposit which is blocked on your card at pickup and released within 48 hours after vehicle return.',
      },
    ],
  },
  {
    id: 'insurance',
    icon: FiShield,
    title: 'Insurance & Safety',
    questions: [
      {
        q: 'What does the standard insurance cover?',
        a: 'Standard insurance covers third-party liabilities, damage to the rental vehicle above the deductible, and theft. Personal effects are not covered.',
      },
      {
        q: 'What should I do in case of an accident?',
        a: 'Ensure everyone is safe, call emergency services if needed, document the scene with photos, and immediately contact our 24/7 support line.',
      },
    ],
  },
];

const HelpCenter = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedIndex, setExpandedIndex] = useState(null);

  const toggleExpand = (index) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  // Flatten and filter questions based on search query
  const allQuestions = helpCategories.flatMap((cat) =>
    cat.questions.map((q) => ({ ...q, category: cat.title }))
  );

  const filteredQuestions = allQuestions.filter(
    (item) =>
      item.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.a.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Help Center
          </h1>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            Find answers to common questions or contact our support team.
          </p>
          <div className="max-w-md mx-auto relative mt-6">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
            <input
              type="text"
              placeholder="Search for articles, guides..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-neutral-950 border border-neutral-900 rounded-2xl text-white placeholder-neutral-600 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all shadow-sm"
            />
          </div>
        </div>

        {/* Search Results / FAQ list */}
        <div className="space-y-6">
          <h2 className="text-xl font-bold text-white border-b border-neutral-900 pb-3">
            {searchQuery ? 'Search Results' : 'Frequently Asked Questions'}
          </h2>

          <div className="space-y-3">
            {filteredQuestions.length > 0 ? (
              filteredQuestions.map((item, idx) => {
                const isExpanded = expandedIndex === idx;
                return (
                  <div
                    key={idx}
                    className="bg-neutral-950/80 border border-neutral-900 rounded-2xl overflow-hidden transition-all duration-300"
                  >
                    <button
                      onClick={() => toggleExpand(idx)}
                      className="w-full px-6 py-4 flex items-center justify-between text-left focus:outline-none"
                    >
                      <div className="flex items-center gap-3">
                        <FiHelpCircle className="text-primary-500 w-5 h-5 flex-shrink-0" />
                        <span className="font-semibold text-white text-sm sm:text-base">
                          {item.q}
                        </span>
                      </div>
                      <span className="text-xs text-primary-400 font-medium px-2 py-1 bg-primary-950/40 rounded-full hidden sm:inline">
                        {item.category}
                      </span>
                    </button>
                    {isExpanded && (
                      <div className="px-6 pb-5 pt-1 text-sm text-gray-400 leading-relaxed border-t border-neutral-900/50">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })
            ) : (
              <div className="text-center py-8 text-gray-500 bg-neutral-950/60 border border-neutral-900 rounded-2xl">
                No matching articles found. Try searching for other keywords.
              </div>
            )}
          </div>
        </div>

        {/* Support channels */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-neutral-950/80 border border-neutral-900 rounded-2xl p-6 text-center space-y-3">
            <div className="w-10 h-10 rounded-xl bg-primary-950/40 flex items-center justify-center mx-auto text-primary-500">
              <FiPhone className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-white text-sm">Call Support</h3>
            <p className="text-xs text-gray-500">24/7 emergency hotline</p>
            <p className="text-sm font-semibold text-primary-400 mt-2">1800-419-8255</p>
          </div>
          <div className="bg-neutral-950/80 border border-neutral-900 rounded-2xl p-6 text-center space-y-3">
            <div className="w-10 h-10 rounded-xl bg-primary-950/40 flex items-center justify-center mx-auto text-primary-500">
              <FiMail className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-white text-sm">Email Support</h3>
            <p className="text-xs text-gray-500">Response within 2 hours</p>
            <p className="text-sm font-semibold text-primary-400 mt-2">support@drivehub.in</p>
          </div>
          <div className="bg-neutral-950/80 border border-neutral-900 rounded-2xl p-6 text-center space-y-3">
            <div className="w-10 h-10 rounded-xl bg-primary-950/40 flex items-center justify-center mx-auto text-primary-500">
              <FiMessageSquare className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-white text-sm">Live Chat</h3>
            <p className="text-xs text-gray-500">Chat with support agents</p>
            <p className="text-sm font-semibold text-primary-400 mt-2">Start Chat</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HelpCenter;
