const express = require('express');
const router = express.Router();

const {getAssignees,addAssignee}=require('../controllers/assigneeController');

router.get('/getassignees',getAssignees);
router.post('/addassignee',addAssignee);

router.get("/test", (req, res) => {
    res.send("Route working!");
  });
module.exports = router;
