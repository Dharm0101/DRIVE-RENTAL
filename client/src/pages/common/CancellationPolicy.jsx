import { useState } from 'react';
import { FiShield, FiClock, FiAlertTriangle, FiCheckCircle, FiXCircle, FiHelpCircle, FiChevronDown } from 'react-icons/fi';

const policies = [
  {
    id: 'free',
    icon: <FiCheckCircle className="w-7 h-7" />,
    title: 'Free Cancellation',
    timeframe: 'More than 48 hours before pick-up',
    refund: '100% Refund',
    color: 'emerald',
    description:
      'Cancel your booking more than 48 hours before your scheduled pick-up time and receive a full refund to your original payment method. The refund is typically processed within 5–7 business days.',
  },
  {
    id: 'partial',
    icon: <FiClock className="w-7 h-7" />,
    title: 'Late Cancellation',
    timeframe: '24 – 48 hours before pick-up',
    refund: '50% Refund',
    color: 'amber',
    description:
      'Cancellations made between 24 and 48 hours before the scheduled pick-up time are eligible for a 50% refund. The remaining 50% is retained as a cancellation fee to compensate the vehicle owner.',
  },
  {
    id: 'none',
    icon: <FiXCircle className="w-7 h-7" />,
    title: 'No Refund',
    timeframe: 'Less than 24 hours before pick-up',
    refund: 'No Refund',
    color: 'red',
    description:
      'If you cancel within 24 hours of your pick-up time or after the rental has started, no refund will be issued. This policy ensures fairness to vehicle owners who have reserved the vehicle for you.',
  },
];

const colorMap = {
  emerald: {
    bg: 'bg-emerald-50',
    border: 'border-emerald-200',
    iconBg: 'bg-emerald-100',
    iconText: 'text-emerald-600',
    badge: 'bg-emerald-100 text-emerald-700',
    ring: 'ring-emerald-500/20',
  },
  amber: {
    bg: 'bg-amber-50',
    border: 'border-amber-200',
    iconBg: 'bg-amber-100',
    iconText: 'text-amber-600',
    badge: 'bg-amber-100 text-amber-700',
    ring: 'ring-amber-500/20',
  },
  red: {
    bg: 'bg-red-50',
    border: 'border-red-200',
    iconBg: 'bg-red-100',
    iconText: 'text-red-600',
    badge: 'bg-red-100 text-red-700',
    ring: 'ring-red-500/20',
  },
};

const faqs = [
  {
    q: 'How long does the refund take to process?',
    a: 'Refunds are typically processed within 5–7 business days and credited back to your original payment method. UPI refunds may arrive sooner.',
  },
  {
    q: 'Can I reschedule instead of cancelling?',
    a: 'Yes! You can extend your booking directly from the "My Bookings" page without creating a new reservation. The pricing is automatically recalculated based on the new dates.',
  },
  {
    q: 'What happens if the owner cancels the booking?',
    a: 'If a vehicle owner cancels your booking, you will receive a 100% full refund regardless of the cancellation timing. You will also be notified immediately via email and in-app notification.',
  },
  {
    q: 'Does the platform fee get refunded?',
    a: 'Yes. In the case of a full refund (cancellation more than 48 hours before pick-up), the platform fee is also fully refunded. For partial refunds, the platform fee is refunded proportionally.',
  },
  {
    q: 'Is there a limit on how many times I can cancel?',
    a: 'There is no hard limit, but frequent cancellations may affect your account standing. We encourage responsible booking behaviour to maintain a positive experience for vehicle owners.',
  },
  {
    q: 'What if I have an emergency and need to cancel last minute?',
    a: 'We understand emergencies happen. While our standard policy applies, you can reach out to our support team via the Contact Us page with relevant documentation, and we will review your case individually.',
  },
];

