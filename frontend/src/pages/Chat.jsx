import React, { useState, useEffect, useRef } from 'react';
import io from 'socket.io-client';
import Navbar from '../components/Navbar';

// Connect to socket outside component
const socket = io('http://localhost:3001');

function Chat() {
  const [currentMessage, setCurrentMessage] = useState('');
  const [messageList, setMessageList] = useState([]);
  
  // Ref for auto-scrolling
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  // Scroll whenever messageList changes
  useEffect(() => {
    scrollToBottom();
  }, [messageList]);

  const sendMessage = async () => {
    if (currentMessage !== "") {
      const messageData = {
        author: "You",
        message: currentMessage,
        time: new Date(Date.now()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        id: socket.id // Unique ID for this session
      };

      // 1. 👇 UPDATE LOCAL STATE IMMEDIATELY (Fixes the vanishing issue)
      setMessageList((list) => [...list, messageData]);

      // 2. Send to server
      await socket.emit("send_message", messageData); 
      
      setCurrentMessage("");
    }
  };

  useEffect(() => {
    socket.on("receive_message", (data) => {
      // 3. 👇 PREVENT DUPLICATES
      // Only add the message if it came from someone else.
      // (Since we already added our own message in sendMessage above)
      if (data.id !== socket.id) {
        setMessageList((list) => [...list, data]); 
      }
    });
    
    return () => socket.off("receive_message"); 
  }, []);

  return (
    <div style={{minHeight: '100vh', display: 'flex', flexDirection: 'column'}}>
      <Navbar />
      
      <div style={styles.container}>
        
        {/* HEADER */}
        <div style={{textAlign: 'center', marginBottom: '30px'}}>
            <h1 style={styles.pageTitle}>
                Global <span className="glow-text" style={{color: 'var(--primary-cyan)'}}>Chat</span>
            </h1>
            <p style={{color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px'}}>
                <span style={styles.onlineDot}></span> Live Community Feed
            </p>
        </div>

        {/* CHAT WINDOW */}
        <div className="card-dark" style={styles.chatWindow}>
            
            {/* MESSAGES AREA */}
            <div style={styles.chatBody}>
                {messageList.length === 0 && (
                    <div style={{textAlign: 'center', marginTop: '50px', color: 'var(--text-muted)'}}>
                        <p>No messages yet. Say hello! 👋</p>
                    </div>
                )}

                {messageList.map((messageContent, i) => {
                    const isMine = messageContent.id === socket.id; 
                    
                    return (
                        <div key={i} style={isMine ? styles.messageContainerMine : styles.messageContainerOther}>
                            <div style={isMine ? styles.bubbleMine : styles.bubbleOther}>
                                <p style={styles.messageText}>{messageContent.message}</p>
                            </div>
                            <div style={styles.metaData}>
                                <span>{messageContent.time}</span>
                                {!isMine && <span style={{marginLeft: '8px', fontWeight: 'bold', color: 'var(--text-primary)'}}>{messageContent.author}</span>}
                            </div>
                        </div>
                    );
                })}
                {/* Invisible div to scroll to */}
                <div ref={messagesEndRef} />
            </div>

            {/* INPUT AREA */}
            <div style={styles.chatFooter}>
                <input
                    type="text"
                    value={currentMessage}
                    placeholder="Type your message..."
                    onChange={(e) => setCurrentMessage(e.target.value)}
                    onKeyPress={(e) => { e.key === "Enter" && sendMessage(); }}
                    style={styles.input}
                />
                <button onClick={sendMessage} style={styles.sendBtn}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="22" y1="2" x2="11" y2="13"></line>
                        <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                    </svg>
                </button>
            </div>
        </div>

      </div>
    </div>
  );
}

// --- STYLES WITH VARIABLES ---
const styles = {
  container: {
    maxWidth: '800px',
    margin: '0 auto',
    padding: '40px 20px',
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
  },
  pageTitle: {
    fontSize: '2.5rem',
    fontWeight: '800',
    color: 'var(--text-primary)', 
    marginBottom: '5px',
  },
  onlineDot: {
    width: '10px',
    height: '10px',
    backgroundColor: 'var(--primary-cyan)', 
    borderRadius: '50%',
    boxShadow: '0 0 10px var(--primary-cyan)',
  },
  chatWindow: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    padding: '0', 
    overflow: 'hidden', 
    height: '600px', 
    border: '1px solid var(--border-subtle)', 
  },
  chatBody: {
    flex: 1,
    overflowY: 'auto',
    padding: '20px',
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
  },
  messageContainerMine: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-end',
  },
  messageContainerOther: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
  },
  bubbleMine: {
    background: 'var(--gradient-main)', 
    color: 'white',
    padding: '12px 18px',
    borderRadius: '18px 18px 0 18px', 
    maxWidth: '80%',
    boxShadow: '0 4px 15px rgba(37, 99, 235, 0.3)', 
    wordWrap: 'break-word',
  },
  bubbleOther: {
    background: 'rgba(255, 255, 255, 0.1)', 
    color: 'var(--text-primary)', 
    padding: '12px 18px',
    borderRadius: '18px 18px 18px 0', 
    maxWidth: '80%',
    border: '1px solid var(--border-subtle)', 
    wordWrap: 'break-word',
  },
  messageText: {
    margin: 0,
    lineHeight: '1.4',
  },
  metaData: {
    fontSize: '0.75rem',
    color: 'var(--text-muted)', 
    marginTop: '5px',
    padding: '0 5px',
  },
  chatFooter: {
    padding: '20px',
    background: 'rgba(0, 0, 0, 0.3)',
    borderTop: '1px solid var(--border-subtle)', 
    display: 'flex',
    gap: '10px',
    alignItems: 'center',
  },
  input: {
    flex: 1,
    padding: '14px 20px',
    borderRadius: '30px',
    border: '1px solid var(--border-light)', 
    backgroundColor: 'var(--bg-input)', 
    color: 'var(--text-primary)', 
    fontSize: '1rem',
    outline: 'none',
    transition: 'border-color 0.2s',
  },
  sendBtn: {
    width: '50px',
    height: '50px',
    borderRadius: '50%',
    background: 'var(--gradient-main)', 
    border: 'none',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    boxShadow: '0 0 15px rgba(37, 99, 235, 0.4)',
    transition: 'transform 0.1s',
  },
};

export default Chat;