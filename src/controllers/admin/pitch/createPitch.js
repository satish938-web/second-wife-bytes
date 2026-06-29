const { isValidObjectId } = require("mongoose");
const { ApiError } = require("../../../errorHandler/apiErrorHandler");
const User = require("../../../models/userModel");
const Campaign = require("../../../models/campaignModel");
const Pitch = require("../../../models/pitchModel");

const createPitch = async (req, res, next) => {

  try {
    let { user_id, campaign_id, campaign_details } = req.body;

    if (user_id) {
      if (!isValidObjectId(user_id)) throw new ApiError('invalid user id format', 400);
      let user = await User.findById(user_id);
      if (!user) throw new ApiError('user does not exist', 404);
    } else throw new ApiError('user id is required', 400);

    if (campaign_id) {
      if (!isValidObjectId(campaign_id)) throw new ApiError('invalid campaign id format', 400);
      let campaign = await Campaign.findById(campaign_id);
      if (!campaign) throw new ApiError('campaign does not exist', 404);
    } else throw new ApiError('campaign id is required', 400);

    if (Object.keys(campaign_details).length === 0) throw new ApiError('campaign_details is required', 400);

    let existingRecord = await Pitch.findOne({ user_id, campaign_id });
    if (existingRecord) throw new ApiError('pitch already exist', 400);

    await Pitch.create({ user_id, campaign_id, campaign_details });
    res.status(201).json({ status: true, message: 'pitch created' });

  } catch (error) {
    next(error);
  }
}

module.exports = createPitch;