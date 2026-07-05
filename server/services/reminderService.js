const Complaint = require("../models/Complaint");
const Notification = require("../models/Notification");
const { createNotification } = require("./notificationService");

// ==========================================
// Check Due Date Notifications
// ==========================================
const checkComplaintReminders = async () => {

    try {

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        // Tomorrow
        const tomorrow = new Date(today);
        tomorrow.setDate(today.getDate() + 1);

        // Day after Tomorrow
        const tomorrowEnd = new Date(tomorrow);
        tomorrowEnd.setDate(tomorrow.getDate() + 1);

        // ==========================================
        // Due Tomorrow Reminder
        // ==========================================

        const reminderComplaints = await Complaint.find({

            dueDate: {
                $gte: tomorrow,
                $lt: tomorrowEnd
            },

            status: {
                $in: ["Pending", "Assigned", "In Progress"]
            }

        });

        for (const complaint of reminderComplaints) {

            const exists = await Notification.findOne({

                user: complaint.user,

                complaint: complaint._id,

                type: "Reminder"

            });

            if (!exists) {

                await createNotification({

                    user: complaint.user,

                    complaint: complaint._id,

                    title: "Complaint Reminder",

                    message: "Your complaint is due tomorrow.",

                    type: "Reminder"

                });

            }

        }

        // ==========================================
        // Overdue Complaints
        // ==========================================

        const overdueComplaints = await Complaint.find({

            dueDate: {
                $lt: today
            },

            status: {
                $in: ["Pending", "Assigned", "In Progress"]
            }

        });

        for (const complaint of overdueComplaints) {

            const exists = await Notification.findOne({

                user: complaint.user,

                complaint: complaint._id,

                type: "Overdue"

            });

            if (!exists) {

                await createNotification({

                    user: complaint.user,

                    complaint: complaint._id,

                    title: "Overdue Complaint",

                    message: "Your complaint has crossed its due date.",

                    type: "Overdue"

                });

            }

        }

        console.log("====================================");
        console.log("✅ Complaint Reminder Check Completed");
        console.log("====================================");

    } catch (error) {

        console.error("Reminder Service Error:", error.message);

    }

};

module.exports = {
    checkComplaintReminders
};