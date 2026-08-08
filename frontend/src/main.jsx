import React from 'react';

import ReactDOM from 'react-dom/client';

import { createBrowserRouter, RouterProvider } from 'react-router-dom';

import Dashboard from './pages/Dashboard.jsx';

import { AuthProvider } from './Context/AuthContext.jsx'; // 👈 Import the provider
import { ThemeContext, ThemeProvider}  from './Context/ThemeContext.jsx';
import App from './App.jsx';

import Register from './pages/Register.jsx';

import Login from './pages/Login.jsx';

import './index.css';

import Profile from './pages/profile.jsx';

import Resources from './pages/Resources.jsx';

import Chat from './pages/Chat.jsx';

import About from './pages/About.jsx';

import PrivateChat from './pages/PrivateChat.jsx';

import GroupChat from './pages/GroupChat.jsx';

import Groups from './pages/Groups.jsx';


const router = createBrowserRouter([

  // ... existing routes

  {

    path: '/dashboard',

    element: <Dashboard />,

  },

  {

    path: '/profile',

    element: <Profile />,

  },

  {

    path: '/',

    element: <App />,

  },

  {

    path: '/register',

    element: <Register />,

  },

  {

    path: '/login',

    element: <Login />,

  },

  {

    path: '/resources',

    element: <Resources />,

  },

  // ... inside router ...

  {

    path: '/chat',

    element: <Chat />,

  },

  // ... existing routes ...

  {

    path: '/about',

    element: <About />,

  },

  {

  path: '/chat/:userId', // 👈 Route accepts a User ID parameter

  element: <PrivateChat />,

},
{
    path: '/groups', // 👈 The Manager Page
    element: <Groups />,
  },
  {
    path: '/groups/:groupId', // 👈 The Chat Room
    element: <GroupChat />,
  },

]);



ReactDOM.createRoot(document.getElementById('root')).render(

  <React.StrictMode>

    {/* 👇 Wrap the RouterProvider with AuthProvider */}
    <ThemeProvider>
      <AuthProvider>

        <RouterProvider router={router} />

      </AuthProvider>
    </ThemeProvider>
  </React.StrictMode>
);