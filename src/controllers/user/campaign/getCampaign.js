const { isValidObjectId } = require("mongoose");
const { ApiError } = require("../../../errorHandler/apiErrorHandler");
const Campaign = require("../../../models/campaignModel");
const Pitch = require("../../../models/pitchModel");

const getCampaign = async (req, res, next) => {
  try {

    let { id } = req.params;
    if (!id) throw new ApiError('id is required', 400);

    let campaign;
    if (!isValidObjectId(id)) {
      campaign = await Campaign.findOne({ slug: id }).populate('niche_id country_id state_id city_id', '-location -__v -updated_at -status -is_deleted').lean()
    } else {
      campaign = await Campaign.findById(id).populate('niche_id country_id state_id city_id', '-location -__v -updated_at -status -is_deleted').lean()
    }

    let pitch = await Pitch.findOne({ user_id: req.user._id, campaign_id: campaign._id })
    if(pitch) campaign.is_participated = true
    else campaign.is_participated = false;

    if (!campaign) throw new ApiError('campaign does not exist', 404);
    if (campaign.is_deleted === true) throw new ApiError('campaign does not exist', 400);

    res.status(200).json({ status: true, message: 'campaign detail', data: campaign });
  } catch (error) {
    next(error)
  }
}

module.exports = getCampaign;