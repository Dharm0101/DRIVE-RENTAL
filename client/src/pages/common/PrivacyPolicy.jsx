import React from 'react';
import { FiLock, FiEye, FiCheckCircle, FiTrash2, FiShield, FiFileText } from 'react-icons/fi';

const PrivacyPolicy = () => {
  const sections = [
    {
      icon: <FiFileText className="w-6 h-6 text-indigo-600" />,
      title: "1. Information We Collect",
      content: "We collect information you provide directly to us when registering an account, updating your profile, listing or booking a vehicle, uploading documents (e.g. driving license), or communicating with us. This includes your name, email, phone number, physical address, payment information (processed securely through third-party gateways), and vehicle details.",
    },
    {
      icon: <FiEye className="w-6 h-6 text-indigo-600" />,
      title: "2. How We Use Your Information",
      content: "We use the collected data to verify your identity, facilitate rental bookings, handle payments and refunds, send transactional notifications and booking confirmations, provide roadside assistance, analyze platform usage, and prevent fraudulent activity or safety breaches on our marketplace.",
    },
    {
      icon: <FiLock className="w-6 h-6 text-indigo-600" />,
      title: "3. Data Sharing & Disclosure",
      content: "DriveHub does not sell or rent your personal information to third parties. We share data only with booking parties (customer details with vehicle owners, and vehicle location/details with customers), service providers (Razorpay for payments, Cloudinary for listing images, and Nodemailer for emails), and regulatory or law enforcement bodies when legally required.",
    },
    {
      icon: <FiShield className="w-6 h-6 text-indigo-600" />,
      title: "4. Data Security",
      content: "We employ industry-standard secure socket layer (SSL) encryption, hashed password storage, and secure authentication tokens (JWT) to safeguard your personal credentials and files against unauthorized access, loss, or disclosure.",
    },
    {
      icon: <FiTrash2 className="w-6 h-6 text-indigo-600" />,
      title: "5. Your Rights & Choice",
      content: "You have the right to access, edit, or delete your profile information, manage cookie preferences, or delete your account entirely by sending a request to our data protection team at privacy@drivehub.com. Deleting an account is subject to settling any active bookings or pending payment disputes.",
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
            <FiLock className="w-8 h-8 text-indigo-600" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Privacy Policy</h1>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Your privacy is extremely important to us. Learn about how we collect, use, store, and protect your personal information on the DriveHub platform.
          </p>
        </div>

        {/* Introduction */}
        <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 mb-8 shadow-sm">
          <p className="text-gray-600 text-sm leading-relaxed">
            Last Updated: July 09, 2026. This Privacy Policy applies to the DriveHub website, mobile applications, and all associated services. By accessing or using our marketplace, you consent to the collection and use of your data as described in this policy.
          </p>
        </div>

        {/* Policy Sections */}
        <div className="space-y-6 mb-12">
          {sections.map((section, idx) => (
            <div key={idx} className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 hover:shadow-md transition-all duration-300">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2.5 bg-indigo-50 border border-indigo-100 rounded-xl flex items-center justify-center">
                  {section.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-900">{section.title}</h3>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed pl-1">
                {section.content}
              </p>
            </div>
          ))}
        </div>

        {/* Cookie Notice */}
        <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6 sm:p-8 mb-12">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <FiCheckCircle className="text-indigo-600" />
            Cookies & Tracking Technologies
          </h2>
          <p className="text-sm text-gray-700 leading-relaxed">
            DriveHub uses functional and analytics cookies to recognize you when you log in, save your wishlist preferences, and collect anonymous system usage analytics to improve frontend speed and user interface transitions. You can choose to disable cookies in your web browser settings, but it may affect your ability to stay logged in or save active settings.
          </p>
        </div>

        {/* Contact Information */}
        <div className="text-center bg-gray-50 border border-gray-200 rounded-2xl p-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Have privacy questions?</h3>
          <p className="text-sm text-gray-500 mb-5">
            If you have questions, feedback, or complaints regarding this policy or data storage practices, contact our Data Protection Officer.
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

export default PrivacyPolicy;
