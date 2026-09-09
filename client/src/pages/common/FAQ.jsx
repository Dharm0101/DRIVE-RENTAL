import React, { useState } from 'react';
import { FiChevronDown, FiChevronUp } from 'react-icons/fi';

const faqs = [
  {
    question: "How do I book a vehicle on DriveHub?",
    answer: "Simply sign up for an account, browse the available vehicles in your area, select your desired dates, and proceed to checkout. Once your payment is verified and the owner approves, your booking is confirmed!"
  },
  {
    question: "Do I need insurance to rent a vehicle?",
    answer: "All rentals booked through DriveHub include basic liability insurance provided by our platform partners. However, we recommend reviewing the vehicle specifics and considering premium coverage at checkout if desired."
  },
  {
    question: "What is the cancellation policy?",
    answer: "You can cancel for a full refund up to 48 hours before your trip starts. Cancellations made within 48 hours are subject to a cancellation fee."
  },
  {
    question: "How do I communicate with the vehicle owner?",
    answer: "Once your booking is confirmed, you can use our in-app messaging system or contact form to communicate directly with the owner for pick-up details and questions."
  },
  {
    question: "Who can list a vehicle on DriveHub?",
    answer: "Anyone who meets our safety and verification standards can become an owner. Your vehicle must be manufactured after 1990, be in good condition, and pass a basic inspection."
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-blue-50/30 relative overflow-hidden py-12">
      <div className="absolute inset-0 car-pattern-lg pointer-events-none" />
      <div className="absolute top-20 -right-32 w-[500px] h-[500px] bg-indigo-100/25 rounded-full blur-3xl pointer-events-none" />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">
            Frequently Asked <span className="text-indigo-600">Questions</span>
          </h1>
          <p className="mt-4 text-lg text-gray-500">
            Have questions? We're here to help. If you don't find what you're looking for, feel free to contact us.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden transition-all duration-300"
            >
              <button
                className="w-full px-6 py-5 text-left flex justify-between items-center focus:outline-none"
                onClick={() => toggleAccordion(index)}
              >
                <span className="text-lg font-medium text-gray-900">{faq.question}</span>
                <span className={`ml-4 text-indigo-500 transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`}>
                  <FiChevronDown size={24} />
                </span>
              </button>
              
              <div 
                className={`px-6 transition-all duration-300 ease-in-out overflow-hidden ${
                  openIndex === index ? 'max-h-96 pb-5 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <p className="text-gray-600 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default FAQ;
