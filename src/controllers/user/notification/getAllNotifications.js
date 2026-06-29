const Notification = require("../../../models/notificationModel");

const getAllNotifications = async (req, res, next) => {
  try {

    let conditionObj = { is_deleted: false, user_id: req.user._id };
    let notification = await Notification.find(conditionObj).sort({ created_at: -1 }).lean()

    res.status(200).json({
      status: true,
      message: 'notification data',
      data: notification,
    });
  } catch (error) {
    next(error);
  }
}

module.exports = getAllNotifications;