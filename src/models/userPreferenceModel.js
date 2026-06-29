const mongoose = require("mongoose");

const userPreferenceSchema = new mongoose.Schema(
  {
    user_id: { type: mongoose.Types.ObjectId, ref: 'User', required: [true, '{PATH} is required'] },
    niche_id: { type: [mongoose.Types.ObjectId], ref: 'Niche', default: [] },
    country_id: { type: [mongoose.Types.ObjectId], ref: 'Country', default: [] },
    city_id: { type: [mongoose.Types.ObjectId], ref: 'City', default: [] },
    campaign_type_id: { type: [mongoose.Types.ObjectId], ref: 'CampaignType', default: [] },
    gender: { type: [String], default: [] },
    min_follower: { type: Number, default: null },
    max_follower: { type: Number, default: null },
    min_budget: { type: Number, default: null },
    max_budget: { type: Number, default: null },
    min_cpm: { type: Number, default: null },
    max_cpm: { type: Number, default: null },
    
    all_notification: { type: Boolean, default: true },
    new_campaign_notification: { type: Boolean, default: true },
    prefered_email: { type: String, default: '' },

    status: { type: String, default: 'active', enum: ['active', 'inactive'] },
    is_deleted: { type: Boolean, default: false },
  },
  {
    timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' },
    collection: 'user_preference',
  }
)

const UserPreference = mongoose.model('UserPreference', userPreferenceSchema);
module.exports = UserPreference;