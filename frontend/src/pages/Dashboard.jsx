import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../Context/AuthContext'; 
import Navbar from '../components/Navbar';
import { Link } from 'react-router-dom';

function Dashboard() {
  const { token } = useContext(AuthContext);
  const [users, setUsers] = useState([]); 
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    if (!token) {
        setLoading(false);
        return;
    }

    const searchUrl = searchTerm 
      ? `http://localhost:3001/api/auth/users?search=${searchTerm}`
      : 'http://localhost:3001/api/auth/users';
      
    fetch(searchUrl, {
      headers: { 'x-auth-token': token }
    })
      .then(async res => {
        if (!res.ok) throw new Error("Failed to fetch users");
        return res.json();
      })
      .then(data => {
        setUsers(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setError("Could not load community data.");
        setLoading(false);
      });
  }, [token, searchTerm]);

  return (
    <div style={{minHeight: '100vh'}}>
      <Navbar />
      
      <div style={styles.container}>
        
        {/* 1. HEADER SECTION */}
        <div style={{textAlign: 'center', marginBottom: '60px'}}>
             <h1 style={styles.pageTitle}>
                Explore <span className="glow-text" style={{color: 'var(--primary-cyan)'}}>Skills</span>
             </h1>
             <p style={styles.subTitle}>
                Discover talents, find learning opportunities, and connect with the community
             </p>
        </div>

        {/* 2. SEARCH & FILTER BAR */}
        <div style={styles.searchSection}>
             {/* Search Input */}
             <div style={styles.searchWrapper}>
                 <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={styles.searchIcon}>
                    <circle cx="11" cy="11" r="8"></circle>
                    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                 </svg>
                 <input 
                    type="text" 
                    placeholder="Search skills, technologies, or topics..." 
                    style={styles.searchInput}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                 />
             </div>
             
             {/* Filter Dropdown */}
             <div style={styles.filterWrapper}>
                 <select style={styles.dropdown}>
                    <option>All Skills</option>
                    <option>Teaching</option>
                    <option>Learning</option>
                 </select>
             </div>
        </div>

        {/* 3. CONTENT AREA */}
        {loading ? (
             <h2 style={{color: 'var(--text-primary)', textAlign: 'center', marginTop: '50px'}}>Loading...</h2>
        ) : users.length === 0 ? (
             
             /* EMPTY STATE */
             <div style={styles.emptyState}>
                  <div style={styles.emptyIconBox}>
                    {/* Large BLUE Lightning Bolt */}
                    <svg width="60" height="60" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" stroke="var(--primary-cyan)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <h3 style={{color: 'var(--text-primary)', fontSize: '1.5rem', marginBottom: '10px'}}>No skills available yet</h3>
                  <p style={{color: 'var(--text-secondary)', fontSize: '1rem'}}>Be the first to share your skills with the community!</p>
             </div>

        ) : (
             
             /* USER GRID */
             <div style={styles.grid}>
                  {users.map(user => (
                      <div key={user._id} className="card-dark" style={styles.userCard}>
                          {/* Avatar Circle */}
                          <div style={styles.avatar}>
                              {user.username.charAt(0).toUpperCase()}
                          </div>
                          
                          <h3 style={{color: 'var(--text-primary)', marginBottom: '5px'}}>{user.username}</h3>
                          <p style={{color: 'var(--text-primary)', fontSize: '0.9rem', marginBottom: '20px'}}>{user.email}</p>

                          <div style={{textAlign: 'left', width: '100%', marginBottom: '15px'}}>
                              <small style={{color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px'}}>Offers:</small>
                              <div style={styles.tagContainer}>
                                  {user.skillsToTeach.map((skill, i) => (
                                      <span key={i} style={styles.skillTagBlue}>{skill}</span>
                                  ))}
                              </div>
                          </div>

                          <Link to={`/chat/${user._id}`} style={{width: '100%', textDecoration: 'none', marginTop: 'auto'}}>
                            <button className="btn-primary" style={{width: '100%'}}>
                                Message
                            </button>
                          </Link>
                      </div>
                  ))}
             </div>
        )}
      </div>
    </div>
  );
}

// --- STYLES WITH VARIABLES ---
const styles = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '60px 20px',
  },
  pageTitle: {
    fontSize: '3.5rem',
    fontWeight: '800',
    color: 'var(--text-primary)', // 👈 Variable
    marginBottom: '15px',
    letterSpacing: '-1px',
  },
  subTitle: {
    color: 'var(--text-secondary)', // 👈 Variable
    fontSize: '1.2rem',
    maxWidth: '600px',
    margin: '0 auto',
  },
  
  searchSection: {
    display: 'flex',
    gap: '20px',
    marginBottom: '60px',
    maxWidth: '800px',
    margin: '0 auto 60px auto',
  },
  searchWrapper: {
    flex: 2,
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
  },
  searchIcon: {
    position: 'absolute',
    left: '15px',
    zIndex: 1,
  },
  searchInput: {
    width: '100%',
    padding: '14px 14px 14px 45px',
    borderRadius: '8px',
    border: '1px solid var(--border-light)', // 👈 Variable
    backgroundColor: 'var(--bg-input)',      // 👈 Variable
    color: 'var(--text-primary)',            // 👈 Variable
    fontSize: '1rem',
    outline: 'none',
  },
  filterWrapper: {
    flex: 1,
  },
  dropdown: {
    width: '100%',
    padding: '14px',
    borderRadius: '8px',
    border: '1px solid var(--border-light)', // 👈 Variable
    backgroundColor: 'var(--bg-input)',      // 👈 Variable
    color: 'var(--text-primary)',            // 👈 Variable
    fontSize: '1rem',
    outline: 'none',
    cursor: 'pointer',
  },

  emptyState: {
    textAlign: 'center',
    padding: '60px 20px',
  },
  emptyIconBox: {
    marginBottom: '20px',
    display: 'inline-block',
    padding: '20px',
    borderRadius: '50%',
    background: 'rgba(6, 182, 212, 0.05)', 
  },

  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: '25px',
  },
  userCard: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
    height: '100%', 
    background: 'var(--bg-card)', // 👈 Variable (ensure .card-dark in CSS handles transparency if needed, or use bg-card)
    border: '1px solid var(--border-subtle)', // 👈 Variable
  },
  avatar: {
    width: '60px',
    height: '60px',
    borderRadius: '50%',
    background: 'var(--gradient-main)', // 👈 Variable
    color: 'white',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '1.5rem',
    fontWeight: 'bold',
    marginBottom: '15px',
    boxShadow: 'var(--shadow-blue)', // 👈 Variable
  },
  tagContainer: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px',
    marginTop: '5px',
  },
  skillTagBlue: {
    background: 'rgba(37, 99, 235, 0.1)', 
    color: '#60a5fa', 
    padding: '4px 10px',
    borderRadius: '6px',
    fontSize: '0.85rem',
    fontWeight: '500',
    border: '1px solid rgba(37, 99, 235, 0.2)',
  }
};

export default Dashboard;