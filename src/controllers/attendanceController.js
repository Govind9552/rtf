class AttendanceController {
    constructor(Attendance) {
        this.Attendance = Attendance;
    }

    async getAllAttendance(req, res) {
        try {
            const records = await this.Attendance.find({});
            res.render('attendance', { records });
        } catch (error) {
            res.status(500).send('Error fetching attendance records');
        }
    }

    async submitAttendance(req, res) {
        const { userId, name, time } = req.body;
        const date = new Date().toISOString().split('T')[0]; // Get current date in YYYY-MM-DD format

        const attendanceRecord = new this.Attendance({
            userId,
            name,
            time,
            date
        });

        try {
            await attendanceRecord.save();
            res.redirect('/attendance');
        } catch (error) {
            res.status(500).send('Error saving attendance record');
        }
    }
}

module.exports = AttendanceController;