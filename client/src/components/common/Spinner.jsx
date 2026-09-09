import { FiLoader } from 'react-icons/fi';

const Spinner = ({ fullScreen = false, size = 'md', className = '' }) => {
  const sizeClasses = {
    sm: 'w-5 h-5',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16',
  };

  if (fullScreen) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-dark-900/80 backdrop-blur-sm">
        <div className="flex flex-col items-center gap-4">
          <FiLoader
            className={`${sizeClasses.xl} text-primary-500 animate-spin`}
          />
          <p className="text-dark-300 text-sm animate-pulse">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`flex items-center justify-center py-12 ${className}`}>
      <FiLoader
        className={`${sizeClasses[size]} text-primary-500 animate-spin`}
      />
    </div>
  );
};

export default Spinner;
