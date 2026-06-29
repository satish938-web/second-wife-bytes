const Campaign = require("../../../models/campaignModel");

const getAllCampaignSlug = async (req, res, next) => {

	try {
		let conditionObj = { is_deleted: false, $and: [{ $or: [{ status: 'active' }, { status: 'verified' }] }] };

		let aggregateData = await Campaign.aggregate([
			{ $match: conditionObj },
			{
				$project: {
					slug: 1,
				}
			}
		])

		res.status(200).json({
			status: true,
			message: 'all campaigns slug listing',
			data: aggregateData,
		});

	} catch (error) {
		next(error);
	}
}

module.exports = getAllCampaignSlug;