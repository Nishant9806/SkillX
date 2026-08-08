import React, { createContext, useState, useEffect } from 'react';



// 1. Create the Context

const AuthContext = createContext();



// 2. Create the Provider

function AuthProvider({ children }) {

  const [token, setToken] = useState(null);



  // Check for token when app loads

  useEffect(() => {

    const savedToken = localStorage.getItem('skillx-token');

    if (savedToken) {

      setToken(savedToken);

    }

  }, []);



  // Login function

  const login = (newToken) => {

    setToken(newToken);

    localStorage.setItem('skillx-token', newToken);

  };



  // Logout function

  const logout = () => {

    setToken(null);

    localStorage.removeItem('skillx-token');

  };



  const value = {

    token,

    login,

    logout,

    isAuthenticated: !!token

  };



  return (

    <AuthContext.Provider value={value}>

      {children}

    </AuthContext.Provider>

  );

}



export { AuthContext, AuthProvider };