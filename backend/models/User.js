const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true, // No two users can have the same username
    trim: true // Removes extra whitespace
  },
  email: {
    type: String,
    required: true,
    unique: true, // No two users can have the same email
    trim: true,
    lowercase: true // Stores email in all lowercase
  },
  password: {
    type: String,
    required: true
  },
  // We can add more profile fields here later, as planned in your PPT
  skillsToTeach: {
    type: [String], // An array of strings
    default: []
  },
  skillsToLearn: {
    type: [String],
    default: []
  },
  projects: [{
    title: { type: String },
    description: { type: String }
  }]
}, {
  // This adds `createdAt` and `updatedAt` timestamps automatically
  timestamps: true 
});

// Create the model from the schema and export it
const User = mongoose.model('User', UserSchema);
module.exports = User;