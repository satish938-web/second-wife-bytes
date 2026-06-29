const mongoose = require('mongoose');

const subscriptionSchema = new mongoose.Schema(
  {
    user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: [true, `{PATH} is required`] },
    plan_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Plan', default: null },
    stripe_customer_id: { type: String, default: '' },
    stripe_subscription_id: { type: String, default: '' },
    trial_period: { type: Number, default: 15 },
    status: { type: String, enum: ['active', 'inactive', 'canceled', 'past_due', 'trialing'], default: 'inactive', },
    subscription_start_date: { type: Date },
    subscription_end_date: { type: Date },
  },
  {
    timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' },
    collection: 'subscription',
  }
)

const Subscription = mongoose.model('Subscription', subscriptionSchema);
module.exports = Subscription;