const CancellationPolicy = () => {
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-50 via-white to-indigo-50/30 relative overflow-hidden">
      <div className="absolute inset-0 car-pattern-lg pointer-events-none" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-100/25 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-100/20 rounded-full blur-3xl pointer-events-none" />
      <div className="max-w-4xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-indigo-50 border border-indigo-100 mb-6">
            <FiShield className="w-8 h-8 text-indigo-600" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Cancellation Policy</h1>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            We believe in transparent and fair cancellation terms. Review our policies below so you
            always know what to expect.
          </p>
        </div>

        {/* Policy Cards */}
        <div className="space-y-5 mb-16">
          {policies.map((policy) => {
            const c = colorMap[policy.color];
            return (
              <div
                key={policy.id}
                className={`${c.bg} border ${c.border} rounded-2xl p-6 sm:p-8 transition-all duration-300 hover:shadow-md hover:ring-4 ${c.ring}`}
              >
                <div className="flex flex-col sm:flex-row sm:items-start gap-5">
                  <div className={`flex-shrink-0 w-14 h-14 rounded-2xl ${c.iconBg} ${c.iconText} flex items-center justify-center`}>
                    {policy.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mb-2">
                      <h3 className="text-xl font-bold text-gray-900">{policy.title}</h3>
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${c.badge} w-fit`}>
                        {policy.refund}
                      </span>
                    </div>
                    <p className="text-sm font-medium text-gray-600 mb-3">
                      <FiClock className="inline mr-1.5 -mt-0.5" />
                      {policy.timeframe}
                    </p>
                    <p className="text-gray-600 text-sm leading-relaxed">{policy.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Summary Table */}
        <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm mb-16">
          <div className="px-6 py-5 border-b border-gray-100">
            <h2 className="text-xl font-bold text-gray-900">Quick Summary</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50">
                  <th className="text-left px-6 py-4 font-semibold text-gray-600">Cancellation Window</th>
                  <th className="text-left px-6 py-4 font-semibold text-gray-600">Refund Amount</th>
                  <th className="text-left px-6 py-4 font-semibold text-gray-600">Processing Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                <tr className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4 text-gray-900 font-medium">&gt; 48 hours before pick-up</td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center gap-1.5 text-emerald-700 font-semibold">
                      <FiCheckCircle className="w-4 h-4" /> 100%
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-500">5–7 business days</td>
                </tr>
                <tr className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4 text-gray-900 font-medium">24 – 48 hours before pick-up</td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center gap-1.5 text-amber-700 font-semibold">
                      <FiAlertTriangle className="w-4 h-4" /> 50%
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-500">5–7 business days</td>
                </tr>
                <tr className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4 text-gray-900 font-medium">&lt; 24 hours before pick-up</td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center gap-1.5 text-red-600 font-semibold">
                      <FiXCircle className="w-4 h-4" /> 0%
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-500">—</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Important Notes */}
        <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6 sm:p-8 mb-16">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <FiAlertTriangle className="text-indigo-600" />
            Important Notes
          </h2>
          <ul className="space-y-3 text-sm text-gray-700">
            <li className="flex items-start gap-3">
              <span className="mt-1 w-1.5 h-1.5 rounded-full bg-indigo-400 flex-shrink-0" />
              All cancellation times are calculated based on the scheduled pick-up date and time.
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 w-1.5 h-1.5 rounded-full bg-indigo-400 flex-shrink-0" />
              No-shows (failure to pick up without cancelling) are treated as a no-refund cancellation.
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 w-1.5 h-1.5 rounded-full bg-indigo-400 flex-shrink-0" />
              Refunds are credited back to the original payment method used during booking.
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 w-1.5 h-1.5 rounded-full bg-indigo-400 flex-shrink-0" />
              If the vehicle owner cancels a booking, the customer always receives a full 100% refund.
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 w-1.5 h-1.5 rounded-full bg-indigo-400 flex-shrink-0" />
              DriveHub reserves the right to modify this policy. Any changes will be communicated via email.
            </li>
          </ul>
        </div>

        {/* FAQ Section */}
        <div className="mb-10">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <FiHelpCircle className="text-indigo-600" />
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-xl overflow-hidden transition-all duration-200 hover:border-gray-300"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full flex items-center justify-between px-6 py-4 text-left"
                >
                  <span className="text-sm font-medium text-gray-900 pr-4">{faq.q}</span>
                  <FiChevronDown
                    className={`w-5 h-5 text-gray-400 flex-shrink-0 transition-transform duration-300 ${
                      openFaq === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <div
                  className={`px-6 transition-all duration-300 ease-in-out overflow-hidden ${
                    openFaq === index ? 'max-h-48 pb-5 opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <p className="text-sm text-gray-600 leading-relaxed">{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Contact CTA */}
        <div className="text-center bg-gray-50 border border-gray-200 rounded-2xl p-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Still have questions?</h3>
          <p className="text-sm text-gray-500 mb-5">
            Our support team is here to help you with any cancellation-related concerns.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white text-sm font-semibold rounded-xl hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-500/20"
          >
            Contact Support
          </a>
        </div>
      </div>
    </div>
  );
};

export default CancellationPolicy;
