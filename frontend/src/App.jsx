import { useContext, useEffect } from 'react';
import { AuthContext } from './Context/AuthContext'; 
import { Link } from 'react-router-dom'; 
import Navbar from './components/Navbar';
import io from 'socket.io-client';

const socket = io('http://localhost:3001'); 

function App() {
  const { isAuthenticated } = useContext(AuthContext);
  
  useEffect(() => {
    socket.on("welcome_message", (data) => {
      console.log("Socket connected:", data.message);
    });
    return () => socket.off("welcome_message");
  }, []);

  return (
    <div className="landing-page">
      <Navbar /> 
      
      {/* --- HERO SECTION --- */}
      <section style={styles.heroSection}>
        <div style={styles.heroContent}>
          
          {/* BADGE */}
          <div style={{marginBottom: '25px'}}>
             <span style={styles.badge}>
                ⚡ Peer-to-Peer Skill Exchange Platform
             </span>
          </div>
          
          {/* HEADLINE */}
          <h1 style={styles.mainHeading}>
            Exchange Skills, <br />
            <span className="glow-text" style={{color: 'var(--primary-cyan)'}}>Build the Future</span>
          </h1>
          
          {/* SUBTEXT */}
          <p style={styles.subHeading}>
            Connect with students and professionals worldwide. Share expertise, 
            collaborate on cutting-edge projects, and accelerate your growth in the digital era.
          </p>

          {/* BUTTONS */}
          <div style={styles.buttonGroup}>
            {isAuthenticated ? (
              <Link to="/dashboard">
                <button className="btn-primary" style={styles.heroBtn}>Go to Dashboard 🚀</button>
              </Link>
            ) : (
              <>
                <Link to="/register">
                  <button className="btn-primary" style={styles.heroBtn}>
                    ⚡ Start Learning / Sharing
                  </button>
                </Link>
                <Link to="/login">
                  <button style={styles.secondaryBtn}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{marginRight: '8px'}}>
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                        <circle cx="12" cy="7" r="4"/>
                    </svg>
                    Sign In
                  </button>
                </Link>
              </>
            )}
          </div>
        </div>
      </section>

      {/* --- FEATURES SECTION --- */}
      <section style={styles.featureSection}>
        <h2 className="glow-text" style={{textAlign: 'center', fontSize: '2.5rem', marginBottom: '1rem', color: 'var(--text-primary)'}}>
          Power Up Your Skills
        </h2>
        <p style={{textAlign: 'center', color: 'var(--text-secondary)', marginBottom: '4rem'}}>
            Join the next generation of collaborative learning and project building
        </p>
        
        <div style={styles.grid}>
          
          {/* Feature 1 */}
          <div className="card-dark" style={styles.featureCard}>
            {/* Blue Gradient Box */}
            <div style={{...styles.iconBox, background: 'var(--gradient-main)', boxShadow: 'var(--shadow-blue)'}}>
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                <circle cx="9" cy="7" r="4"></circle>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
              </svg>
            </div>
            <h3 style={{color: 'var(--primary-blue)', marginBottom: '15px', fontSize: '1.5rem'}}>Find Peers</h3>
            <p style={{color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.6'}}>
              Connect with like-minded creators and innovators who complement your skill set.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="card-dark" style={styles.featureCard}>
             <div style={{...styles.iconBox, background: 'linear-gradient(135deg, var(--primary-cyan) 0%, #22d3ee 100%)', boxShadow: '0 0 25px rgba(6, 182, 212, 0.5)'}}>
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                 <path d="M20.39 6.26a2.83 2.83 0 0 0-4-4l-6.77 6.77-2.12-2.12a2.83 2.83 0 0 0-4 4l6.77 6.77 10.12-11.42Z" />
                 <path d="M3 14l2.83 2.83" />
                 <path d="M21 10l-2.83 2.83" />
                 <path d="M13.83 9.17l-2.83 2.83" />
              </svg>
            </div>
            <h3 style={{color: 'var(--primary-cyan)', marginBottom: '15px', fontSize: '1.5rem'}}>Exchange Skills</h3>
            <p style={{color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.6'}}>
              Trade your expertise for new knowledge. Learn cutting-edge technologies while teaching what you know best.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="card-dark" style={styles.featureCard}>
            <div style={{...styles.iconBox, background: 'linear-gradient(135deg, #4f46e5 0%, #6366f1 100%)', boxShadow: '0 0 25px rgba(99, 102, 241, 0.5)'}}>
               <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="10" y="3" width="4" height="4"></rect>
                  <rect x="3" y="17" width="4" height="4"></rect>
                  <rect x="17" y="17" width="4" height="4"></rect>
                  <line x1="12" y1="7" x2="12" y2="17"></line>
                  <line x1="12" y1="12" x2="5" y2="12"></line>
                  <line x1="5" y1="12" x2="5" y2="17"></line>
                  <line x1="12" y1="12" x2="19" y2="12"></line>
                  <line x1="19" y1="12" x2="19" y2="17"></line>
               </svg>
            </div>
            <h3 style={{color: '#6366f1', marginBottom: '15px', fontSize: '1.5rem'}}>Build Projects</h3>
            <p style={{color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.6'}}>
              Form dream teams and bring revolutionary ideas to life. From AI apps to creative ventures.
            </p>
          </div>
        </div>
      </section>
      
       {/* --- CTA SECTION --- */}
      <section style={styles.ctaSection}>
          <h2 className="glow-text" style={{fontSize: '2.5rem', marginBottom: '1rem', color: 'var(--text-primary)'}}>
              Ready to Shape the Future?
          </h2>
          <p style={{color: 'var(--text-primary)', marginBottom: '2rem', maxWidth: '600px', margin: '0 auto 2rem auto'}}>
              Join a global community of innovators, creators, and visionaries. Your next breakthrough collaboration awaits.
          </p>
          <div style={styles.buttonGroup}>
            <Link to="/register">
                <button className="btn-primary" style={styles.heroBtn}>⚡ Join the Community</button>
            </Link>
            
            <Link to="/about">
              <button style={styles.secondaryBtn}>ⓘ Learn More</button>
            </Link>
          </div>
      </section>
    </div>
  );
}

// --- STYLES WITH VARIABLES ---
const styles = {
  heroSection: {
    minHeight: '85vh', 
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    padding: '0 20px',
    // Kept the specific hero gradient as it's unique, but you could create a variable for it
    background: 'radial-gradient(circle at 50% 0%, rgba(37, 99, 235, 0.15) 0%, rgba(0,0,0,0) 50%)', 
  },
  heroContent: {
    maxWidth: '850px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center'
  },
  badge: {
    border: '1px solid rgba(6, 182, 212, 0.3)',
    background: 'rgba(6, 182, 212, 0.05)',
    color: 'var(--primary-cyan)', // 👈 Variable
    padding: '8px 20px',
    borderRadius: '30px',
    fontSize: '0.8rem',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    boxShadow: '0 0 15px rgba(6, 182, 212, 0.1)',
  },
  mainHeading: {
    fontSize: '4.5rem',
    lineHeight: '1.1',
    margin: '20px 0',
    fontWeight: '800',
    letterSpacing: '-2px',
    color: 'var(--text-primary)', // 👈 Variable
  },
  subHeading: {
    fontSize: '1.15rem',
    color: 'var(--text-secondary)', // 👈 Variable
    marginBottom: '40px',
    maxWidth: '650px',
    lineHeight: '1.6',
  },
  buttonGroup: {
    display: 'flex',
    gap: '20px',
    justifyContent: 'center',
  },
  heroBtn: {
    fontSize: '1rem',
    padding: '14px 32px',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    borderRadius: '8px',
    // Background is handled by .btn-primary class which uses var(--gradient-main)
  },
  secondaryBtn: {
    background: 'transparent',
    border: '1px solid var(--border-light)', // 👈 Variable
    color: 'var(--text-primary)', // 👈 Variable
    padding: '14px 32px',
    borderRadius: '8px',
    fontSize: '1rem',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontWeight: '500',
    transition: 'all 0.2s',
  },
  
  // Features Section
  featureSection: {
    padding: '100px 20px',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
    gap: '40px', 
    marginTop: '50px'
  },
  featureCard: {
    textAlign: 'center',
    padding: '50px 30px', 
    background: 'var(--bg-card)', // 👈 Variable
    border: '1px solid var(--border-light)', // 👈 Variable
    borderRadius: '20px', 
  },
  iconBox: {
    width: '80px',
    height: '80px',
    borderRadius: '20px', 
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto 30px auto', 
    transition: 'transform 0.3s ease',
  },
  ctaSection: {
      padding: '100px 20px',
      textAlign: 'center',
      background: 'linear-gradient(180deg, var(--bg-dark) 0%, #0f172a 100%)', // 👈 Variable
      borderTop: '1px solid var(--border-light)' // 👈 Variable
  }
};

export default App;