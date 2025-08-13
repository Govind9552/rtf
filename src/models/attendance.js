const mongoose = require('mongoose');

const attendanceSchema = new mongoose.Schema({
    userId: {
        type: String,
        required: true
    },
    name: {
        type: String,
        required: true
    },
    time: {
        type: String,
        required: true
    },
    date: {
        type: { 
            type: Date, 
            default: Date.now 
        }
    }
});

const Attendance = mongoose.model('Attendance', attendanceSchema);

module.exports = Attendance;