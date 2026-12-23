import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute({ children }) {
  const { token, loading } = useAuth();

  if (loading) {
    return <div className="screen-loader">Checking your session...</div>;
  }

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
