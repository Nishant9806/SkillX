import React, { useState, useEffect, useContext, useRef } from 'react';
import { useParams } from 'react-router-dom'; 
import io from 'socket.io-client';
import Navbar from '../components/Navbar';
import { AuthContext } from '../Context/AuthContext';

const socket = io('http://localhost:3001');

function GroupChat() {
  const { groupId } = useParams(); 
  const { token } = useContext(AuthContext);
  
  const [currentUser, setCurrentUser] = useState(null);
  const [messageList, setMessageList] = useState([]);
  const [currentMessage, setCurrentMessage] = useState("");
  const [groupName, setGroupName] = useState("Group Chat");
  
  const messagesEndRef = useRef(null);

  // 1. Identify Myself & Fetch Group Details (Optional name fetch)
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
    if (!currentUser || !groupId) return;

    // Join the specific Group Room
    socket.emit("join_room", groupId);

    // Fetch previous messages for this group
    fetch(`http://localhost:3001/api/messages/group/${groupId}`, {
      headers: { 'x-auth-token': token }
    })
      .then(res => res.json())
      .then(data => setMessageList(data))
      .catch(err => console.error(err));

    // Listen for incoming group messages
    socket.on("receive_group_message", (data) => {
      // Add message to list (if it's not from me - see optimistic UI below)
      setMessageList((list) => {
          // Avoid duplicates if we use optimistic UI
          const exists = list.some(msg => msg._id === data._id || (msg.createdAt === data.createdAt && msg.sender === data.sender));
          if(!exists) return [...list, data];
          return list;
      });
    });

    return () => socket.off("receive_group_message");
  }, [currentUser, groupId, token]);

  // Auto-scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messageList]);

  const sendMessage = async () => {
    if (currentMessage !== "" && currentUser) {
      
      const messageData = {
        groupId: groupId,
        sender: currentUser._id, // Send ID to backend
        senderName: currentUser.username, // Send Name for immediate display
        text: currentMessage,
        createdAt: new Date().toISOString()
      };

      // 1. Optimistic UI Update (Show immediately)
      // Note: We structure it to match the backend response format temporarily
      const optimisticMsg = {
          ...messageData,
          sender: { _id: currentUser._id, username: currentUser.username } // Mock populated sender
      };
      
      setMessageList((list) => [...list, optimisticMsg]);

      // 2. Send to Server
      socket.emit("send_group_message", messageData);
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
             <h3 style={{margin: 0, color: 'var(--text-primary)', fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: '10px'}}>
                <span style={{color: 'var(--primary-blue)'}}>👥</span> 
                {/* Note: You could fetch the real group name from an API if you want */}
                Team <span className="glow-text" style={{color: 'var(--primary-cyan)'}}>Chat</span>
             </h3>
          </div>

          {/* Messages Area */}
          <div style={styles.chatBody}>
            {messageList.map((msg, i) => {
              // Check if sender is me. 
              // Handle cases where msg.sender is populated object OR just an ID string
              const senderId = msg.sender._id || msg.sender;
              const senderName = msg.sender.username || msg.senderName || "Member";
              const isMine = senderId === currentUser?._id;

              return (
                <div key={i} style={isMine ? styles.messageContainerMine : styles.messageContainerOther}>
                  
                  {/* Show Name if NOT me */}
                  {!isMine && <span style={styles.senderName}>{senderName}</span>}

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
              placeholder="Message the team..."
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

// Reuse styles from PrivateChat (Variable-based)
const styles = {
  container: { maxWidth: '900px', margin: '0 auto', padding: '20px', flex: 1, display: 'flex', flexDirection: 'column' },
  chatWindow: { flex: 1, display: 'flex', flexDirection: 'column', height: '75vh', padding: 0, overflow: 'hidden', border: '1px solid var(--border-subtle)' },
  chatHeader: { padding: '15px 20px', borderBottom: '1px solid var(--border-subtle)', background: 'rgba(0,0,0,0.2)', color: 'var(--text-primary)', display: 'flex', alignItems: 'center' },
  chatBody: { flex: 1, overflowY: 'auto', padding: '20px', display: 'flex', flexDirection: 'column', gap: '15px' },
  chatFooter: { padding: '15px', borderTop: '1px solid var(--border-subtle)', display: 'flex', gap: '10px', alignItems: 'center', background: 'rgba(0,0,0,0.2)' },
  
  input: { flex: 1, padding: '12px 20px', borderRadius: '30px', border: '1px solid var(--border-light)', background: 'var(--bg-input)', color: 'var(--text-primary)', outline: 'none', fontSize: '1rem' },
  sendBtn: { width: '45px', height: '45px', borderRadius: '50%', background: 'var(--gradient-main)', border: 'none', color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 10px rgba(37, 99, 235, 0.4)' },
  
  messageContainerMine: { alignSelf: 'flex-end', maxWidth: '70%', display: 'flex', flexDirection: 'column', alignItems: 'flex-end' },
  messageContainerOther: { alignSelf: 'flex-start', maxWidth: '70%', display: 'flex', flexDirection: 'column', alignItems: 'flex-start' },
  
  senderName: { fontSize: '0.75rem', color: 'var(--primary-cyan)', marginBottom: '4px', marginLeft: '5px', fontWeight: '600' },

  bubbleMine: { background: 'var(--gradient-main)', color: 'white', padding: '10px 15px', borderRadius: '18px 18px 0 18px', boxShadow: '0 4px 15px rgba(37, 99, 235, 0.2)' },
  bubbleOther: { background: 'var(--bg-card)', color: 'var(--text-primary)', padding: '10px 15px', borderRadius: '18px 18px 18px 0', border: '1px solid var(--border-subtle)' },
  
  messageText: { margin: 0, lineHeight: '1.4' },
  time: { fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '5px' }
};

export default GroupChat;