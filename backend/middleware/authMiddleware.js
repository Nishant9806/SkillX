const jwt = require('jsonwebtoken');


module.exports = function (req, res, next) {
  // 1. Get token from the header
  // The frontend will send it like: "x-auth-token: <token>"
  const token = req.header('x-auth-token');

  // 2. Check if no token
  if (!token) {
    return res.status(401).json({ message: 'No token, authorization denied' });
  }

  // 3. Verify token
  try {
    // Decode the token using the SAME secret key you used in auth.js
    // (If you changed the key in auth.js, change it here too!)
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Add the user from the payload to the request object
    req.user = decoded.user;
    
    next(); // Move on to the next step (the actual route)
  } catch (err) {
    res.status(401).json({ message: 'Token is not valid' });
  }
};