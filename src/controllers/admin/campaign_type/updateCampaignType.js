const { isValidObjectId } = require("mongoose");
const { ApiError } = require("../../../errorHandler/apiErrorHandler");
const imageUpload = require("../../../utils/imageUplaod");
const deleteImageHandler = require("../../../utils/deleteImageHandler");
const CampaignType = require("../../../models/campaignTypeModel");

let statusEnum = ['active', 'inactive'];

const updateCampaignType = async (req, res, next) => {

	imageUpload(req, res, async (error) => {
		try {
			if (error) throw new ApiError(error, 400);

			let { id, name, description, status, priority } = req.body;

			if (!id) throw new ApiError('id is required', 400);
			if (!isValidObjectId(id)) throw new ApiError('invalid id format', 400);
			let campaignType = await CampaignType.findById(id);
			if (!campaignType) throw new ApiError('campaign type does not exist', 404);

			if (name) campaignType.name = name;
			if (description) campaignType.description = description;
			if (priority) {
				if (isNaN(Number(priority))) throw new ApiError('invalid priority', 400);
				campaignType.priority = priority;
			}
			if (status) {
				if (!statusEnum.includes(status)) throw new ApiError('provide valid status field', 400);
				campaignType.status = status;
			}

			if (req.files?.image) {
				let oldImage = campaignType.image;
				campaignType.image = "image/" + req.files?.image?.[0]?.filename;

				await campaignType.save();
				deleteImageHandler(oldImage);
				return res.status(200).json({ status: true, message: 'campaign type updated', data: campaignType });
			}

			await campaignType.save();
			res.status(200).json({ status: true, message: 'campaign type updated', data: campaignType });
		} catch (error) {
			next(error)
		}
	})
}

module.exports = updateCampaignType;