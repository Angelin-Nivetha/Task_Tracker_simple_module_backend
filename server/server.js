const express = require("express");
const cors = require("cors");
const mongoose = require('mongoose');
require('dotenv').config();

const Task= require('./models/Task')
const Assignee= require('./models/Assignee');

const AssignRoutes=require("./routes/assigneeRoutes");
const taskRoutes=require('./routes/taskRoutes')

console.log("..........",__dirname);

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Node server is running!");
});

console.log("Assign Routes Loaded:", AssignRoutes);

app.use('/assign',AssignRoutes);
app.use('/tasks',taskRoutes);

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✔ Connected to MongoDB'))
  .catch((err) => console.log('❌ Mongo DB Error:', err));
// Start server
app.listen(process.env.PORT, () => {
  console.log("Server running on http://localhost:5000");
});

// mongodb+srv://task_module:taskModule@cluster0.zac1pjx.mongodb.net/?appName=Cluster0