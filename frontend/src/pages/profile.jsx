import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../Context/AuthContext'; 
import Navbar from '../components/Navbar';
import { Link } from 'react-router-dom';

function Profile() {
  const { token, logout } = useContext(AuthContext);
  const [userData, setUserData] = useState(null);
  const [peerCount, setPeerCount] = useState(0); 
  const [loading, setLoading] = useState(true);
  
  // Edit Mode State
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({ 
      skillsToTeach: '', 
      projects: [] 
  });

  // SEPARATE EDIT STATES
  const [editSkills, setEditSkills] = useState(false);
  const [editProjects, setEditProjects] = useState(false);

  useEffect(() => {
    if (!token) return;

    // 1. Fetch MY Profile Data
    fetch('http://localhost:3001/api/auth/me', {
      headers: { 'x-auth-token': token }
    })
      .then(res => res.json())
      .then(data => {
        setUserData(data);
        setFormData({
            skillsToTeach: data.skillsToTeach.join(', '),
            projects: data.projects || [] 
        });
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });

    // 2. Fetch ALL Users count
    fetch('http://localhost:3001/api/auth/users', {
        headers: { 'x-auth-token': token }
      })
      .then(res => res.json())
      .then(data => {
          if (Array.isArray(data)) setPeerCount(data.length); 
      })
      .catch(err => console.error(err));

  }, [token]);

  // --- HANDLERS ---

  const handleSkillChange = (e) => {
    setFormData({ ...formData, skillsToTeach: e.target.value });
  };

  const handleProjectChange = (index, field, value) => {
    const updatedProjects = [...formData.projects];
    updatedProjects[index][field] = value;
    setFormData({ ...formData, projects: updatedProjects });
  };

  const addProject = () => {
    setFormData({
        ...formData,
        projects: [...formData.projects, { title: '', description: '' }]
    });
  };

  const removeProject = (index) => {
    const updatedProjects = formData.projects.filter((_, i) => i !== index);
    setFormData({ ...formData, projects: updatedProjects });
  };

  // --- SAVE FUNCTIONS ---

  const saveSkills = async () => {
    try {
        const updates = {
            skillsToTeach: formData.skillsToTeach.split(',').map(s => s.trim()).filter(s => s)
        };
        await sendUpdate(updates);
        setEditSkills(false);
    } catch (err) { console.error(err); }
  };

  const saveProjects = async () => {
    try {
        const updates = {
            projects: formData.projects.filter(p => p.title.trim() !== "") 
        };
        await sendUpdate(updates);
        setEditProjects(false);
    } catch (err) { console.error(err); }
  };

  // Helper to call API
  const sendUpdate = async (updates) => {
    const response = await fetch('http://localhost:3001/api/auth/profile', {
        method: 'PUT',
        headers: { 'x-auth-token': token, 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
    });
    const updatedUser = await response.json();
    setUserData(updatedUser); 
  };

  if (loading) return <div style={{color:'var(--text-primary)', textAlign:'center', marginTop:'50px'}}>Loading...</div>;

  return (
    <div style={{minHeight: '100vh'}}>
      <Navbar />

      <div style={styles.container}>
        
        {/* HEADER */}
        <div style={styles.headerRow}>
            <div>
                <h1 style={styles.welcomeText}>
                    Welcome back, <span style={styles.gradientText}>{userData?.username}</span>!
                </h1>
                <p style={styles.subText}>Ready to connect, barter skills, and build amazing projects?</p>
            </div>
            <div style={{display: 'flex', gap: '15px', alignItems: 'center'}}>
                <span style={styles.activeBadge}>✨ Active Member</span>
                <button onClick={logout} style={styles.logoutBtn}>Logout</button>
            </div>
        </div>

        {/* STATS ROW */}
        <div style={styles.statsGrid}>
            <div className="card-dark" style={styles.statCard}>
                <div style={{...styles.iconCircle, background: 'rgba(59, 130, 246, 0.2)', color: '#3b82f6'}}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
                </div>
                <h2 style={styles.statNumber}>{peerCount}</h2>
                <p style={styles.statLabel}>Potential Connections</p>
            </div>
            
            <div className="card-dark" style={styles.statCard}>
                <div style={{...styles.iconCircle, background: 'rgba(6, 182, 212, 0.2)', color: 'var(--primary-cyan)'}}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"></path><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"></path><path d="M4 22h16"></path><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"></path><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"></path><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"></path></svg>
                </div>
                <h2 style={styles.statNumber}>{userData?.projects ? userData.projects.length : 0}</h2>
                <p style={styles.statLabel}>Projects Listed</p>
            </div>

            <div className="card-dark" style={styles.statCard}>
                <div style={{...styles.iconCircle, background: 'rgba(37, 99, 235, 0.2)', color: 'var(--primary-blue)'}}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="6"></circle><circle cx="12" cy="12" r="2"></circle></svg>
                </div>
                <h2 style={styles.statNumber}>{userData?.skillsToTeach.length}</h2>
                <p style={styles.statLabel}>Skills Offered</p>
            </div>
        </div>

        {/* MAIN GRID */}
        <div style={styles.mainGrid}>
            
            {/* COLUMN 1: MY SKILLS */}
            <div className="card-dark" style={styles.contentCard}>
                <div style={styles.cardHeader}>
                    <h3 style={styles.cardTitle}>
                       <span style={{color:'var(--primary-cyan)', marginRight:'8px'}}>&lt;/&gt;</span> My Skills
                    </h3>
                    <button onClick={() => setEditSkills(!editSkills)} style={styles.iconBtn}>
                        {editSkills ? 'Close' : 'Edit'}
                    </button>
                </div>
                
                {editSkills ? (
                    <div style={{display: 'flex', flexDirection: 'column', gap: '10px'}}>
                        <label style={styles.label}>Skills I Offer (comma separated):</label>
                        <input className="input-dark" value={formData.skillsToTeach} onChange={handleSkillChange} style={{backgroundColor: 'var(--bg-input)', border: '1px solid var(--border-light)', color: 'var(--text-primary)'}} />
                        <button onClick={saveSkills} className="btn-primary" style={{marginTop: '10px'}}>Save Skills</button>
                    </div>
                ) : (
                    <div style={{display: 'flex', flexDirection: 'column', gap: '20px'}}>
                          <div style={styles.tagContainer}>
                            {userData?.skillsToTeach.length > 0 ? userData.skillsToTeach.map((s,i) => (
                                <span key={i} style={styles.skillPillBlue}>{s}</span>
                            )) : <span style={{color:'var(--text-muted)', fontSize:'0.9rem'}}>No skills added yet.</span>}
                        </div>
                        {userData?.skillsToTeach.length === 0 && (
                             <button onClick={() => setEditSkills(true)} style={styles.ghostBtn}>+ Add Skills</button>
                         )}
                    </div>
                )}
            </div>

            {/* COLUMN 2: FIND PEERS */}
            <div className="card-dark" style={styles.contentCard}>
                <div style={styles.cardHeader}>
                    <h3 style={styles.cardTitle}>
                       <span style={{color:'var(--primary-blue)', marginRight:'8px'}}>Q</span> Find Peers
                    </h3>
                </div>
                <div style={styles.peerStats}>
                    <div style={styles.peerRow}>
                        <span style={{color:'var(--primary-cyan)'}}>👥</span> <span>{peerCount} registered members</span>
                    </div>
                    <div style={styles.peerRow}>
                        <span style={{color:'var(--primary-blue)'}}>🟢</span> <span>Online Now</span>
                    </div>
                </div>
                 <Link to="/dashboard" style={{textDecoration:'none', marginTop: 'auto'}}>
                    <button className="btn-primary" style={{width:'100%'}}>
                        🔍 Discover Peers
                    </button>
                </Link>
            </div>

            {/* COLUMN 3: PROJECTS */}
            <div className="card-dark" style={styles.contentCard}>
                 <div style={styles.cardHeader}>
                    <h3 style={styles.cardTitle}>
                       <span style={{color:'var(--primary-blue)', marginRight:'8px'}}>💼</span> Projects
                    </h3>
                    <button onClick={() => setEditProjects(!editProjects)} style={styles.iconBtn}>
                        {editProjects ? 'Close' : 'Edit'}
                    </button>
                </div>

                {editProjects ? (
                    <div style={{display: 'flex', flexDirection: 'column', gap: '15px'}}>
                        <label style={styles.label}>Add/Edit Projects:</label>
                        {formData.projects.map((proj, index) => (
                            <div key={index} style={styles.projectEditItem}>
                                <input 
                                    className="input-dark" 
                                    placeholder="Project Title" 
                                    value={proj.title} 
                                    onChange={(e) => handleProjectChange(index, 'title', e.target.value)}
                                    style={{marginBottom: '5px', backgroundColor: 'var(--bg-input)', border: '1px solid var(--border-light)', color: 'var(--text-primary)'}}
                                />
                                <input 
                                    className="input-dark" 
                                    placeholder="Role / Description" 
                                    value={proj.description} 
                                    onChange={(e) => handleProjectChange(index, 'description', e.target.value)}
                                    style={{backgroundColor: 'var(--bg-input)', border: '1px solid var(--border-light)', color: 'var(--text-primary)'}}
                                />
                                <button onClick={() => removeProject(index)} style={{color: '#ef4444', background: 'none', border: 'none', marginTop:'5px', cursor:'pointer', fontSize:'0.8rem'}}>Remove</button>
                            </div>
                        ))}
                        <button onClick={addProject} style={styles.ghostBtn}>+ Add Another Project</button>
                        <button onClick={saveProjects} className="btn-primary" style={{marginTop: '10px'}}>Save Projects</button>
                    </div>
                ) : (
                    <div style={{display: 'flex', flexDirection: 'column', gap: '10px', height: '100%'}}>
                        <div style={styles.projectList}>
                            {userData?.projects && userData.projects.length > 0 ? userData.projects.map((proj, i) => (
                                <div key={i} style={styles.projectItem}>
                                    <h4 style={{color:'var(--text-primary)', margin:0}}>{proj.title}</h4>
                                    <p style={{color:'var(--text-secondary)', fontSize:'0.8rem', margin:0}}>{proj.description}</p>
                                </div>
                            )) : <p style={{color:'var(--text-muted)', fontSize:'0.9rem'}}>No projects listed.</p>}
                        </div>
                        {(!userData?.projects || userData.projects.length === 0) && (
                             <button onClick={() => setEditProjects(true)} style={{...styles.ghostBtn, marginTop: 'auto'}}>+ Add Project</button>
                         )}
                    </div>
                )}
            </div>
        </div>

        {/* BANNER */}
        <div style={styles.banner}>
            <h2 style={{color:'var(--text-primary)', marginBottom:'10px'}}>Getting Started</h2>
            <p style={{color:'var(--text-primary)', maxWidth:'600px', margin:'0 auto 20px auto'}}>
                Welcome to SkillX! You're now part of a global community. Start by listing your skills and projects!
            </p>
        </div>

      </div>
    </div>
  );
}

// --- STYLES WITH VARIABLES ---
const styles = {
  container: { maxWidth: '1200px', margin: '0 auto', padding: '40px 20px 80px 20px' },
  headerRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '40px', flexWrap: 'wrap', gap: '20px' },
  welcomeText: { fontSize: '2.5rem', fontWeight: '800', color: 'var(--text-primary)', margin: 0 },
  gradientText: { background: 'var(--gradient-main)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' },
  subText: { color: 'var(--text-secondary)', fontSize: '1.1rem', marginTop: '5px' },
  activeBadge: { border: '1px solid var(--primary-cyan)', color: 'var(--primary-cyan)', padding: '6px 12px', borderRadius: '20px', fontSize: '0.85rem', fontWeight: '600', background: 'rgba(6, 182, 212, 0.1)' },
  logoutBtn: { background: 'transparent', border: '1px solid var(--border-light)', color: 'var(--text-primary)', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer' },
  
  statsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '40px' },
  statCard: { textAlign: 'center', padding: '30px', display: 'flex', flexDirection: 'column', alignItems: 'center' },
  iconCircle: { width: '50px', height: '50px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '15px' },
  statNumber: { fontSize: '2rem', color: 'var(--text-primary)', margin: 0, fontWeight: '700' },
  statLabel: { color: 'var(--text-secondary)', marginTop: '5px', fontSize: '0.9rem' },

  mainGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '30px', marginBottom: '80px' },
  contentCard: { display: 'flex', flexDirection: 'column', height: '100%' },
  cardHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' },
  cardTitle: { color: 'var(--text-primary)', margin: 0, fontSize: '1.2rem', display: 'flex', alignItems: 'center' },
  iconBtn: { background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '0.9rem' },
  label: { color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '5px', marginTop: '10px' },
  
  tagContainer: { display: 'flex', flexWrap: 'wrap', gap: '8px' },
  skillPillBlue: { background: 'rgba(37, 99, 235, 0.1)', color: '#60a5fa', padding: '4px 10px', borderRadius: '6px', fontSize: '0.85rem', border: '1px solid rgba(37, 99, 235, 0.2)' },
  
  ghostBtn: { width: '100%', padding: '10px', background: 'rgba(255,255,255,0.03)', border: '1px dashed var(--border-light)', color: 'var(--text-secondary)', borderRadius: '8px', cursor: 'pointer', marginTop: '20px' },
  
  peerStats: { display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '20px' },
  peerRow: { display: 'flex', gap: '10px', color: 'var(--text-secondary)', fontSize: '0.95rem', alignItems: 'center' },
  
  projectList: { display: 'flex', flexDirection: 'column', gap: '10px' },
  projectItem: { background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-light)', padding: '15px', borderRadius: '8px' },
  projectEditItem: { background: 'rgba(255,255,255,0.05)', padding: '10px', borderRadius: '8px', border: '1px solid var(--border-light)' },

  banner: { background: 'linear-gradient(180deg, var(--bg-card) 0%, rgba(37, 99, 235, 0.1) 100%)', border: '1px solid var(--border-light)', borderRadius: '16px', padding: '40px', textAlign: 'center', backdropFilter: 'blur(10px)' }
};

export default Profile;