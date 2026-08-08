const express = require('express');
const router = express.Router();
// 👇 Updated path to match your screenshot
const auth = require('../middleware/authMiddleware'); 
const Group = require('../models/Group');
const User = require('../models/User');

// @route   POST /api/groups
// @desc    Create a new group
router.post('/', auth, async (req, res) => {
  try {
    const { name, description, members } = req.body;

    // "members" comes as an array of User IDs from frontend
    // We add the creator (req.user.id) to the list automatically
    const allMembers = [...new Set([...members, req.user.id])]; 

    const newGroup = new Group({
      name,
      description,
      admin: req.user.id,
      members: allMembers
    });

    const group = await newGroup.save();
    res.json(group);

  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   GET /api/groups
// @desc    Get all groups the current user belongs to
router.get('/', auth, async (req, res) => {
  try {
    const groups = await Group.find({ members: req.user.id })
      .populate('members', 'username email')
      .sort({ createdAt: -1 });
      
    res.json(groups);

  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;