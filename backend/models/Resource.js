const mongoose = require('mongoose');

const ResourceSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  link: {
    type: String,
    required: true
  },
  description: {
    type: String,
  },
  category: {
    type: String,
    default: 'General'
  },
  postedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User' // This links the resource to the User who posted it
  }
}, { timestamps: true });

module.exports = mongoose.model('Resource', ResourceSchema);