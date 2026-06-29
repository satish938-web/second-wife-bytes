const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema(
  {
    user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: [true, `{PATH} is required`] },
    title: { type: String, required: [true, '{PATH} is required'], },
    description: { type: String, required: [true, '{PATH} is required'], },
    for: { type: String, default: null, },
    image: { type: String, default: null },
    module: { type: String, default: null },
    link: { type: String, default: null },

    status: { type: String, enum: ['active', 'inactive'], default: 'active', },
    is_deleted: { type: Boolean, default: false },
  },
  {
    timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' },
    collection: 'notification',
  }
)

const Notification = mongoose.model('Notification', notificationSchema);
module.exports = Notification;