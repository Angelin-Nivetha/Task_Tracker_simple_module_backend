

const Assignee = require('../models/Assignee');
const Task = require('../models/Task');


  //   const getAssignees =async(req,res)=>{
  //   try {
  //     // Fetch all assignees
  //     const assigneeList = await Assignee.find();
  
  //     return res.json({
  //       success: true,
  //       data: assigneeList
  //     });
  
  //   } catch (error) {
  //     return res.status(500).json({
  //       success: false,
  //       message: "Error fetching assignees",
  //       error: error.message
  //     });
  //   }
  // };
  const getAssignees = async (req, res) => {
    try {
      // Fetch all assignees
      const assigneeList = await Assignee.find();
      
      // Add totalTasks and completedTasks from Task collection
      const populatedList = await Promise.all(
        assigneeList.map(async (assignee) => {
          const totalTasks = await Task.countDocuments({ assigneeId: assignee._id });
          const completedTasks = await Task.countDocuments({
            assigneeId: assignee._id,
            status: "completed"
          });
  
          return {
            ...assignee._doc,          // original user data
            totalTasks,
            completedTasks
          };
        })
      );
  
      return res.json({
        success: true,
        data: populatedList
      });
  
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Error fetching assignees",
        error: error.message
      });
    }
  };
  

// Add a new assignee
const addAssignee = async (req, res) => {
  try {
  
    const { name, email} = req.body;

    // Validation
    if (!name || !email) {
      return res.status(400).json({ message: "Name and Email are required" });
    }

    // Check if email already exists
    const existingUser = await Assignee.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const newUser = new Assignee({
      name,
      email,
      totalTasks: 0,
      completedTasks: 0,
    });

    await newUser.save();

    res.status(201).json({
      message: "Assignee added successfully",
      data: newUser
    });
  } catch (err) {
    console.error("Error adding assignee:", err);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

  module.exports=
{
    getAssignees,
    addAssignee
}