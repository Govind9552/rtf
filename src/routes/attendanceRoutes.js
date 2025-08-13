const express = require('express');
const router = express.Router();
const AttendanceController = require('../controllers/attendanceController');

const attendanceController = new AttendanceController();

// Route to get all attendance records
router.get('/', attendanceController.getAllAttendanceRecords);

// Route to submit attendance
router.post('/submit', attendanceController.submitAttendance);

module.exports = router;