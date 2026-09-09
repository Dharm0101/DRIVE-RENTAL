import React from 'react';
import { FiShield, FiAlertTriangle, FiCheckCircle, FiTool, FiUserCheck, FiSmartphone, FiAward } from 'react-icons/fi';

const SafetyGuidelines = () => {
  const customerSafety = [
    {
      title: "Pre-trip Inspection",
      description: "Walk around the vehicle and inspect for any pre-existing damage (scratches, dents). Document it by taking photos in the DriveHub app before driving off.",
    },
    {
      title: "Check Tires & Fluids",
      description: "Ensure the tire pressure is adequate and there are no visible leaks under the vehicle. Confirm that fuel and other fluid levels are sufficient.",
    },
    {
      title: "Familiarize with Controls",
      description: "Before hitting the road, adjust your mirrors, seat position, and steering wheel. Locate the hazard lights, wipers, headlights, and parking brake.",
    },
    {
      title: "Observe Traffic Laws",
      description: "Strictly adhere to speed limits, wear your seatbelt at all times, and never drive under the influence or use your phone while driving.",
    },
  ];

  const ownerSafety = [
    {
      title: "Regular Maintenance Checks",
      description: "Perform frequent check-ups on your vehicle's engine, brakes, suspension, and tires. Keep a detailed service log up to date.",
    },
    {
      title: "Sanitization & Cleanliness",
      description: "Thoroughly clean and sanitize the vehicle's interior (steering wheel, dashboard, door handles, and gear shifter) before handing over to a customer.",
    },
    {
      title: "Provide Essential Documents",
      description: "Keep a copy of the vehicle registration certificate (RC), valid pollution under control (PUC) certificate, and insurance papers securely in the glove box.",
    },
    {
      title: "Clear Instructions",
      description: "Guide the renter on any unique characteristics of your vehicle (e.g., fuel lid release button location, special gear lock, infotainment settings).",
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
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Safety Guidelines</h1>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            At DriveHub, safety is our top priority. Follow these guidelines to ensure a secure, reliable, and smooth journey for everyone.
          </p>
        </div>

        {/* Core Principles */}
        <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 mb-12 shadow-sm">
          <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <FiAward className="text-indigo-600" />
            Our Core Safety Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <div className="text-indigo-600 font-semibold flex items-center gap-2">
                <FiUserCheck className="flex-shrink-0" />
                Verified Community
              </div>
              <p className="text-sm text-gray-600">
                All drivers and vehicle hosts undergo secure identity verification before renting or listing on DriveHub.
              </p>
            </div>
            <div className="space-y-2">
              <div className="text-indigo-600 font-semibold flex items-center gap-2">
                <FiTool className="flex-shrink-0" />
                Maintained Fleets
              </div>
              <p className="text-sm text-gray-600">
                Owners are required to keep their vehicles in top mechanical condition and perform periodic maintenance check-ups.
              </p>
            </div>
            <div className="space-y-2">
              <div className="text-indigo-600 font-semibold flex items-center gap-2">
                <FiSmartphone className="flex-shrink-0" />
                24/7 Digital Support
              </div>
              <p className="text-sm text-gray-600">
                In-app emergency assistance and customer care support are always available during active bookings.
              </p>
            </div>
          </div>
        </div>

        {/* Renter/Customer Guidelines */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600">
              <FiCheckCircle className="w-5 h-5" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Guidelines for Renters (Customers)</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {customerSafety.map((item, idx) => (
              <div key={idx} className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-md transition-all duration-300">
                <h3 className="text-lg font-bold text-gray-900 mb-2 flex items-center gap-2">
                  <span className="text-indigo-600 text-sm font-semibold">{`0${idx + 1}`}</span>
                  {item.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Host/Owner Guidelines */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600">
              <FiTool className="w-5 h-5" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Guidelines for Vehicle Owners (Hosts)</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ownerSafety.map((item, idx) => (
              <div key={idx} className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-md transition-all duration-300">
                <h3 className="text-lg font-bold text-gray-900 mb-2 flex items-center gap-2">
                  <span className="text-indigo-600 text-sm font-semibold">{`0${idx + 1}`}</span>
                  {item.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Emergency Contacts */}
        <div className="bg-red-50 border border-red-200 rounded-2xl p-6 sm:p-8 mb-12">
          <h2 className="text-xl font-bold text-red-900 mb-4 flex items-center gap-2">
            <FiAlertTriangle className="text-red-600" />
            What to do in case of an accident or emergency?
          </h2>
          <div className="space-y-4 text-sm text-red-800">
            <p>
              Your safety is paramount. If you are involved in a breakdown, mechanical failure, or road accident:
            </p>
            <ol className="list-decimal list-inside space-y-2 pl-2">
              <li>Pull over to a safe spot, turn on your hazard lights, and ensure all passengers are safe.</li>
              <li>Contact emergency services immediately if there are any injuries.</li>
              <li>Notify our 24/7 Roadside Assistance team via the Help section or Support page.</li>
              <li>Document the scene with photos and contact details of any third parties involved.</li>
              <li>Inform the vehicle owner as soon as it is safe to do so.</li>
            </ol>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center bg-gray-50 border border-gray-200 rounded-2xl p-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Have safety concerns?</h3>
          <p className="text-sm text-gray-500 mb-5">
            If you encounter issues with a vehicle or suspect unsafe activity, contact our safety response team immediately.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white text-sm font-semibold rounded-xl hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-500/20"
          >
            Contact Safety Team
          </a>
        </div>
      </div>
    </div>
  );
};

export default SafetyGuidelines;
