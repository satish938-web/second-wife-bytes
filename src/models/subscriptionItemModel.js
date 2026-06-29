const mongoose = require('mongoose');

const subscriptionItemSchema = new mongoose.Schema(
  {
    subscription_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Subscription', required: [true, `{PATH} is required`] },
    user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
    plan_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Plan', default: null },
    status: { type: String, enum: ['active', 'inactive', 'canceled', 'past_due', 'trialing'], default: 'inactive', },
    subscription_start_date: { type: Date },
    subscription_end_date: { type: Date },
  },
  {
    timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' },
    collection: 'subscription_item',
  }
)

const SubscriptionItem = mongoose.model('SubscriptionItem', subscriptionItemSchema);
module.exports = SubscriptionItem;