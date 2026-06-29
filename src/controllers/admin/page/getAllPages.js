const Page = require("../../../models/pageModel");
const { ApiError } = require('../../../errorHandler/apiErrorHandler')

const getAllPages = async (req, res, next) => {
	try {

		let { page, limit, search } = req.query;
		page = page ? parseInt(page) : 1;
		limit = limit ? parseInt(limit) : 10;

		let conditionObj = { is_deleted: false, status: 'active' };
		if (search) {
			conditionObj['$or'] = [
				{ slug: new RegExp(search, 'i') },
			]
		}

			if (categoryId) filterData.category = new ObjectId(categoryId);

		let aggregateData = await Page.aggregate([
			{ $match: conditionObj },
			{ $sort: { created_at: -1 } },
			{
				$lookup: {
					from: 'page_content',
					localField: 'content_id',
					foreignField: '_id',
					as: 'content',
				}
			},
			{ $unwind: { path: "$content", preserveNullAndEmptyArrays: true } },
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
					data: {
						_id: 1,
						content: {
							title: 1,
							content: 1,
							meta_title: 1,
							meta_description: 1,
							language_id: 1,
						},
						slug: 1,
						content_type: 1,
						cover_image: 1,
						cover_image: 1,
						status: 1,
						is_deleted: 1,
						created_at: 1,
					},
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
			message: 'all pages listing',
			data,
			meta_data,
		});

	} catch (error) {
		next(error);
	}
}

module.exports = getAllPages;