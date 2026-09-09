import { Link } from 'react-router-dom';
import { FiTruck, FiMail, FiPhone, FiMapPin } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="relative bg-white border-t border-gray-200 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary-600 flex items-center justify-center shadow-sm">
                <FiTruck className="w-4 h-4 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">DriveHub</span>
            </Link>
            <p className="text-gray-600 text-sm leading-relaxed">
              India's premium vehicle rental marketplace. Find your perfect ride from a curated collection of verified vehicles.
            </p>

          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-gray-900 font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { label: 'Browse Vehicles', path: '/vehicles' },
                { label: 'How It Works', path: '/#how-it-works' },
                { label: 'About Us', path: '/about' },
                { label: 'My Bookings', path: '/customer/my-bookings' },
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-gray-600 hover:text-primary-600 text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-gray-900 font-semibold mb-4">Support</h4>
            <ul className="space-y-3">
              {[
                { label: 'Help Center', path: '/help-center' },
                { label: 'FAQ', path: '/faq' },
                { label: 'Safety Guidelines', path: '/safety-guidelines' },
                { label: 'Cancellation Policy', path: '/cancellation-policy' },
                { label: 'Insurance Info', path: '/insurance-info' },
              ].map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-gray-600 hover:text-primary-600 text-sm transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-gray-900 font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-gray-600 text-sm">
                <Link to="/contact" className="hover:text-primary-600 transition-colors flex items-center gap-3">
                  <FiMail className="w-4 h-4 text-primary-600" />
                  Contact Us Form
                </Link>
              </li>
              <li className="flex items-center gap-3 text-gray-600 text-sm">
                <FiMail className="w-4 h-4 text-primary-600" />
                support@drivehub.in
              </li>
              <li className="flex items-center gap-3 text-gray-600 text-sm">
                <FiPhone className="w-4 h-4 text-primary-600" />
                +91 98765 43210
              </li>
              <li className="flex items-start gap-3 text-gray-600 text-sm">
                <FiMapPin className="w-4 h-4 text-primary-600 mt-0.5" />
                123 Tech Park, Bengaluru, Karnataka 560001
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-gray-200 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} DriveHub. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {[
              { label: 'Privacy Policy', path: '/privacy-policy' },
              { label: 'Terms of Service', path: '/terms' },
              { label: 'Cookie Policy', path: '/cookie-policy' },
            ].map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="text-gray-500 hover:text-gray-900 text-sm transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
