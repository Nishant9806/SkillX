const express = require('express');
const router = express.Router();
// Ensure this path matches your file structure. 
// Based on your screenshot, it is '../middleware/authMiddleware'
const auth = require('../middleware/authMiddleware'); 
const Message = require('../models/Message'); // 👈 We just IMPORT it here

// @route   GET /api/messages/:recipientId
// @desc    Get private conversation between current user and recipient
router.get('/:recipientId', auth, async (req, res) => {
  try {
    const currentUserId = req.user.id;
    const recipientId = req.recipientId; // Note: In the params it's usually req.params.recipientId

    // Find messages where (sender is Me AND recipient is Them) OR (sender is Them AND recipient is Me)
    const messages = await Message.find({
      $or: [
        { sender: currentUserId, recipient: req.params.recipientId },
        { sender: req.params.recipientId, recipient: currentUserId }
      ]
    }).sort({ createdAt: 1 }); // Sort by oldest to newest

    res.json(messages);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   GET /api/messages/group/:groupId
// @desc    Get messages for a specific group
router.get('/group/:groupId', auth, async (req, res) => {
  try {
    // Find messages where groupId matches the parameter
    const messages = await Message.find({ groupId: req.params.groupId })
      .populate('sender', 'username') // Optional: get sender name
      .sort({ createdAt: 1 });

    res.json(messages);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;