import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../Context/AuthContext';
import Navbar from '../components/Navbar';
import { Link } from 'react-router-dom';

function Groups() {
  const { token } = useContext(AuthContext);
  const [myGroups, setMyGroups] = useState([]);
  const [allUsers, setAllUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Form State
  const [groupName, setGroupName] = useState('');
  const [description, setDescription] = useState('');
  const [selectedMembers, setSelectedMembers] = useState([]);

  useEffect(() => {
    if (!token) return;
    
    // 1. Fetch My Groups
    fetch('http://localhost:3001/api/groups', { headers: { 'x-auth-token': token } })
      .then(res => res.json())
      .then(data => setMyGroups(Array.isArray(data) ? data : []))
      .catch(err => console.error(err));

    // 2. Fetch All Users (to select from)
    fetch('http://localhost:3001/api/auth/users', { headers: { 'x-auth-token': token } })
      .then(res => res.json())
      .then(data => {
          setAllUsers(Array.isArray(data) ? data : []);
          setLoading(false);
      })
      .catch(err => console.error(err));
  }, [token]);

  const handleCheckboxChange = (userId) => {
    if (selectedMembers.includes(userId)) {
        setSelectedMembers(selectedMembers.filter(id => id !== userId));
    } else {
        setSelectedMembers([...selectedMembers, userId]);
    }
  };

  const createGroup = async (e) => {
    e.preventDefault();
    if (!groupName) return alert("Group name required");

    try {
        const response = await fetch('http://localhost:3001/api/groups', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'x-auth-token': token },
            body: JSON.stringify({ name: groupName, description, members: selectedMembers })
        });
        
        const newGroup = await response.json();
        setMyGroups([newGroup, ...myGroups]);
        
        // Reset Form
        setGroupName('');
        setDescription('');
        setSelectedMembers([]);
        alert("Group created successfully!");

    } catch (err) {
        console.error(err);
        alert("Failed to create group");
    }
  };

  return (
    <div style={{minHeight: '100vh'}}>
      <Navbar />
      <div style={styles.container}>
        
        <div style={{textAlign: 'center', marginBottom: '40px'}}>
             <h1 style={styles.pageTitle}>Project <span className="glow-text" style={{color: 'var(--primary-cyan)'}}>Teams</span></h1>
             <p style={styles.subTitle}>Collaborate with your squad in real-time.</p>
        </div>

        <div style={styles.layoutGrid}>
            
            {/* LEFT: CREATE GROUP */}
            <div style={{flex: 1}}>
                <div className="card-dark" style={styles.formCard}>
                    <h3 style={{color: 'var(--text-primary)', marginBottom: '20px'}}>🚀 Start a New Team</h3>
                    
                    <form onSubmit={createGroup}>
                        <input 
                            type="text" placeholder="Team Name" className="input-dark" 
                            value={groupName} onChange={e => setGroupName(e.target.value)} required
                        />
                        <textarea 
                            placeholder="Description (Optional)" className="input-dark"
                            value={description} onChange={e => setDescription(e.target.value)}
                        />
                        
                        <div style={styles.memberList}>
                            <p style={{color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '10px'}}>Select Members:</p>
                            <div style={styles.scrollBox}>
                                {allUsers.map(user => (
                                    <label key={user._id} style={styles.userRow}>
                                        <input 
                                            type="checkbox" 
                                            checked={selectedMembers.includes(user._id)}
                                            onChange={() => handleCheckboxChange(user._id)}
                                            style={{accentColor: 'var(--primary-cyan)'}}
                                        />
                                        <span style={{color: 'var(--text-primary)'}}>{user.username}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        <button type="submit" className="btn-primary" style={{width: '100%', marginTop: '20px'}}>Create Group</button>
                    </form>
                </div>
            </div>

            {/* RIGHT: MY GROUPS LIST */}
            <div style={{flex: 1.5}}>
                <h3 style={{color: 'var(--text-primary)', marginBottom: '20px'}}>Your Teams</h3>
                
                {loading ? <p>Loading...</p> : (
                    <div style={styles.groupGrid}>
                        {myGroups.map(group => (
                            <Link to={`/groups/${group._id}`} key={group._id} style={{textDecoration: 'none'}}>
                                <div className="card-dark" style={styles.groupCard}>
                                    <div style={styles.groupIcon}>{group.name.charAt(0).toUpperCase()}</div>
                                    <div>
                                        <h4 style={{margin: 0, color: 'var(--text-primary)'}}>{group.name}</h4>
                                        <p style={{margin: 0, color: 'var(--text-secondary)', fontSize: '0.8rem'}}>{group.members.length} Members</p>
                                    </div>
                                    <button style={styles.joinBtn}>Open Chat →</button>
                                </div>
                            </Link>
                        ))}
                         {myGroups.length === 0 && <p style={{color: 'var(--text-muted)'}}>You aren't in any groups yet.</p>}
                    </div>
                )}
            </div>

        </div>
      </div>
    </div>
  );
}

const styles = {
  container: { maxWidth: '1100px', margin: '0 auto', padding: '40px 20px' },
  pageTitle: { fontSize: '3rem', fontWeight: '800', color: 'var(--text-primary)', marginBottom: '10px' },
  subTitle: { color: 'var(--text-secondary)', fontSize: '1.1rem' },
  layoutGrid: { display: 'flex', gap: '40px', flexWrap: 'wrap', alignItems: 'flex-start' },
  formCard: { position: 'sticky', top: '100px' },
  
  memberList: { marginTop: '15px' },
  scrollBox: { maxHeight: '200px', overflowY: 'auto', border: '1px solid var(--border-light)', padding: '10px', borderRadius: '8px', background: 'var(--bg-input)' },
  userRow: { display: 'flex', alignItems: 'center', gap: '10px', padding: '8px', borderBottom: '1px solid var(--border-subtle)', cursor: 'pointer' },

  groupGrid: { display: 'flex', flexDirection: 'column', gap: '15px' },
  groupCard: { display: 'flex', alignItems: 'center', gap: '15px', padding: '20px', transition: 'transform 0.2s', cursor: 'pointer' },
  groupIcon: { width: '50px', height: '50px', borderRadius: '12px', background: 'var(--gradient-main)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', fontWeight: 'bold' },
  joinBtn: { marginLeft: 'auto', background: 'transparent', border: '1px solid var(--border-light)', color: 'var(--text-secondary)', padding: '5px 10px', borderRadius: '6px', cursor: 'pointer' }
};

export default Groups;