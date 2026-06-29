const { isValidObjectId } = require("mongoose");
const { ApiError } = require("../../../errorHandler/apiErrorHandler");
const Campaign = require("../../../models/campaignModel");

const deleteCampaign = async (req, res, next) => {
	try {

		let { id } = req.params;
		if (!id) throw new ApiError('id is required', 400);
		if (!isValidObjectId(id)) throw new ApiError('invalid id format', 400);

		let campaign = await Campaign.findById(id);
		if (!campaign) throw new ApiError('campaign type does not exist', 404);
		if (campaign.is_deleted === true) throw new ApiError('campaign type does not exist', 400);

		campaign.is_deleted = true
		await campaign.save()
		res.status(200).json({ status: true, message: 'campaign deleted successfully' });
	} catch (error) {
		next(error);
	}
}

module.exports = deleteCampaign;