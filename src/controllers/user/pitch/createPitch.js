const { isValidObjectId } = require("mongoose");
const { ApiError } = require("../../../errorHandler/apiErrorHandler");
const User = require("../../../models/userModel");
const Campaign = require("../../../models/campaignModel");
const Pitch = require("../../../models/pitchModel");

const createPitch = async (req, res, next) => {

  try {
    let { campaign_id } = req.body;
    let user_id = req.user._id;

    let campaign
    if (campaign_id) {
      if (!isValidObjectId(campaign_id)) throw new ApiError('invalid campaign id format', 400);
      campaign = await Campaign.findById(campaign_id);
      if (!campaign) throw new ApiError('campaign does not exist', 404);
    } else throw new ApiError('campaign id is required', 400);

    let existingRecord = await Pitch.findOne({ user_id, campaign_id });
    if (existingRecord) throw new ApiError('pitch already exist', 400);

    await Pitch.create({ user_id, campaign_id, campaign_details: campaign });
    res.status(201).json({ status: true, message: 'participated in pitch successfully' });

  } catch (error) {
    next(error);
  }
}

module.exports = createPitch;