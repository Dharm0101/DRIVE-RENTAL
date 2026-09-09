import { useSelector } from 'react-redux';

const useAuth = () => {
  const { user, isAuthenticated, loading, token, error } = useSelector(
    (state) => state.auth
  );

  return {
    user,
    token,
    isAuthenticated,
    loading,
    error,
    isOwner: user?.role === 'owner',
    isAdmin: user?.role === 'admin',
    isCustomer: user?.role === 'customer',
  };
};

export default useAuth;
