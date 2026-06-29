const { isValidObjectId } = require("mongoose");
const { ApiError } = require("../../../errorHandler/apiErrorHandler");
const imageUpload = require("../../../utils/imageUplaod");
const CampaignType = require("../../../models/campaignTypeModel");

const createCampaignType = async (req, res, next) => {

	imageUpload(req, res, async (error) => {
		try {
			if (error) throw new ApiError(error, 400);

			let { name, description, priority } = req.body;
			if (!name) throw new ApiError('name is required', 400);
			if (priority && isNaN(Number(priority))) throw new ApiError('invalid priority', 400);

			let existingRecord = await CampaignType.findOne({ name });
			if (existingRecord) throw new ApiError('campaign type already exist', 400);

			let image;
			if (req.files.image) image = "image/" + req.files?.image?.[0]?.filename;

			await CampaignType.create({ name, image, description, priority });
			res.status(201).json({ status: true, message: 'campaign type created' });

		} catch (error) {
			next(error);
		}
	})
}

module.exports = createCampaignType;