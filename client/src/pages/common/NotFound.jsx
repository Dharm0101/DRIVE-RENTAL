import { Link } from 'react-router-dom';
import { FiHome } from 'react-icons/fi';

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 pt-16">
      <div className="text-center max-w-md">
        <h1 className="text-9xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-purple-600 mb-4 opacity-50">
          404
        </h1>
        <h2 className="text-3xl font-bold text-white mb-4">Page Not Found</h2>
        <p className="text-dark-400 mb-8">
          The page you are looking for doesn't exist or has been moved. Let's get you back on track.
        </p>
        <Link to="/" className="inline-flex items-center gap-2 px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-xl transition-all">
          <FiHome />
          Back to Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
