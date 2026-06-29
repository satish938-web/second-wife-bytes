const mongoose = require('mongoose');

const campaignSchema = new mongoose.Schema(
  {
    image: { type: String, default: '' },
    title: { type: String, required: [true, '{PATH} is required'] },
    link: { type: String, default: '' },
    slug: { type: String, required: [true, '{PATH} is required'] },
    description: { type: String, required: [true, '{PATH} is required'] },
    brand_name: { type: String, default: '' },

    cpm: { type: Number, required: [true, '{PATH} is required'] },
    cpm_unit: { type: String, required: [true, '{PATH} is required'] },
    niche_id: { type: mongoose.Types.ObjectId, ref: 'Niche', required: [true, '{PATH} is required'] },
    campaign_type_id: { type: mongoose.Types.ObjectId, ref: 'CampaignType', required: [true, '{PATH} is required'] },
    registration_start_date: { type: Date, required: [true, '{PATH} is required'] },
    registration_end_date: { type: Date, required: [true, '{PATH} is required'] },
    campaign_duration: { type: Number, required: [true, '{PATH} is required'] },

    min_follower: { type: Number, required: [true, '{PATH} is required'] },
    max_follower: { type: Number, required: [true, '{PATH} is required'] },
    min_age: { type: Number, required: [true, '{PATH} is required'] },
    max_age: { type: Number, required: [true, '{PATH} is required'] },
    gender: { type: String, required: [true, '{PATH} is required'] },

    country_id: { type: mongoose.Types.ObjectId, ref: 'Country', required: [true, '{PATH} is required'] },
    state_id: { type: mongoose.Types.ObjectId, ref: 'State', required: [true, '{PATH} is required'] },
    city_id: { type: mongoose.Types.ObjectId, ref: 'City', required: [true, '{PATH} is required'] },

    status: { type: String, default: 'active', enum: ['active', 'inactive', 'pending', 'verified', 'rejected'] },
    is_deleted: { type: Boolean, default: false },
  },
  {
    timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' },
    collection: 'campaign',
  }
)

const Campaign = mongoose.model('Campaign', campaignSchema);
module.exports = Campaign;