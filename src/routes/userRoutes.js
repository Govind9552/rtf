const express = require('express');
const UserController = require('../controllers/userController');

const router = express.Router();
const userController = new UserController();

// Route to render the user form
router.get('/user', userController.renderUserForm);

// Route to handle form submission
router.post('/submit', userController.submitAttendance);

module.exports = router;