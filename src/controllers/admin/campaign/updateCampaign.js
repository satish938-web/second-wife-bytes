const { isValidObjectId } = require("mongoose");
const { ApiError } = require("../../../errorHandler/apiErrorHandler");
const imageUpload = require("../../../utils/imageUplaod");
const Niche = require("../../../models/nicheModel");
const Country = require("../../../models/countryModel");
const State = require("../../../models/stateModel");
const City = require("../../../models/cityModel");
const Campaign = require("../../../models/campaignModel");
const CampaignType = require("../../../models/campaignTypeModel");

let statusEnum = ['active', 'inactive', 'pending', 'verified', 'rejected'];

const updateCampaign = async (req, res, next) => {

  imageUpload(req, res, async (error) => {
    try {
      if (error) throw new ApiError(error, 400);

      let { id, title, link, slug, description, brand_name, cpm, cpm_unit, niche_id, campaign_type_id, registration_start_date, registration_end_date, campaign_duration, min_follower, max_follower, min_age, max_age, gender, country_id, state_id, city_id, status } = req.body;

      if (!id) throw new ApiError('id is required', 400);
      if (!isValidObjectId(id)) throw new ApiError('invalid id format', 400);
      let campaign = await Campaign.findById(id);
      if (!campaign) throw new ApiError('campaign does not exist', 404);

      if (title) campaign.title = title;
      if (link) campaign.link = link;
      if (slug) campaign.slug = slug;
      if (description) campaign.description = description;
      if (brand_name) campaign.brand_name = brand_name;
      if (cpm) {
        if (isNaN(cpm)) throw new ApiError('cpm should be number', 400);
        if (cpm) campaign.cpm = cpm;
      }
      if (cpm_unit) campaign.cpm_unit = cpm_unit;
      if (niche_id) {
        if (!isValidObjectId(niche_id)) throw new ApiError('invalid niche id format', 400);
        let niche = await Niche.findById(niche_id)
        if (!niche) throw new ApiError('niche does not exist with this id', 400);
        campaign.niche_id = niche_id;
      }
      if (campaign_type_id) {
        if (!isValidObjectId(campaign_type_id)) throw new ApiError('invalid niche id format', 400);
        let campaignType = await CampaignType.findById(campaign_type_id)
        if (!campaignType) throw new ApiError('campaign type does not exist with this id', 400);
        campaign.campaign_type_id = campaign_type_id;
      }
      if (registration_start_date) campaign.registration_start_date = registration_start_date;
      if (registration_end_date) campaign.registration_end_date = registration_end_date;
      if (campaign_duration) {
        if (isNaN(campaign_duration)) throw new ApiError('campaign duration should be number', 400);
        campaign.campaign_duration = campaign_duration;
      }
      if (min_follower) {
        if (isNaN(min_follower)) throw new ApiError('mininum follower should be number', 400);
        campaign.min_follower = min_follower;
      }
      if (max_follower) {
        if (isNaN(max_follower)) throw new ApiError('maximun follower should be number', 400);
        if (Number(max_follower) < Number(min_follower)) throw new ApiError('maximun follower should be greater than minimum follower', 400);
        campaign.max_follower = max_follower;
      }
      if (min_age) {
        if (isNaN(min_age)) throw new ApiError('mininum age should be number', 400);
        campaign.min_age = min_age;
      }
      if (max_age) {
        if (isNaN(max_age)) throw new ApiError('maximun age should be number', 400);
        if (Number(max_age) < Number(min_age)) throw new ApiError('maximun age should be greater than minimum age', 400);
        campaign.max_age = max_age;
      }
      if (gender) campaign.gender = gender;
      
      if (country_id) {
        if (!isValidObjectId(country_id)) throw new ApiError('invalid country id format', 400);
        let country = await Country.findById(country_id)
        if (!country) throw new ApiError('country does not exist', 404);
        campaign.country_id = country_id;
      } 
      if (state_id) {
        if (!isValidObjectId(state_id)) throw new ApiError('invalid state id format', 400);
        let state = await State.findById(state_id)
        if (!state) throw new ApiError('state does not exist', 404);
        campaign.state_id = state_id;
      } 
      if (city_id) {
        if (!isValidObjectId(city_id)) throw new ApiError('invalid city id format', 400);
        let city = await City.findById(city_id)
        if (!city) throw new ApiError('city does not exist', 404);
        campaign.city_id = city_id;
      } 

      let image;
      if (req.files.image) image = "image/" + req.files?.image?.[0]?.filename;

      if (status) {
        if (!statusEnum.includes(status)) throw new ApiError('provide valid status field', 400);
        campaign.status = status;
      }

      await campaign.save();
      res.status(201).json({ status: true, message: 'campaign updated' });

    } catch (error) {
      next(error);
    }
  })
}

module.exports = updateCampaign;