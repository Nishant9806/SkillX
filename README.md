# SkillX

> A MERN-based peer-to-peer skill exchange platform that enables users to connect, learn, teach, and collaborate through skill sharing.

---

## About the Project

SkillX is a full-stack web application built to encourage collaborative learning by connecting people based on the skills they possess and the skills they want to acquire.

The platform allows users to create profiles, showcase their expertise, discover other users with complementary skills, and communicate through real-time messaging. SkillX aims to make peer-to-peer learning more accessible by providing an interactive environment where knowledge can be exchanged efficiently.

Originally envisioned as a college project, SkillX demonstrates the implementation of authentication, database management, REST APIs, and real-time communication using the MERN stack.

---

## Features

- Secure User Authentication (Signup & Login)
- User Profile Management
- Add and Manage Skills
- Discover Users Based on Skills
- Connect with Other Users
- Real-Time One-to-One Chat
- Group Chat Functionality
- RESTful API Architecture
- Socket.IO Integration for Live Messaging

---

## Tech Stack

### Frontend

- React.js
- React Router
- Vite
- Socket.IO Client

### Backend

- Node.js
- Express.js
- Socket.IO
- JWT Authentication
- bcrypt.js

### Database

- MongoDB Atlas
- Mongoose ODM

### Development Tools

- Git
- GitHub
- VS Code
- dotenv

---

## Project Structure

```
SkillX_Project
│
├── backend
│   ├── middleware
│   ├── models
│   ├── routes
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── frontend
│   ├── public
│   ├── src
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
├── .editorconfig
└── README.md
```

---

## Installation

### Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/SkillX.git
```

### Navigate into the project

```bash
cd SkillX
```

### Install Backend Dependencies

```bash
cd backend
npm install
```

### Install Frontend Dependencies

```bash
cd ../frontend
npm install
```

---

## Environment Variables

Create a `.env` file inside the `backend` directory.

Example:

```env
PORT=3001

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key

FRONTEND_URL=http://localhost:5173
```

---

## Running the Project

### Start Backend

```bash
cd backend
node server.js
```

### Start Frontend

```bash
cd frontend
npm run dev
```

---


## Future Enhancements

- AI-powered skill recommendations
- Skill verification badges
- Video calling integration
- Rating & review system
- Notification system
- Mobile application
- Advanced search and filtering
- Skill-based matchmaking algorithm

---

## Author

**Nishant Srivastava**

Computer Science Student  
Backend & AI Enthusiast