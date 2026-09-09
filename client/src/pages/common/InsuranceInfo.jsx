import React from 'react';
import { FiShield, FiFileText, FiCheckCircle, FiPlus, FiAlertCircle, FiActivity } from 'react-icons/fi';

const InsuranceInfo = () => {
  const coverageDetails = [
    {
      title: "Third-Party Liability (TPL)",
      limit: "Up to ₹1,000,000",
      description: "Covers bodily injury and property damage of third parties in the event of an accident involving the rented vehicle. This is included automatically in all active rentals.",
    },
    {
      title: "Collision Damage Protection",
      limit: "Subject to Deductible",
      description: "Limits your financial responsibility for physical damage to the rental car during the booking period, provided you comply with all terms and safety guidelines.",
    },
    {
      title: "Theft & Vandalism Protection",
      limit: "Full Coverage",
      description: "Protects you against the financial cost of vehicle theft or vandalism while parked securely. Requires filing an official police report (FIR) within 6 hours.",
    },
    {
      title: "Roadside Assistance (RSA)",
      limit: "24/7 Coverage",
      description: "Includes emergency towing, battery jump-starts, flat tire replacements, and key lock-out assistance anywhere within the state boundaries.",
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
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Insurance & Protection</h1>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Drive with complete peace of mind. Learn about the comprehensive insurance plans and damage protection options included with every DriveHub rental.
          </p>
        </div>

        {/* Protection Plans Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {coverageDetails.map((plan, idx) => (
            <div key={idx} className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 hover:shadow-md transition-all duration-300">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold text-gray-900">{plan.title}</h3>
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-100">
                  {plan.limit}
                </span>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed mb-4">{plan.description}</p>
              <div className="flex items-center gap-1.5 text-xs font-medium text-emerald-600">
                <FiCheckCircle /> Included in basic platform fee
              </div>
            </div>
          ))}
        </div>

        {/* Claims Process */}
        <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 mb-12 shadow-sm">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <FiActivity className="text-indigo-600" />
            How to File a Claim
          </h2>
          <div className="relative border-l border-indigo-100 ml-4 space-y-8">
            <div className="relative pl-6">
              <div className="absolute -left-3 top-1 w-6 h-6 rounded-full bg-indigo-600 text-white flex items-center justify-center text-xs font-bold shadow-sm">
                1
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-1">Ensure Safety & Secure Evidence</h4>
              <p className="text-sm text-gray-600">
                Take pictures of the damage on both vehicles, collect third-party contact information, and record the exact location and time of the incident.
              </p>
            </div>
            <div className="relative pl-6">
              <div className="absolute -left-3 top-1 w-6 h-6 rounded-full bg-indigo-600 text-white flex items-center justify-center text-xs font-bold shadow-sm">
                2
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-1">File a Police Report (FIR)</h4>
              <p className="text-sm text-gray-600">
                For major accidents, theft, or vandalism, file a First Information Report (FIR) at the nearest police station immediately. Copy of FIR is mandatory for claims.
              </p>
            </div>
            <div className="relative pl-6">
              <div className="absolute -left-3 top-1 w-6 h-6 rounded-full bg-indigo-600 text-white flex items-center justify-center text-xs font-bold shadow-sm">
                3
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-1">Submit Claim on DriveHub</h4>
              <p className="text-sm text-gray-600">
                Go to your Booking detail page, select 'File Insurance Claim', and upload pictures, FIR copy, and incident details within 24 hours of the trip completion.
              </p>
            </div>
          </div>
        </div>

        {/* Exclusions Notice */}
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 sm:p-8 mb-12">
          <h2 className="text-xl font-bold text-amber-900 mb-4 flex items-center gap-2">
            <FiAlertCircle className="text-amber-600" />
            Important Protection Exclusions
          </h2>
          <div className="space-y-4 text-sm text-amber-800">
            <p>
              Please note that insurance coverage will be voided, and you will be held 100% personally liable for damages if any of the following occur:
            </p>
            <ul className="list-disc list-inside space-y-2 pl-2">
              <li>Driving without a valid license or allowing an unauthorized driver to drive.</li>
              <li>Operating the vehicle under the influence of alcohol, drugs, or prescription narcotics.</li>
              <li>Negligence, such as ignoring critical dashboard warning lights or misfueling (e.g. putting diesel in a petrol engine).</li>
              <li>Off-roading, racing, or driving on unsafe unpaved terrain.</li>
              <li>Failure to report the incident to DriveHub and the local police within 24 hours.</li>
            </ul>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center bg-gray-50 border border-gray-200 rounded-2xl p-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Need a Policy copy?</h3>
          <p className="text-sm text-gray-500 mb-5">
            If you need a copy of the master insurance policy document or have questions about coverage levels, contact our support team.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white text-sm font-semibold rounded-xl hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-500/20"
          >
            Get Help & Support
          </a>
        </div>
      </div>
    </div>
  );
};

export default InsuranceInfo;
