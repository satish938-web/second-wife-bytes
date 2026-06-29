const mongoose = require('mongoose');

const campaignTypeSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, '{PATH} is required'] },
    image: { type: String, default: '' },
    description: { type: String, default: '' },
    priority: { type: Number, required: [true, '{PATH} is required'] },

    status: { type: String, default: 'active', enum: ['active', 'inactive'] },
    is_deleted: { type: Boolean, default: false },
  },
  {
    timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' },
    collection: 'campaign_type',
  }
)

const CampaignType = mongoose.model('CampaignType', campaignTypeSchema);
module.exports = CampaignType;