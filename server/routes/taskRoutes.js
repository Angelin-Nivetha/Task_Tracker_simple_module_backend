const express = require("express");
const router = express.Router();
const {addTask,getTasks,getTaskById,updateTask,deleteTask,markTaskCompleted} = require("../controllers/taskController");

// CRUD Routes
router.post("/addTask", addTask);
router.get("/getTasks", getTasks);
router.put("/complete/:id", markTaskCompleted);

module.exports = router;
