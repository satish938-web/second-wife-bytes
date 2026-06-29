const { ApiError } = require("../../../errorHandler/apiErrorHandler");
const { ObjectId } = require('bson');
const Campaign = require("../../../models/campaignModel");

const getAllCampaigns = async (req, res, next) => {

	try {
		let { page, limit, search } = req.query;
		page = page ? parseInt(page) : 1;
		limit = limit ? parseInt(limit) : 100;

		let conditionObj = { is_deleted: false };
		if (search) {
			conditionObj['$or'] = [
				{ name: new RegExp(search, 'i') },
			]
		}

		let aggregateData = await Campaign.aggregate([
			{ $match: conditionObj },
			{ $sort: { priority: 1 } },
			{
				$lookup: {
					from: 'niche',
					localField: 'niche_id',
					foreignField: '_id',
					as: 'niche',
				}
			},
			{ $unwind: { path: "$niche", preserveNullAndEmptyArrays: true } },
			{
				$lookup: {
					from: 'campaign_type',
					localField: 'campaign_type_id',
					foreignField: '_id',
					as: 'campaign_type',
				}
			},
			{ $unwind: { path: "$campaign_type", preserveNullAndEmptyArrays: true } },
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
			message: 'all campaigns listing',
			data,
			meta_data,
		});

	} catch (error) {
		next(error);
	}
}

module.exports = getAllCampaigns;