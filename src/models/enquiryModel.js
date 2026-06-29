const mongoose = require('mongoose');

const enquirySchema = new mongoose.Schema(
	{
		user_id: { type: mongoose.Types.ObjectId, ref: 'User' },
		name: { type: String, required: [true, '{PATH} is required'] },
		phone_number: { type: Number, required: [true, '{PATH} is required'] },
		email: { type: String, default: '' },
		message: { type: String, required: [true, '{PATH} is required'] },

		status: { type: String, default: 'pending', enum: ['pending', 'rejected', 'contacted'] },
		is_deleted: { type: Boolean, default: false },
	},
	{
		timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' },
		collection: 'enquiry',
	}
)

const Enquiry = mongoose.model('Enquiry', enquirySchema);
module.exports = Enquiry;