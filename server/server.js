require("dotenv").config();

const cron = require("node-cron");

const app = require("./app");
const connectDB = require("./config/db");

const { checkComplaintReminders } = require("./services/reminderService");

// ==========================================
// Connect Database
// ==========================================
connectDB();

// ==========================================
// Daily Reminder & Overdue Notification Job
// Runs every day at 9:00 AM
// ==========================================
cron.schedule("0 9 * * *", async () => {

    console.log("----------------------------------");
    console.log("🔔 Running Complaint Reminder Service...");
    console.log("----------------------------------");

    await checkComplaintReminders();

});

// ==========================================
// Start Server
// ==========================================
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {

    console.log("----------------------------------");
    console.log("🚀 Server Started");
    console.log("Port :", PORT);
    console.log("Environment :", process.env.NODE_ENV);
    console.log("----------------------------------");
    console.log("📧 Email Notification Service Ready");
    console.log("🔔 In-App Notification Service Ready");
    console.log("⏰ Reminder Scheduler Ready");
    console.log("----------------------------------");

});