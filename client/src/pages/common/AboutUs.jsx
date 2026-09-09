import React from 'react';
import { Link } from 'react-router-dom';
import { FiUsers, FiShield, FiTrendingUp } from 'react-icons/fi';

const AboutUs = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-indigo-50/30 relative overflow-hidden py-12">
      <div className="absolute inset-0 car-pattern-lg pointer-events-none" />
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-100/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-100/20 rounded-full blur-3xl pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl tracking-tight font-extrabold text-gray-900 sm:text-5xl md:text-6xl">
            <span className="block xl:inline">About</span>{' '}
            <span className="block text-indigo-600 xl:inline">DriveHub</span>
          </h1>
          <p className="mt-3 max-w-md mx-auto text-base text-gray-500 sm:text-lg md:mt-5 md:text-xl md:max-w-3xl">
            We are revolutionizing the way people rent vehicles. Whether you need a car for a weekend getaway, an SUV for a family trip, or a bike for city exploring, we connect you with trusted owners.
          </p>
        </div>

        {/* Feature Highlights */}
        <div className="py-12 bg-white rounded-3xl shadow-xl overflow-hidden mb-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              <div className="text-center p-6 transition-transform hover:-translate-y-2 duration-300">
                <div className="flex items-center justify-center h-16 w-16 rounded-full bg-indigo-100 text-indigo-600 mx-auto mb-4">
                  <FiUsers size={28} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Community Driven</h3>
                <p className="text-gray-500">Built by a community of passionate drivers and vehicle owners who believe in sharing resources and creating value.</p>
              </div>
              <div className="text-center p-6 transition-transform hover:-translate-y-2 duration-300">
                <div className="flex items-center justify-center h-16 w-16 rounded-full bg-indigo-100 text-indigo-600 mx-auto mb-4">
                  <FiShield size={28} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Trust & Safety</h3>
                <p className="text-gray-500">Every owner and renter is verified. Our secure platform ensures your bookings and payments are protected.</p>
              </div>
              <div className="text-center p-6 transition-transform hover:-translate-y-2 duration-300">
                <div className="flex items-center justify-center h-16 w-16 rounded-full bg-indigo-100 text-indigo-600 mx-auto mb-4">
                  <FiTrendingUp size={28} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Seamless Experience</h3>
                <p className="text-gray-500">A completely digital process from booking to returns, allowing you to hit the road faster with zero hassle.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="bg-indigo-700 rounded-3xl shadow-lg text-center p-10 md:p-16">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl mb-4">
            Ready to hit the road?
          </h2>
          <p className="text-lg leading-6 text-indigo-200 mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied customers who have already discovered the easiest way to rent vehicles.
          </p>
          <div className="flex justify-center gap-4">
            <Link
              to="/vehicles"
              className="px-8 py-3 border border-transparent text-base font-medium rounded-xl text-indigo-700 bg-white hover:bg-gray-50 transition-colors shadow-md"
            >
              Browse Vehicles
            </Link>
            <Link
              to="/register"
              className="px-8 py-3 border border-transparent text-base font-medium rounded-xl text-white bg-indigo-600 hover:bg-indigo-500 transition-colors shadow-md border-white/20"
            >
              Sign Up
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AboutUs;
