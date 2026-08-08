import React from 'react';
import Navbar from '../components/Navbar';

function About() {
  return (
    <div style={{minHeight: '100vh'}}>
      <Navbar />
      
      <div style={styles.container}>
        
        {/* --- HEADER SECTION --- */}
        <div style={{textAlign: 'center', marginBottom: '60px'}}>
             {/* Glowing Icon */}
             <div style={styles.headerIcon}>
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 6C13.66 6 15 7.34 15 9C15 10.66 13.66 12 12 12C10.34 12 9 10.66 9 9C9 7.34 10.34 6 12 6ZM12 20.2C9.5 20.2 7.29 18.92 6 16.98C6.03 14.99 10 13.9 12 13.9C13.99 13.9 17.97 14.99 18 16.98C16.71 18.92 14.5 20.2 12 20.2Z" fill="white"/>
                </svg>
             </div>
             <h1 style={styles.title}>About <span style={{color: 'var(--primary-cyan)'}}>SkillX</span></h1>
             <p style={styles.subtitle}>Empowering collaboration through skill exchange</p>
        </div>

        {/* --- MISSION SECTION (Glass Card) --- */}
        <div className="card-dark" style={styles.missionCard}>
            <h2 style={{fontSize: '1.8rem', marginBottom: '1.5rem', color: 'var(--text-primary)'}}>Our Mission</h2>
            <p style={{color: 'var(--text-secondary)', lineHeight: '1.8', marginBottom: '2.5rem'}}>
                SkillX is a peer-to-peer platform designed to connect students, professionals, and lifelong 
                learners who want to exchange skills, collaborate on projects, and grow together. We 
                believe that everyone has something valuable to offer and something new to learn.
            </p>
            
            <div style={styles.missionGrid}>
                <div>
                    <h3 style={styles.missionTitle}><span style={{color: 'var(--primary-cyan)'}}>↗</span> Skill Exchange</h3>
                    <p style={styles.missionText}>
                        Trade your expertise for new knowledge. A designer can collaborate with a programmer, 
                        everyone benefits from the exchange.
                    </p>
                </div>
                <div>
                    <h3 style={styles.missionTitle}><span style={{color: 'var(--primary-blue)'}}>👥</span> Team Building</h3>
                    <p style={styles.missionText}>
                        Form diverse project teams with complementary skills. Find the right people to bring 
                        your vision to life.
                    </p>
                </div>
                <div>
                    <h3 style={styles.missionTitle}><span style={{color: 'var(--primary-cyan)'}}>🎓</span> Learning Community</h3>
                    <p style={styles.missionText}>
                        Join a supportive community where learning is collaborative, practical, and fun. 
                        Connect with peers who share your passion.
                    </p>
                </div>
                <div>
                    <h3 style={styles.missionTitle}><span style={{color: 'var(--primary-blue)'}}>🚀</span> Project Collaboration</h3>
                    <p style={styles.missionText}>
                        Turn ideas into reality through collaborative projects. From mobile apps to research 
                        projects - build together.
                    </p>
                </div>
            </div>
        </div>

        {/* --- HOW IT WORKS SECTION --- */}
        <div className="card-dark" style={{...styles.missionCard, marginTop: '40px'}}>
            <h2 style={{textAlign: 'center', fontSize: '1.8rem', marginBottom: '3rem', color: 'var(--text-primary)'}}>How It Works</h2>
            
            <div style={styles.stepsContainer}>
                
                {/* Step 1 */}
                <div style={styles.stepRow}>
                    <div style={{...styles.stepNumber, background: 'var(--primary-blue)', boxShadow: '0 0 15px rgba(37, 99, 235, 0.5)'}}>1</div>
                    <div>
                        <h3 style={{fontSize: '1.3rem', marginBottom: '5px', color: 'var(--text-primary)'}}>Create Your Profile</h3>
                        <p style={styles.stepText}>Sign up and showcase your skills, interests, and what you're looking to learn or collaborate on.</p>
                    </div>
                </div>

                {/* Step 2 */}
                <div style={styles.stepRow}>
                    <div style={{...styles.stepNumber, background: 'var(--primary-cyan)', boxShadow: '0 0 15px rgba(6, 182, 212, 0.5)'}}>2</div>
                    <div>
                        <h3 style={{fontSize: '1.3rem', marginBottom: '5px', color: 'var(--text-primary)'}}>Discover & Connect</h3>
                        <p style={styles.stepText}>Browse through profiles to find people with complementary skills. Use our smart matching system.</p>
                    </div>
                </div>

                {/* Step 3 */}
                <div style={styles.stepRow}>
                    <div style={{...styles.stepNumber, background: 'var(--primary-blue)', boxShadow: '0 0 15px rgba(59, 130, 246, 0.5)'}}>3</div>
                    <div>
                        <h3 style={{fontSize: '1.3rem', marginBottom: '5px', color: 'var(--text-primary)'}}>Start Collaborating</h3>
                        <p style={styles.stepText}>Initiate skill exchanges, join project teams, or start new initiatives. Work together effectively.</p>
                    </div>
                </div>

            </div>
        </div>

      </div>
    </div>
  );
}

// --- STYLES WITH VARIABLES ---
const styles = {
  container: {
    maxWidth: '1000px',
    margin: '0 auto',
    padding: '60px 20px',
  },
  headerIcon: {
    width: '80px',
    height: '80px',
    background: 'var(--gradient-main)', // 👈 Variable
    borderRadius: '20px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto 20px auto',
    boxShadow: 'var(--shadow-blue)', // 👈 Variable
  },
  title: {
    fontSize: '3rem',
    fontWeight: '800',
    color: 'var(--text-primary)', // 👈 Variable
    marginBottom: '10px',
  },
  subtitle: {
    color: 'var(--text-secondary)', // 👈 Variable
    fontSize: '1.2rem',
  },
  missionCard: {
    padding: '50px',
    marginBottom: '40px',
    // .card-dark handles bg and border
  },
  missionGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '40px 60px',
  },
  missionTitle: {
    fontSize: '1.2rem',
    marginBottom: '10px',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    color: 'var(--text-primary)' // 👈 Variable
  },
  missionText: {
    color: 'var(--text-secondary)', // 👈 Variable
    lineHeight: '1.6',
    fontSize: '0.95rem',
  },
  // How it works styles
  stepsContainer: {
    maxWidth: '800px',
    margin: '0 auto',
  },
  stepRow: {
    display: 'flex',
    gap: '25px',
    marginBottom: '40px',
    alignItems: 'flex-start',
  },
  stepNumber: {
    width: '50px',
    height: '50px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '1.5rem',
    fontWeight: 'bold',
    color: 'white', // Text inside badge stays white
    flexShrink: 0, 
  },
  stepText: {
    color: 'var(--text-secondary)', // 👈 Variable
    lineHeight: '1.6',
  }
};

export default About;