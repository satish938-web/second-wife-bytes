const mongoose = require('mongoose');

const pitchSchema = new mongoose.Schema(
  {
    user_id: { type: mongoose.Types.ObjectId, ref: 'User', required: [true, '{PATH} is required'] },
    campaign_id: { type: mongoose.Types.ObjectId, ref: 'Campaign', required: [true, '{PATH} is required'] },
    campaign_details: { type: Object, required: [true, '{PATH} is required'] },

    status: { type: String, default: 'pending', enum: ['pending', 'accepted', 'rejected', 'closed'] },
    is_deleted: { type: Boolean, default: false },
  },
  {
    timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' },
    collection: 'pitch',
  }
)

const Pitch = mongoose.model('Pitch', pitchSchema);
module.exports = Pitch;