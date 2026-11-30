import { useState } from "react";
import { Link, useNavigate,
    useLocation
 } from "react-router-dom";

 import { useAuth } from '../context/AuthContext';
import './Auth.css';

function Login(){

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const { login } = useAuth();

const navigate = useNavigate();

const location = useLocation();

const [loading, setLoading] = useState(false);
const handleSubmit = async (e) => {

    e.preventDefault();
    setError('');

    if (!email.trim() || !password) {
        setError('Email and password are required');
        return;
    }

    try {

        setLoading(true);

        await login({
            email: email,
            password: password
        });

        navigate('/dashboard', {
            replace: true
        });

    } catch (error) {

        setError(
            error.response?.data?.message ||
            'Unable to login. Please try again.'
        );

    } finally {
        setLoading(false);
    }
};
    return(
         <div className="auth-container">

        <form className="auth-form" onSubmit={handleSubmit}>

            <h1>Welcome Back</h1>
            <p>Login to your ResumeAI account</p>

            {location.state?.message && (
                <p className="auth-success" role="status">
                    {location.state.message}
                </p>
            )}

            <label htmlFor="login-email">Email</label>

        <input
          id="login-email"
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label htmlFor="login-password">Password</label>

        <input
          id="login-password"
          type={showPassword ? 'text' : 'password'}
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button
          type="button"
          className="toggle-password"
          onClick={() => setShowPassword(!showPassword)}
        >
           {showPassword ? 'Hide Password' : 'Show Password'}
        </button>

        {error && (
    <p className="auth-error" role="alert">
        {error}
    </p>
)}
<button type="submit" disabled={loading}>
    {loading ? 'Logging in...' : 'Login'}
</button>
        <p>
          Don't have an account?
          {' '}
          <Link to="/register">Register</Link>
        </p>

      </form>
        </div>
    );
}
export default Login;