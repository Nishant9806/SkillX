const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const Resource = require('../models/Resource');
const User = require('../models/User');

// 1. POST a new resource (Protected)
router.post('/', auth, async (req, res) => {
  try {
    const { title, link, description, category } = req.body;

    const newResource = new Resource({
      title,
      link,
      description,
      category,
      postedBy: req.user.id // Get user ID from the token
    });

    const resource = await newResource.save();
    res.json(resource);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// 2. GET all resources (Protected)
router.get('/', auth, async (req, res) => {
  try {
    // .populate('postedBy', 'username') replaces the ID with the actual username!
    const resources = await Resource.find()
      .sort({ createdAt: -1 }) // Newest first
      .populate('postedBy', 'username'); 
      
    res.json(resources);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;