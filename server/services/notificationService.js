const Notification = require("../models/Notification");

/**
 * Create a notification
 */
const createNotification = async ({
  user,
  title,
  message,
  type = "System",
  complaint = null,
}) => {
  try {
    const notification = await Notification.create({
      user,
      title,
      message,
      type,
      complaint,
    });

    return notification;
  } catch (error) {
    console.error("Notification Error:", error.message);
    return null;
  }
};

module.exports = {
  createNotification,
};