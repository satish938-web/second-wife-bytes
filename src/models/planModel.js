const mongoose = require('mongoose');

const planSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, '{PATH} is required'], unique: true },
    heading: { type: String, default: '' },
    description: { type: String, required: [true, '{PATH} is required'] },
    price: { type: Number, required: [true, '{PATH} is required'] },
    trial_period: { type: Number, default: 0 },
    stripe_price_id: { type: String, required: [true, '{PATH} is required'], unique: true },
    stripe_product_id: { type: String, required: [true, '{PATH} is required'], unique: true },

    status: { type: String, default: 'active', enum: ['active', 'inactive'] },
    is_deleted: { type: Boolean, default: false },
  },
  {
    timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' },
    collection: 'plan',
  }
);

const Plan = mongoose.model('Plan', planSchema);
module.exports = Plan;