# Robotics Club Attendance System

This is a Node.js web application for managing attendance in a Robotics Club. It utilizes Express.js for the server framework, MongoDB for the database, and EJS as the template engine for rendering views.

## Project Structure

```
robotics-club-attendance
├── src
│   ├── app.js                     # Entry point of the application
│   ├── controllers                # Contains controller files for handling business logic
│   │   ├── attendanceController.js # Handles attendance-related operations
│   │   └── userController.js      # Handles user-related operations
│   ├── models                     # Contains Mongoose models for MongoDB
│   │   ├── attendance.js          # Schema for attendance records
│   │   └── user.js                # Schema for user data (if needed)
│   ├── routes                     # Contains route definitions
│   │   ├── attendanceRoutes.js     # Routes for attendance operations
│   │   └── userRoutes.js          # Routes for user operations
│   └── views                      # Contains EJS templates for rendering views
│       ├── user.ejs               # User dashboard form
│       ├── attendance.ejs         # Attendance records display
│       └── dashboard.ejs          # Main dashboard layout
├── package.json                   # NPM configuration file
├── .env                           # Environment variables for sensitive information
└── README.md                      # Project documentation
```

## Installation

1. Clone the repository:
   ```
   git clone https://github.com/Govind9552/rtf.git
   ```

2. Navigate to the project directory:
   ```
   cd robotics-club-attendance
   ```

3. Install the dependencies:
   ```
   npm install
   ```

4. Create a `.env` file in the root directory and add your MongoDB connection string:
   ```
   MONGODB_URI=<your_mongodb_connection_string>
   ```

## Usage

1. Start the application:
   ```
   npm start
   ```

2. Open your browser and navigate to `http://localhost:3000` to access the application.

## Features

- User dashboard for submitting attendance records.
- Attendance records display for viewing all submissions.
- Modular structure with controllers, models, and routes for maintainability.

## Contributing

Feel free to submit issues or pull requests for improvements or bug fixes.