const mongoose = require('mongoose');

const newsSchema = new mongoose.Schema(
	{
		title: { type: String, required: [true, '{PATH} is required'] },

		description: { type: String, required: [true, '{PATH} is required'] },

		image: { type: String, default: '' },

		// Social Media Links
		// social_links: {
		// 	facebook: { type: String, default: '' },
		// 	instagram: { type: String, default: '' },
		// 	twitter: { type: String, default: '' },
		// 	threads: { type: String, default: '' },
		// 	pinterest: { type: String, default: '' },
		// },

		status: {
			type: String,
			default: 'active',
			enum: ['active', 'inactive'],
		},

		is_deleted: { type: Boolean, default: false },
	},
	{
		timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' },
		collection: 'news',
	}
);

const NewsItem = mongoose.model('NewsItem', newsSchema);
module.exports = NewsItem;