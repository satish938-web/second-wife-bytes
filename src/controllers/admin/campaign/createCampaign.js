const { isValidObjectId } = require("mongoose");
const { ApiError } = require("../../../errorHandler/apiErrorHandler");
const imageUpload = require("../../../utils/imageUplaod");
const Niche = require("../../../models/nicheModel");
const Country = require("../../../models/countryModel");
const State = require("../../../models/stateModel");
const City = require("../../../models/cityModel");
const Campaign = require("../../../models/campaignModel");
const CampaignType = require("../../../models/campaignTypeModel");
const UserPreference = require("../../../models/userPreferenceModel");
const Notification = require("../../../models/notificationModel");
const sendEmail = require("../../../utils/sendEmail");

const createCampaign = async (req, res, next) => {

  imageUpload(req, res, async (error) => {
    try {
      if (error) throw new ApiError(error, 400);

      let { title, link, slug, description, brand_name, cpm, cpm_unit, niche_id, campaign_type_id, registration_start_date, registration_end_date, campaign_duration, min_follower, max_follower, min_age, max_age, gender, country_id, state_id, city_id } = req.body;
      if (!title) throw new ApiError('title is required', 400);
      if (!slug) throw new ApiError('slug is required', 400);
      if (!description) throw new ApiError('description is required', 400);
      if (cpm) {
        if (isNaN(cpm)) throw new ApiError('cpm should be number', 400);
      } else throw new ApiError('cpm is required', 400);
      if (!cpm_unit) throw new ApiError('cpm unit is required', 400);
      if (niche_id) {
        if (!isValidObjectId(niche_id)) throw new ApiError('invalid niche id format', 400);
        let niche = await Niche.findById(niche_id)
        if (!niche) throw new ApiError('niche does not exist with this id', 400);
      } else throw new ApiError('niche id is required', 400);
      if (campaign_type_id) {
        if (!isValidObjectId(campaign_type_id)) throw new ApiError('invalid niche id format', 400);
        let campaignType = await CampaignType.findById(campaign_type_id)
        if (!campaignType) throw new ApiError('campaign type does not exist with this id', 400);
      } else throw new ApiError('campaign type id is required', 400);
      if (!registration_start_date) throw new ApiError('registration start date is required', 400);
      if (!registration_end_date) throw new ApiError('registration end date is required', 400);
      if (campaign_duration) {
        if (isNaN(campaign_duration)) throw new ApiError('campaign duration should be number', 400);
      } else throw new ApiError('campaign duration is required', 400);
      if (min_follower) {
        if (isNaN(min_follower)) throw new ApiError('mininum follower should be number', 400);
      } else throw new ApiError('mininum follower is required', 400);
      if (max_follower) {
        if (isNaN(max_follower)) throw new ApiError('maximun follower should be number', 400);
        if (Number(max_follower) < Number(min_follower)) throw new ApiError('maximun follower should be greater than minimum follower', 400);
      } else throw new ApiError('maximun follower is required', 400);
      if (min_age) {
        if (isNaN(min_age)) throw new ApiError('mininum age should be number', 400);
      } else throw new ApiError('mininum age is required', 400);
      if (max_age) {
        if (isNaN(max_age)) throw new ApiError('maximun age should be number', 400);
        if (Number(max_age) < Number(min_age)) throw new ApiError('maximun age should be greater than minimum age', 400);
      } else throw new ApiError('maximun age is required', 400);
      if (!gender) throw new ApiError('gender is required', 400);

      if (country_id) {
        if (!isValidObjectId(country_id)) throw new ApiError('invalid country id format', 400);
        let country = await Country.findById(country_id)
        if (!country) throw new ApiError('country does not exist', 404);
      } else throw new ApiError('country id is required', 400);

      if (state_id) {
        if (!isValidObjectId(state_id)) throw new ApiError('invalid state id format', 400);
        let state = await State.findById(state_id)
        if (!state) throw new ApiError('state does not exist', 404);
      } else throw new ApiError('state id is required', 400);

      if (city_id) {
        if (!isValidObjectId(city_id)) throw new ApiError('invalid city id format', 400);
        let city = await City.findById(city_id)
        if (!city) throw new ApiError('city does not exist', 404);
      } else throw new ApiError('city id is required', 400);

      let image;
      if (req.files.image) image = "image/" + req.files?.image?.[0]?.filename;

      await Campaign.create({ image, title, link, slug, description, brand_name, cpm, cpm_unit, niche_id, campaign_type_id, registration_start_date, registration_end_date, campaign_duration, min_follower, max_follower, min_age, max_age, gender, country_id, state_id, city_id });
      
      res.status(201).json({ status: true, message: 'campaign type created' });
      
      let userPreferences = await UserPreference.find({ new_campaign_notification: true }).populate('user_id').lean()
      for (let i = 0; i < userPreferences.length; i++) {
        const preference = userPreferences[i];
        await Notification.create({
          user_id: preference.user_id._id,
          title: `New campaign is added`,
          description: `New campaign is added`,
          module: 'campaign',
        })
  
        let to = preference.user_id.email;
        let subject = 'sw - New Campaign'
        let text = `New campaign is added`;
        await sendEmail(to, subject, text)
      }

    } catch (error) {
      next(error);
    }
  })
}

module.exports = createCampaign;