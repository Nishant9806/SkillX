import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../Context/AuthContext'; 
import Navbar from '../components/Navbar';

function Resources() {
  const { token } = useContext(AuthContext);
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Form State
  const [formData, setFormData] = useState({
    title: '',
    link: '',
    description: '',
    category: 'General'
  });

  useEffect(() => {
    fetch('http://localhost:3001/api/resources', {
      headers: { 'x-auth-token': token }
    })
      .then(res => res.json())
      .then(data => {
        setResources(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [token]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:3001/api/resources', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-auth-token': token
        },
        body: JSON.stringify(formData)
      });

      if (!response.ok) throw new Error('Failed to share');
      
      const newResource = await response.json();
      setResources([newResource, ...resources]);
      setFormData({ title: '', link: '', description: '', category: 'General' });

    } catch (err) {
      alert("Failed to share resource: " + err.message);
    }
  };

  return (
    <div style={{minHeight: '100vh'}}>
      <Navbar />

      <div style={styles.container}>
        
        {/* --- HEADER --- */}
        <div style={{textAlign: 'center', marginBottom: '50px'}}>
             <h1 style={styles.pageTitle}>
                Resource <span className="glow-text" style={{color: 'var(--primary-cyan)'}}>Library</span>
             </h1>
             <p style={styles.subTitle}>
                Share knowledge, tutorials, and tools with the community.
             </p>
        </div>
        
        <div style={styles.layoutGrid}>
            
            {/* --- LEFT COLUMN: SUBMISSION FORM --- */}
            <div style={{flex: 1}}>
                <div className="card-dark" style={styles.formCard}>
                    <h3 style={{color: 'var(--text-primary)', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px'}}>
                        <span style={{color: 'var(--primary-blue)'}}>+</span> Share New Resource
                    </h3>
                    
                    <form onSubmit={handleSubmit}>
                        <div style={styles.inputGroup}>
                            <label style={styles.label}>Title</label>
                            <input 
                                type="text" name="title" placeholder="e.g. Advanced React Patterns" 
                                value={formData.title} onChange={handleChange} required 
                                className="input-dark"
                                style={styles.input}
                            />
                        </div>

                        <div style={styles.inputGroup}>
                            <label style={styles.label}>Link URL</label>
                            <input 
                                type="url" name="link" placeholder="https://..." 
                                value={formData.link} onChange={handleChange} required 
                                className="input-dark"
                                style={styles.input}
                            />
                        </div>

                        <div style={styles.inputGroup}>
                            <label style={styles.label}>Description</label>
                            <textarea 
                                name="description" placeholder="What is this resource about?" 
                                value={formData.description} onChange={handleChange} 
                                className="input-dark"
                                style={{...styles.input, resize: 'vertical', minHeight: '80px', fontFamily: 'inherit'}}
                            />
                        </div>

                        <div style={styles.inputGroup}>
                            <label style={styles.label}>Category</label>
                            <select 
                                name="category" 
                                value={formData.category} 
                                onChange={handleChange} 
                                className="input-dark"
                                style={{...styles.input, cursor: 'pointer'}}
                            >
                                <option value="General">General</option>
                                <option value="Tech">Tech & Coding</option>
                                <option value="Design">Design & UX</option>
                                <option value="Business">Business & Marketing</option>
                            </select>
                        </div>

                        <button type="submit" className="btn-primary" style={{width: '100%'}}>
                            Share Resource
                        </button>
                    </form>
                </div>
            </div>

            {/* --- RIGHT COLUMN: RESOURCE LIST --- */}
            <div style={{flex: 1.5}}>
                {loading ? (
                    <p style={{color: 'var(--text-primary)', textAlign: 'center'}}>Loading Library...</p>
                ) : (
                    <div style={styles.listContainer}>
                        {resources.map(res => (
                            <div key={res._id} className="card-dark" style={styles.resourceItem}>
                                <div style={styles.resHeader}>
                                    <span style={styles.categoryBadge}>{res.category}</span>
                                    <span style={styles.date}>{new Date(res.createdAt).toLocaleDateString()}</span>
                                </div>
                                
                                <h3 style={styles.resTitle}>
                                    <a href={res.link} target="_blank" rel="noopener noreferrer" style={styles.link}>
                                        {res.title} 
                                        <span style={{fontSize: '0.8em', marginLeft: '5px'}}>↗</span>
                                    </a>
                                </h3>
                                
                                <p style={styles.resDesc}>{res.description}</p>
                                
                                <div style={styles.resFooter}>
                                    <div style={styles.userInfo}>
                                        <div style={styles.avatarSmall}>
                                            {res.postedBy ? res.postedBy.username.charAt(0).toUpperCase() : '?'}
                                        </div>
                                        <span style={{fontSize: '0.9rem', color: 'var(--text-muted)'}}>
                                            {res.postedBy ? res.postedBy.username : 'Unknown'}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))}
                        {resources.length === 0 && (
                            <div style={{textAlign: 'center', padding: '40px', color: 'var(--text-muted)'}}>
                                <p>No resources yet. Be the first to share!</p>
                            </div>
                        )}
                    </div>
                )}
            </div>

        </div>
      </div>
    </div>
  );
}

// --- STYLES WITH VARIABLES ---
const styles = {
  container: {
    maxWidth: '1100px',
    margin: '0 auto',
    padding: '60px 20px',
  },
  pageTitle: {
    fontSize: '3rem',
    fontWeight: '800',
    color: 'var(--text-primary)', // 👈 Variable
    marginBottom: '10px',
  },
  subTitle: {
    color: 'var(--text-secondary)', // 👈 Variable
    fontSize: '1.1rem',
  },
  layoutGrid: {
    display: 'flex',
    gap: '40px',
    flexWrap: 'wrap', // Responsive wrapping
    alignItems: 'flex-start',
  },
  
  // Form Styles
  formCard: {
    position: 'sticky',
    top: '100px', // Stays visible while scrolling list
    // .card-dark handles bg and border
  },
  inputGroup: {
    marginBottom: '15px',
  },
  label: {
    display: 'block',
    color: 'var(--text-secondary)', // 👈 Variable
    fontSize: '0.85rem',
    fontWeight: '600',
    marginBottom: '8px',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  },
  input: {
    backgroundColor: 'var(--bg-input)', // 👈 Variable
    border: '1px solid var(--border-light)', // 👈 Variable
    color: 'var(--text-primary)', // 👈 Variable
  },

  // List Styles
  listContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  resourceItem: {
    padding: '25px',
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    position: 'relative',
  },
  resHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '5px',
  },
  categoryBadge: {
    background: 'rgba(6, 182, 212, 0.1)', 
    color: 'var(--primary-cyan)', // 👈 Variable
    border: '1px solid rgba(6, 182, 212, 0.3)',
    padding: '4px 12px',
    borderRadius: '20px',
    fontSize: '0.75rem',
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  date: {
    color: 'var(--text-muted)', // 👈 Variable
    fontSize: '0.8rem',
  },
  resTitle: {
    margin: 0,
    fontSize: '1.3rem',
  },
  link: {
    color: 'var(--text-primary)', // 👈 Variable
    textDecoration: 'none',
    transition: 'color 0.2s',
  },
  resDesc: {
    color: 'var(--text-secondary)', // 👈 Variable
    fontSize: '0.95rem',
    lineHeight: '1.5',
  },
  resFooter: {
    marginTop: '10px',
    paddingTop: '15px',
    borderTop: '1px solid var(--border-subtle)', // 👈 Variable
  },
  userInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  avatarSmall: {
    width: '24px',
    height: '24px',
    borderRadius: '50%',
    background: 'var(--gradient-main)', // 👈 Variable
    color: 'white',
    fontSize: '0.8rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 'bold',
  }
};

export default Resources;