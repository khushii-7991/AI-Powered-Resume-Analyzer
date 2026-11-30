import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

import '../pages/Auth.css';

function ProtectedRoute({ children }) {

    const { user, loading, sessionError } = useAuth();

    if (loading) {
        return (
            <div className="auth-loading">
                Checking your session...
            </div>
        );
    }

    if (sessionError) {
        return (
            <div className="auth-loading" role="alert">
                {sessionError}
            </div>
        );
    }

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    return children;
}

export default ProtectedRoute;