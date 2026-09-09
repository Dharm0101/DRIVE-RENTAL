import { motion } from 'framer-motion';
import { FiLoader } from 'react-icons/fi';

const variants = {
  primary:
    'bg-primary-600 hover:bg-primary-700 text-white hover:shadow-md shadow-sm',
  secondary:
    'bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 shadow-sm',
  outline:
    'border-2 border-primary-600 text-primary-600 hover:bg-primary-50',
  danger:
    'bg-red-600 hover:bg-red-700 text-white hover:shadow-md shadow-sm',
  ghost: 'text-gray-500 hover:text-gray-900 hover:bg-gray-100',
};

const sizes = {
  sm: 'px-4 py-2 text-sm rounded-lg',
  md: 'px-6 py-3 text-sm rounded-xl',
  lg: 'px-8 py-4 text-base rounded-xl',
};

const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  icon: Icon,
  type = 'button',
  className = '',
  ...rest
}) => {
  return (
    <motion.button
      whileTap={{ scale: 0.95 }}
      className={`
        inline-flex items-center justify-center gap-2 font-semibold
        transition-all duration-300
        disabled:opacity-50 disabled:cursor-not-allowed
        ${variants[variant]}
        ${sizes[size]}
        ${className}
      `}
      type={type}
      disabled={disabled || loading}
      {...rest}
    >
      {loading ? (
        <FiLoader className="w-5 h-5 animate-spin" />
      ) : Icon ? (
        <Icon className="w-5 h-5" />
      ) : null}
      {children}
    </motion.button>
  );
};

export default Button;
