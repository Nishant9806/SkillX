const express = require('express');
const router = express.Router();
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// 👇 ADD THIS LINE
const auth = require('../middleware/authMiddleware');
// --- REGISTER Route ---
// This is triggered by a POST request to /api/auth/register
router.post('/register', async (req, res) => {
  try {
    // 1. Get the username, email, and password from the request body
    const { username, email, password } = req.body;

    // 2. Check if the user (or email) already exists
    let existingUser = await User.findOne({ $or: [{ email }, { username }] });
    if (existingUser) {
      return res.status(400).json({ message: 'Email or username already in use.' });
    }

    // 3. Hash the password
    const salt = await bcrypt.genSalt(10); // Generate a 'salt'
    const hashedPassword = await bcrypt.hash(password, salt); // Create the hash

    // 4. Create a new User object
    const newUser = new User({
      username,
      email,
      password: hashedPassword, // Store the HASHED password
    });

    // 5. Save the new user to the database
    await newUser.save();

    // 6. Send a success response (we'll send a token later)
    res.status(201).json({ message: 'User created successfully!' });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
});
// --- LOGIN Route ---
// This is triggered by a POST request to /api/auth/login
router.post('/login', async (req, res) => {
  try {
    // 1. Get the email/username and password from the request body
    const { emailOrUsername, password } = req.body;

    // 2. Find the user in the database
    // We check if the input matches either a username or an email
    const user = await User.findOne({
      $or: [{ email: emailOrUsername }, { username: emailOrUsername }]
    });

    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials.' });
    }

    // 3. Compare the sent password with the stored hashed password
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials.' });
    }

    // 4. Create a JWT Payload (the data we want to store in the token)
    const payload = {
      user: {
        id: user.id, // This is the user's ID from MongoDB
        username: user.username
      }
    };

    // 5. Sign the token
    jwt.sign(
    payload,
    process.env.JWT_SECRET, // 👈 IMPORTANT: Use a secret key
      { expiresIn: '3h' }, // Token expires in 3 hours
      (err, token) => {
        if (err) throw err;
        // 6. Send the token back to the client
        res.json({ token });
      }
    );

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
});

// We will add the /login route here later...
// --- GET CURRENT USER Route ---
// This route is Protected. You need a valid token to access it.
router.get('/me', auth, async (req, res) => {
  try {
    // req.user.id comes from the middleware we just wrote!
    const user = await User.findById(req.user.id).select('-password'); // '-password' means "don't send back the password"
    res.json(user);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});
// --- UPDATE USER PROFILE Route ---
// PUT /api/auth/profile
// Allows users to update their skills
// --- UPDATE USER PROFILE Route ---
router.put('/profile', auth, async (req, res) => {
  try {
    // 👇 Get projects from the request body
    const { skillsToTeach, skillsToLearn, projects } = req.body;

    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    if (skillsToTeach) user.skillsToTeach = skillsToTeach;
    if (skillsToLearn) user.skillsToLearn = skillsToLearn;
    
    // 👇 Save projects if they are sent
    if (projects) user.projects = projects;

    await user.save();

    const updatedUser = await User.findById(req.user.id).select('-password');
    res.json(updatedUser);

  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});
// --- GET ALL USERS Route ---
// GET /api/auth/users
// Returns a list of all users (for the dashboard)
// --- GET ALL USERS Route (Updated for Search) ---
// GET /api/auth/users?search=TERM
router.get('/users', auth, async (req, res) => {
  try {
    const { search } = req.query; // 👈 Captures the search query parameter

    // Start with a base query to exclude the current user
    let query = { _id: { $ne: req.user.id } };

    if (search) {
      // Create a case-insensitive regular expression pattern
      const searchRegex = new RegExp(search, 'i'); 

      // Update the query to check EITHER skillsToTeach OR skillsToLearn
      query = {
        ...query, 
        $or: [
          { skillsToTeach: { $regex: searchRegex } },
          { skillsToLearn: { $regex: searchRegex } }
        ]
      };
    }

    // Execute the query
    const users = await User.find(query).select('-password');
    res.json(users);

  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});
module.exports = router; // Export the router to use in server.js