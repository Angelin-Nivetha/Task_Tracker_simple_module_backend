const Task = require('../models/Task');
const mongoose = require('mongoose');
const addTask = async (req, res) => {
    try {
      const { title, description, assignee, deadline, status } = req.body;
  
      // Basic validation
      if (!title || !assignee || !deadline) {
        return res.status(400).json({
          success: false,
          message: "Title, assigneeId, and deadline are required"
        });
      }
  
      // Create task in DB
      const task = await Task.create({
        title,
        description,
        assigneeId:new mongoose.Types.ObjectId(assignee),
        deadline,
        status
      });
  
      
      return res.status(201).json({
        message: "Assignee added successfully",
        data: task
      });
  
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Error adding task",
        error: error.message
      });
    }
  };
  
 


// Get All Tasks
const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find().populate("assigneeId", "name email");
    console.log("tasks",tasks);
    res.status(200).json(tasks);
  } catch (error) {
    res.status(500).json({ message: "Error fetching tasks", error });
  }
};




const markTaskCompleted = async (req, res) => {
  try {
    const task = await Task.findByIdAndUpdate(
      req.params.id,
      { status: "completed" },
      { new: true }
    );

    res.json({
      success: true,
      message: "Task completed",
      data: task
    });

  } catch (err) {
    res.status(500).json({ message: "Error updating task" });
  }
};

module.exports=
{
 
    getTasks,
    addTask,
    markTaskCompleted
}