import React, { useState, useEffect, useContext, useRef } from 'react';
import { useParams } from 'react-router-dom'; 
import io from 'socket.io-client';
import Navbar from '../components/Navbar';
import { AuthContext } from '../Context/AuthContext';

const socket = io('http://localhost:3001');

function PrivateChat() {
  const { userId } = useParams(); 
  const { token } = useContext(AuthContext);
  
  const [currentUser, setCurrentUser] = useState(null);
  const [messageList, setMessageList] = useState([]);
  const [currentMessage, setCurrentMessage] = useState("");
  
  const messagesEndRef = useRef(null);

  // 1. Identify Myself
  useEffect(() => {
    if (token) {
      fetch('http://localhost:3001/api/auth/me', { headers: { 'x-auth-token': token } })
        .then(res => res.json())
        .then(data => setCurrentUser(data))
        .catch(err => console.error(err));
    }
  }, [token]);

  // 2. Setup Room & Fetch History
  useEffect(() => {
    if (!currentUser || !userId) return;

    const roomId = [currentUser._id, userId].sort().join("_");
    socket.emit("join_room", roomId);

    fetch(`http://localhost:3001/api/messages/${userId}`, {
      headers: { 'x-auth-token': token }
    })
      .then(res => res.json())
      .then(data => setMessageList(data))
      .catch(err => console.error(err));

    socket.on("receive_private_message", (data) => {
      setMessageList((list) => [...list, data]);
    });

    return () => socket.off("receive_private_message");
  }, [currentUser, userId, token]);

  // Auto-scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messageList]);

  const sendMessage = async () => {
    if (currentMessage !== "" && currentUser) {
      const roomId = [currentUser._id, userId].sort().join("_");
      
      const messageData = {
        roomId: roomId,
        sender: currentUser._id,
        recipient: userId,
        text: currentMessage,
      };

      socket.emit("send_private_message", messageData);
      setCurrentMessage("");
    }
  };

  return (
    <div style={{minHeight: '100vh', display: 'flex', flexDirection: 'column'}}>
      <Navbar />
      <div style={styles.container}>
        <div className="card-dark" style={styles.chatWindow}>
          
          {/* Chat Header */}
          <div style={styles.chatHeader}>
             <h3 style={{margin: 0, color: 'var(--text-primary)', fontSize: '1.2rem'}}>
                Private <span className="glow-text" style={{color: 'var(--primary-cyan)'}}>Chat</span>
             </h3>
          </div>

          {/* Messages Area */}
          <div style={styles.chatBody}>
            {messageList.map((msg, i) => {
              const isMine = msg.sender === currentUser?._id;
              return (
                <div key={i} style={isMine ? styles.messageContainerMine : styles.messageContainerOther}>
                  <div style={isMine ? styles.bubbleMine : styles.bubbleOther}>
                    <p style={styles.messageText}>{msg.text}</p>
                  </div>
                  <span style={styles.time}>{new Date(msg.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                </div>
              );
            })}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div style={styles.chatFooter}>
            <input
              type="text"
              value={currentMessage}
              placeholder="Type a message..."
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
  container: { maxWidth: '800px', margin: '0 auto', padding: '20px', flex: 1, display: 'flex', flexDirection: 'column' },
  
  chatWindow: { 
    flex: 1, 
    display: 'flex', 
    flexDirection: 'column', 
    height: '70vh', 
    padding: 0, 
    overflow: 'hidden', 
    border: '1px solid var(--border-subtle)' // 👈 Variable
  },
  
  chatHeader: { 
    padding: '15px 20px', 
    borderBottom: '1px solid var(--border-subtle)', // 👈 Variable
    background: 'rgba(0,0,0,0.2)', 
    color: 'var(--text-primary)', // 👈 Variable
    display: 'flex', 
    alignItems: 'center' 
  },
  
  chatBody: { 
    flex: 1, 
    overflowY: 'auto', 
    padding: '20px', 
    display: 'flex', 
    flexDirection: 'column', 
    gap: '10px' 
  },
  
  chatFooter: { 
    padding: '15px', 
    borderTop: '1px solid var(--border-subtle)', // 👈 Variable
    display: 'flex', 
    gap: '10px', 
    alignItems: 'center', 
    background: 'rgba(0,0,0,0.2)' 
  },
  
  // Updated Input
  input: { 
    flex: 1, 
    padding: '12px 20px', 
    borderRadius: '30px', 
    border: '1px solid var(--border-light)', // 👈 Variable
    background: 'var(--bg-input)', // 👈 Variable
    color: 'var(--text-primary)', // 👈 Variable
    outline: 'none', 
    fontSize: '1rem' 
  },
  
  // Updated Send Button
  sendBtn: { 
    width: '45px', 
    height: '45px', 
    borderRadius: '50%', 
    background: 'var(--gradient-main)', // 👈 Variable
    border: 'none', 
    color: 'white', 
    cursor: 'pointer', 
    display: 'flex', 
    alignItems: 'center', 
    justifyContent: 'center', 
    boxShadow: '0 0 10px rgba(37, 99, 235, 0.4)' 
  },
  
  messageContainerMine: { alignSelf: 'flex-end', maxWidth: '70%', display: 'flex', flexDirection: 'column', alignItems: 'flex-end' },
  messageContainerOther: { alignSelf: 'flex-start', maxWidth: '70%', display: 'flex', flexDirection: 'column', alignItems: 'flex-start' },
  
  // Updated Bubbles
  bubbleMine: { 
    background: 'var(--gradient-main)', // 👈 Variable
    color: 'white', 
    padding: '10px 15px', 
    borderRadius: '18px 18px 0 18px', 
    boxShadow: '0 4px 15px rgba(37, 99, 235, 0.2)' 
  },
  bubbleOther: { 
    background: 'rgba(255, 255, 255, 0.1)', 
    color: 'var(--text-primary)', // 👈 Variable
    padding: '10px 15px', 
    borderRadius: '18px 18px 18px 0', 
    border: '1px solid var(--border-subtle)' // 👈 Variable
  },
  
  messageText: { margin: 0, lineHeight: '1.4' },
  time: { fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '5px' }
};

export default PrivateChat;