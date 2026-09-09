import { FiInfo, FiLayers, FiSettings, FiEye } from 'react-icons/fi';

const CookiePolicy = () => {
  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto space-y-10">
        {/* Header */}
        <div className="border-b border-neutral-900 pb-6">
          <h1 className="text-3xl font-extrabold text-white sm:text-4xl">Cookie Policy</h1>
          <p className="text-gray-400 mt-2 text-sm">Last updated: July 2026</p>
        </div>

        {/* Content */}
        <div className="space-y-8 text-gray-400 text-sm sm:text-base leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <FiInfo className="text-primary-500 w-5 h-5" />
              1. What Are Cookies?
            </h2>
            <p>
              Cookies are small text files placed on your computer or mobile device by websites that you visit. They are widely used to make websites work, or work more efficiently, as well as to provide information to the owners of the site.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <FiLayers className="text-primary-500 w-5 h-5" />
              2. How We Use Cookies
            </h2>
            <p>
              DriveHub uses cookies to enhance your browsing experience, remember your preferences, verify your sessions, and compile anonymous statistical data on how our platform is used.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
              <div className="bg-neutral-950/80 border border-neutral-900 rounded-2xl p-5 space-y-2">
                <h3 className="font-bold text-white text-sm">Essential Cookies</h3>
                <p className="text-xs text-gray-500">
                  Required for core site features, such as user authentication, booking states, security, and session management.
                </p>
              </div>
              <div className="bg-neutral-950/80 border border-neutral-900 rounded-2xl p-5 space-y-2">
                <h3 className="font-bold text-white text-sm">Analytics & Preference</h3>
                <p className="text-xs text-gray-500">
                  Remember your city preference and search dates, and analyze traffic to improve our vehicle listings.
                </p>
              </div>
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <FiSettings className="text-primary-500 w-5 h-5" />
              3. Managing Your Preferences
            </h2>
            <p>
              Most browsers allow you to control cookies through their settings preferences. You can configure your browser to block cookies or alert you when they are being sent. Note that blocking essential cookies may prevent you from logging in or booking vehicles.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <FiEye className="text-primary-500 w-5 h-5" />
              4. Contact Us
            </h2>
            <p>
              If you have any questions about our use of cookies or other tracking technologies, please email us at <span className="text-primary-400 font-semibold">privacy@drivehub.in</span>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default CookiePolicy;
