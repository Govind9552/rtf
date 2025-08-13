class UserController {
    constructor(User) {
        this.User = User;
    }

    renderUserForm(req, res) {
        res.render('user');
    }

    async submitAttendance(req, res) {
        const { userId, name, time } = req.body;
        const date = new Date().toISOString().split('T')[0]; // Get current date in YYYY-MM-DD format

        try {
            const attendanceRecord = new this.User({ userId, name, time, date });
            await attendanceRecord.save();
            res.redirect('/attendance'); // Redirect to attendance view after submission
        } catch (error) {
            console.error('Error saving attendance record:', error);
            res.status(500).send('Internal Server Error');
        }
    }
}

module.exports = UserController;