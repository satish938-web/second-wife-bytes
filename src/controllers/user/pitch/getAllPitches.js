const { ApiError } = require("../../../errorHandler/apiErrorHandler");
const { ObjectId } = require('bson');
const Pitch = require("../../../models/pitchModel");

const getAllPitches = async (req, res, next) => {

	try {
		let { page, limit, search } = req.query;
		page = page ? parseInt(page) : 1;
		limit = limit ? parseInt(limit) : 100;

		let conditionObj = { is_deleted: false,  user_id: new ObjectId(req.user._id) };
		// if (search) {
		// 	conditionObj['$or'] = [
		// 		{ name: new RegExp(search, 'i') },
		// 	]
		// }

		let aggregateData = await Pitch.aggregate([
			{ $match: conditionObj },
			{ $sort: { created_at: 1 } },
			{
				$lookup: {
					from: 'campaign',
					localField: 'campaign_id',
					foreignField: '_id',
					as: 'campaign',
				}
			},
			{ $unwind: { path: "$campaign", preserveNullAndEmptyArrays: true } },
			{
				$facet: {
					data: [{ $skip: (page * limit) - limit }, { $limit: limit }],
					total_data: [{ $count: 'total_data' },]
				}
			},
			{
				$addFields: {
					total_data: { $first: "$total_data.total_data" },
				}
			},
			{
				$project: {
					data: 1,
					meta_data: {
						current_page: { $literal: page },
						data_limit: { $literal: limit },
						total_data: { $ifNull: ["$total_data", 0] },
						total_pages: { $ifNull: [{ $ceil: { $divide: ["$total_data", limit] } }, 0] },
					},
				}
			}
		])

		let { data = [], meta_data = {} } = aggregateData[0];

		res.status(200).json({
			status: true,
			message: 'all pitches listing',
			data,
			meta_data,
		});

	} catch (error) {
		next(error);
	}
}

module.exports = getAllPitches;