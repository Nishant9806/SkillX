import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';

function Register() {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '' 
  });
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    if (formData.password !== formData.confirmPassword) {
        setMessage("Passwords do not match!");
        return;
    }

    try {
      const response = await fetch('http://localhost:3001/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            username: formData.username,
            email: formData.email,
            password: formData.password
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Something went wrong');
      }

      setMessage('Registration successful! Redirecting...');
      setTimeout(() => navigate('/login'), 1500);

    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <div style={{minHeight: '100vh', display: 'flex', flexDirection: 'column'}}>
      <Navbar />
      
      <div style={styles.container}>
        
        {/* --- PAGE HEADER --- */}
        <div style={styles.header}>
            <div style={styles.iconBox}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                    <circle cx="8.5" cy="7" r="4"></circle>
                    <line x1="20" y1="8" x2="20" y2="14"></line>
                    <line x1="23" y1="11" x2="17" y2="11"></line>
                </svg>
            </div>
            <h1 style={styles.title}>Join SkillX</h1>
            <p style={styles.subtitle}>Create your account and start collaborating</p>
        </div>

        {/* --- FORM CARD --- */}
        <div className="card-dark" style={styles.card}>
            <form onSubmit={handleSubmit}>
                
                {/* Username */}
                <div style={styles.inputGroup}>
                    <label style={styles.label}>Username</label>
                    <input 
                        type="text" name="username" placeholder="Enter your username"
                        className="input-dark"
                        value={formData.username} onChange={handleChange} required
                        style={styles.input}
                    />
                </div>

                {/* Email */}
                <div style={styles.inputGroup}>
                    <label style={styles.label}>Email Address</label>
                    <input 
                        type="email" name="email" placeholder="your.email@university.edu"
                        className="input-dark"
                        value={formData.email} onChange={handleChange} required
                        style={styles.input}
                    />
                </div>

                {/* Password */}
                <div style={styles.inputGroup}>
                    <label style={styles.label}>Password</label>
                    <input 
                        type="password" name="password" placeholder="Create a strong password (min 8 chars)"
                        className="input-dark"
                        value={formData.password} onChange={handleChange} required
                        style={styles.input}
                    />
                </div>

                {/* Confirm Password */}
                <div style={styles.inputGroup}>
                    <label style={styles.label}>Confirm Password</label>
                    <input 
                        type="password" name="confirmPassword" placeholder="Confirm your password"
                        className="input-dark"
                        value={formData.confirmPassword} onChange={handleChange} required
                        style={styles.input}
                    />
                </div>

                {/* Terms Checkbox */}
                <div style={styles.checkboxContainer}>
                    <input type="checkbox" required style={{accentColor: 'var(--primary-cyan)', width: '16px', height: '16px'}} />
                    <span style={{color: 'var(--text-secondary)', fontSize: '0.9rem'}}>
                        I agree to the <span style={{color: 'var(--primary-cyan)', cursor: 'pointer'}}>Terms of Service</span> and <span style={{color: 'var(--primary-cyan)', cursor: 'pointer'}}>Privacy Policy</span>
                    </span>
                </div>

                {/* Submit Button */}
                <button type="submit" className="btn-primary" style={styles.submitBtn}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                        <circle cx="8.5" cy="7" r="4"></circle>
                        <line x1="20" y1="8" x2="20" y2="14"></line>
                        <line x1="23" y1="11" x2="17" y2="11"></line>
                    </svg>
                    Create Account
                </button>

                {/* Message */}
                {message && <p style={{color: message.includes('successful') ? '#22c55e' : '#ef4444', textAlign: 'center', marginTop: '15px'}}>{message}</p>}
            </form>

            <div style={{textAlign: 'center', marginTop: '25px'}}>
                <p style={{color: 'var(--text-secondary)', fontSize: '0.95rem'}}>Already have an account?</p>
                <Link to="/login" style={{color: 'var(--primary-cyan)', fontWeight: '600', textDecoration: 'none'}}>Sign in here</Link>
            </div>
        </div>

        {/* --- BACK LINK --- */}
        <div style={{textAlign: 'center', marginTop: '30px', marginBottom: '50px'}}>
             <Link to="/" style={{color: 'var(--text-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', textDecoration: 'none'}}>
                <span>←</span> Back to Home
             </Link>
        </div>

      </div>
    </div>
  );
}

// --- STYLES WITH VARIABLES ---
const styles = {
  container: {
    width: '100%',
    maxWidth: '480px',
    margin: '0 auto',
    padding: '40px 20px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  header: {
    textAlign: 'center',
    marginBottom: '30px',
  },
  iconBox: {
    width: '60px',
    height: '60px',
    background: 'var(--gradient-main)', // 👈 Variable
    borderRadius: '16px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto 20px auto',
    boxShadow: 'var(--shadow-blue)', // 👈 Variable
  },
  title: {
    fontSize: '2rem',
    fontWeight: 'bold',
    color: 'var(--text-primary)', // 👈 Variable
    marginBottom: '10px',
  },
  subtitle: {
    color: 'var(--text-secondary)', // 👈 Variable
    fontSize: '1rem',
  },
  card: {
    width: '100%',
    // .card-dark handles bg and border
  },
  inputGroup: {
    marginBottom: '20px',
  },
  label: {
    display: 'block',
    color: 'var(--text-primary)', // 👈 Variable
    fontSize: '0.9rem',
    fontWeight: '600',
    marginBottom: '8px',
  },
  input: {
    fontSize: '0.95rem',
    padding: '12px 16px',
    backgroundColor: 'var(--bg-input)', // 👈 Variable
    border: '1px solid var(--border-light)', // 👈 Variable
    color: 'var(--text-primary)', // 👈 Variable
  },
  checkboxContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    marginBottom: '25px',
    marginTop: '10px',
  },
  submitBtn: {
    width: '100%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '10px',
    padding: '14px',
    fontSize: '1rem',
    // Background handled by .btn-primary class
  }
};

export default Register;