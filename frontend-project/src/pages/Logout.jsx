import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Logout = ({ onLogout }) => {
  const navigate = useNavigate();

  useEffect(() => {
    localStorage.removeItem('user');
    if (onLogout) onLogout();
    navigate('/login');
  }, [navigate, onLogout]);

  return (
    <div className="flex items-center justify-center py-12" role="status" aria-live="polite">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-rwanda-blue" />
      <span className="sr-only">Logging out...</span>
    </div>
  );
};

export default Logout;