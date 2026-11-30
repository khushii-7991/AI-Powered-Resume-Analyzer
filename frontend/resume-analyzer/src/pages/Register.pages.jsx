import { useState } from "react";
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { registerRequest } from '../services/authService';
import './Auth.css';
function Register(){
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  
  const [loading, setLoading] = useState(false);

const navigate = useNavigate();
 const handleSubmit = async (e) => {
    e.preventDefault();

    setError('');

    if (
        !name.trim() ||
        !email.trim() ||
        !password ||
        !confirmPassword
    ) {
        setError('All fields are required');
        return;
    }

    if (password.length < 8) {
        setError('Password must be at least 8 characters');
        return;
    }

    if (password !== confirmPassword) {
        setError('Passwords do not match');
        return;
    }

    try {
        setLoading(true);

        await registerRequest({
            name: name,
            email: email,
            password: password
        });

        navigate('/login', {
            replace: true,
            state: {
                message: 'Registration successful. Please login.'
            }
        });

    } catch (error) {
        setError(
            error.response?.data?.message ||
            'Unable to register. Please try again.'
        );

    } finally {
        setLoading(false);
    }
};

   return(
     <div className="auth-container">
      <form className="auth-form" onSubmit={handleSubmit}>

        <h1>Create Account</h1>
        <p>Start your journey with ResumeAI</p>

     {/* //   {error && <p className="error-message">{error}</p>} */}

        <label htmlFor="name">Full Name</label>
        <input
          id="name"
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          placeholder="Create a password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <label htmlFor="confirmPassword">Confirm Password</label>
        <input
          id="confirmPassword"
          type="password"
          placeholder="Confirm your password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
        />

        {error && (
    <p className="auth-error" role="alert">
        {error}
    </p>
)}

       <button type="submit" disabled={loading}>
    {loading ? 'Creating Account...' : 'Register'}
</button>

        <p>
          Already have an account? <Link to="/login">Login</Link>
        </p>

      </form>
    </div>
   );
}
export default Register;