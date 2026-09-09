import React from 'react';
import { FiShield, FiFileText, FiCheckCircle, FiAlertTriangle, FiBookOpen, FiActivity } from 'react-icons/fi';

const TermsOfService = () => {
  const terms = [
    {
      title: "1. Account Registration & Verification",
      content: "To access most features of the DriveHub platform, you must register for an account. By registering, you agree to provide accurate, complete, and up-to-date information. Drivers must upload a valid driving license, and hosts must prove ownership or authorization to list the vehicles. DriveHub reserves the right to suspend or terminate accounts that provide false or fraudulent data.",
    },
    {
      title: "2. Booking Agreements & Handover",
      content: "When a renter creates a booking, it constitutes a binding contract between the renter and the vehicle host. The renter agrees to pick up and return the vehicle at the agreed times and locations. Both parties must perform a pre-rental inspect, record current fuel/odometer readings, and take pictures of the vehicle condition in the app.",
    },
    {
      title: "3. User Fees, Payments & Taxes",
      content: "All payments are processed securely through our payment gateway. Renters agree to pay the daily rental price, platform service fees (5%), and any extra charges (late return fees, excess fuel charges, clean fees, toll fees, or traffic fine reimbursements). Hosts agree to pay platform commissions on successful rentals as detailed in the dashboard.",
    },
    {
      title: "4. Cancellation & Refund Policy",
      content: "Cancellations are subject to the DriveHub Cancellation Policy. Full refunds are provided for cancellations made more than 48 hours before pick-up. Late cancellations (24–48 hours) receive a 50% refund, and cancellations made within 24 hours are non-refundable. Platform fees are refunded proportionally depending on the cancellation window.",
    },
    {
      title: "5. Vehicle Usage & Prohibited Activities",
      content: "Renters must operate the vehicle safely and comply with all traffic rules. Prohibited activities include off-roading, racing, street driving practice, towing other vehicles, carrying illegal substances, driving under the influence of substances, or subleasing/renting the vehicle to third parties.",
    },
    {
      title: "6. Limitation of Liability",
      content: "DriveHub operates as a marketplace platform connecting hosts and renters. DriveHub is not liable for vehicle malfunctions, personal injury, property damage, loss of belongings during the rental period, or disputes arising between hosts and renters. Platform liability is limited to the commission fees paid for the specific booking.",
    },
  ];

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
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Terms of Service</h1>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Please read these terms carefully. By using the DriveHub marketplace, you agree to comply with and be bound by the following rules and conditions.
          </p>
        </div>

        {/* Introduction */}
        <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 mb-8 shadow-sm">
          <h3 className="text-lg font-bold text-gray-900 mb-2 flex items-center gap-2">
            <FiBookOpen className="text-indigo-600" />
            User Agreement
          </h3>
          <p className="text-sm text-gray-600 leading-relaxed">
            Welcome to DriveHub. These Terms of Service ('Terms') govern your access to and use of our web portal, API endpoints, mobile application, and transactional services. These Terms constitute a legally binding agreement between you and DriveHub. If you do not agree to these terms, you must immediately cease accessing or using the platform.
          </p>
        </div>

        {/* Policy Sections */}
        <div className="space-y-6 mb-12">
          {terms.map((term, idx) => (
            <div key={idx} className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 hover:shadow-md transition-all duration-300">
              <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                {term.title}
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                {term.content}
              </p>
            </div>
          ))}
        </div>

        {/* Indemnity Notice */}
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 sm:p-8 mb-12">
          <h2 className="text-xl font-bold text-amber-900 mb-4 flex items-center gap-2">
            <FiAlertTriangle className="text-amber-600" />
            Indemnification Clause
          </h2>
          <p className="text-sm text-amber-800 leading-relaxed">
            You agree to indemnify, defend, and hold harmless DriveHub, its parent companies, affiliates, directors, employees, and software agents from and against any claims, liabilities, damages, losses, and expenses (including legal fees) arising out of or in any way connected with your access to the platform, listing of unsafe vehicles, negligent driving, traffic violations, or violation of these Terms.
          </p>
        </div>

        {/* Contact Information */}
        <div className="text-center bg-gray-50 border border-gray-200 rounded-2xl p-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Questions about our Terms?</h3>
          <p className="text-sm text-gray-500 mb-5">
            If you need clarification on any part of these Terms of Service, feel free to contact our legal compliance team.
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

export default TermsOfService;
