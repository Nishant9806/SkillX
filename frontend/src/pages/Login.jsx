import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom'; 
import Navbar from '../components/Navbar';
import { AuthContext } from '../Context/AuthContext'; 

function Login() {
  const [formData, setFormData] = useState({
    username: '', 
    password: ''
  });
  const [message, setMessage] = useState('');
  
  const { login } = useContext(AuthContext); 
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

    try {
      const payload = {
          emailOrUsername: formData.username, 
          password: formData.password
      };

      const response = await fetch('http://localhost:3001/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Something went wrong');
      }

      login(data.token); 

      setMessage('Login successful!');
      setTimeout(() => navigate('/profile'), 500);

    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <div style={{minHeight: '100vh', display: 'flex', flexDirection: 'column'}}>
      <Navbar />
      
      <div style={styles.container}>
        
        {/* --- HEADER --- */}
        <div style={styles.header}>
            <div style={styles.iconBox}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"></path>
                    <polyline points="10 17 15 12 10 7"></polyline>
                    <line x1="15" y1="12" x2="3" y2="12"></line>
                </svg>
            </div>
            <h1 style={styles.title}>Welcome Back</h1>
            <p style={styles.subtitle}>Sign in to your SkillX account</p>
        </div>

        {/* --- FORM CARD --- */}
        <div className="card-dark" style={styles.card}>
            <form onSubmit={handleSubmit}>
                
                {/* Username Input */}
                <div style={styles.inputGroup}>
                    <label style={styles.label}>Username</label>
                    <input 
                        type="text" 
                        name="username" 
                        placeholder="Enter your username"
                        className="input-dark"
                        value={formData.username}
                        onChange={handleChange}
                        required
                        style={styles.input}
                    />
                </div>

                {/* Password Input */}
                <div style={styles.inputGroup}>
                    <label style={styles.label}>Password</label>
                    <input 
                        type="password" 
                        name="password" 
                        placeholder="Enter your password"
                        className="input-dark"
                        value={formData.password}
                        onChange={handleChange}
                        required
                        style={styles.input}
                    />
                </div>

                {/* Remember Me / Forgot Password */}
                <div style={styles.optionsRow}>
                    <label style={{display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', color: 'var(--text-secondary)', fontSize: '0.9rem'}}>
                        <input type="checkbox" style={{accentColor: 'var(--primary-cyan)', width: '16px', height: '16px'}} />
                        Remember me
                    </label>
                    <span style={{color: 'var(--primary-cyan)', fontSize: '0.9rem', cursor: 'pointer', fontWeight: '500'}}>Forgot password?</span>
                </div>

                {/* Submit Button */}
                <button type="submit" className="btn-primary" style={styles.submitBtn}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{marginRight: '8px'}}>
                        <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/>
                        <polyline points="10 17 15 12 10 7"/>
                        <line x1="15" y1="12" x2="3" y2="12"/>
                    </svg>
                    Sign In
                </button>

                {/* Error/Success Message */}
                {message && <p style={{color: message.includes('successful') ? '#22c55e' : '#ef4444', textAlign: 'center', marginTop: '15px'}}>{message}</p>}
            </form>

            <div style={{textAlign: 'center', marginTop: '30px'}}>
                <p style={{color: 'var(--text-secondary)', fontSize: '0.95rem'}}>Don't have an account?</p>
                <Link to="/register" style={{color: 'var(--primary-cyan)', fontWeight: '600', textDecoration: 'none'}}>Create one here</Link>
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
    maxWidth: '450px',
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
  optionsRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '25px',
  },
  submitBtn: {
    width: '100%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '14px',
    fontSize: '1rem',
    // Background handled by .btn-primary class
  }
};

export default Login;