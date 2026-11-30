import { Link, NavLink } from 'react-router-dom';
import { useState } from 'react';

import { useNavigate } from 'react-router-dom';

import { useAuth } from '../context/AuthContext';
import './Navbar.css';

function Navbar(){
    const { user, loading, logout } = useAuth();

const navigate = useNavigate();

const [loggingOut, setLoggingOut] = useState(false);

const [logoutError, setLogoutError] = useState('');
const handleLogout = async () => {

    setLogoutError('');

    try {

        setLoggingOut(true);

        await logout();

        navigate('/login', {
            replace: true
        });

    } catch (error) {

        setLogoutError(
            'Logout failed. Please try again.'
        );

    } finally {
        setLoggingOut(false);
    }
};
    return(
        <nav className="navbar">
            <Link to="/" className="logo">ResumeAI</Link>

              <div className="nav-links">

    <NavLink to="/" end>
        Home
    </NavLink>

    {user && (
        <>
            <NavLink to="/analyze">Analyze</NavLink>

            <NavLink to="/dashboard">Dashboard</NavLink>

            <NavLink to="/history">History</NavLink>

            <NavLink to="/interview">Interview Prep</NavLink>
        </>
    )}

</div>

             <div className="auth-links">

    {!loading && (
        user ? (
            <>
                <span className="nav-username">
                    {user.name}
                </span>

                <button
                    type="button"
                    className="logout-btn"
                    onClick={handleLogout}
                    disabled={loggingOut}
                >
                    {loggingOut ? 'Logging out...' : 'Logout'}
                </button>
            </>
        ) : (
            <>
                <NavLink to="/login">
                    Login
                </NavLink>

                <NavLink
                    to="/register"
                    className="signup-btn"
                >
                    Sign Up
                </NavLink>
            </>
        )
    )}

    {logoutError && (
        <span className="logout-error" role="alert">
            {logoutError}
        </span>
    )}

</div>
        </nav>

    );
}
export default Navbar;