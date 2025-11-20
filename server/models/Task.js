const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
  title: {
    type: String,
    trim: true
  },
  description: {
    type: String,
    
  },
  assigneeId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Assignee',
   
  },
  deadline: {
    type: Date,
    
  },
  status: {
    type: String,
    enum: ["pending", "completed"],
    default: "pending"
  },
  createdBy: {
    type: String,
    
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Task', taskSchema);