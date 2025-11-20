const mongoose = require('mongoose');
require('dotenv').config();

const Assignee = require('./models/Assignee'); // adjust path if needed

// Mongo Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// Sample Data
const sampleAssignees = [
  {
    name: "Angelin Nivetha",
    email: "angeline@example.com",
    totalTasks: 5,
    completedTasks: 3
  },
  {
    name: "Rahul Kumar",
    email: "rahul.kumar@example.com",
    totalTasks: 8,
    completedTasks: 5
  },
  {
    name: "Priya Sharma",
    email: "priya.sharma@example.com",
    totalTasks: 10,
    completedTasks: 7
  },
  {
    name: "Arjun Reddy",
    email: "arjun.reddy@example.com",
    totalTasks: 2,
    completedTasks: 1
  },
  {
    name: "Sahana Dev",
    email: "sahana.dev@example.com",
    totalTasks: 4,
    completedTasks: 2
  },
  {
    name: "Priyadharshini",
    email: "priya@example.com",
    totalTasks: 5,
    completedTasks: 3
  },
];

// Insert Function
async function seedData() {
  try {
    await Assignee.deleteMany(); // remove old records
    await Assignee.insertMany(sampleAssignees);
    console.log("✔ Sample assignees inserted successfully!");
    process.exit();
  } catch (err) {
    console.log("❌ Error:", err);
    process.exit(1);
  }
}

seedData();
