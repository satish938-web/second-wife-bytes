const { isValidObjectId } = require("mongoose");
const { ApiError } = require("../../../errorHandler/apiErrorHandler");
const CampaignType = require("../../../models/campaignTypeModel");

const deleteCampaignType = async (req, res, next) => {
	try {

		let { id } = req.params;
		if (!id) throw new ApiError('id is required', 400);
		if (!isValidObjectId(id)) throw new ApiError('invalid id format', 400);

		let campaignType = await CampaignType.findById(id);
		if (!campaignType) throw new ApiError('campaign type does not exist', 404);
		if (campaignType.is_deleted === true) throw new ApiError('campaign type does not exist', 400);

		campaignType.is_deleted = true
		await campaignType.save()
		res.status(200).json({ status: true, message: 'campaign type deleted successfully' });
	} catch (error) {
		next(error);
	}
}

module.exports = deleteCampaignType;