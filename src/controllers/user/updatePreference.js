const { isValidObjectId } = require("mongoose");
const { ApiError } = require("../../errorHandler/apiErrorHandler");
const UserPreference = require("../../models/userPreferenceModel");
const Niche = require("../../models/nicheModel");
const Country = require("../../models/countryModel");
const City = require("../../models/cityModel");
const CampaignType = require("../../models/campaignTypeModel");

const updatePreference = async (req, res, next) => {
	try {

		let { niche_id, country_id, city_id, gender, campaign_type_id, min_follower, max_follower, min_budget, max_budget, min_cpm, max_cpm, all_notification, new_campaign_notification, prefered_email } = req.body;

		let user_id = req.user._id;
		let preferece = await UserPreference.findOne({ user_id });
		if (!preferece) preferece = await UserPreference.create({ user_id, prefered_email: req.user.email });

		if (niche_id != undefined) {
			let nichidsArr = niche_id ? niche_id.split(',') : [];
			for (let i = 0; i < nichidsArr.length; i++) {
				if (!isValidObjectId(nichidsArr[i])) throw new ApiError('invalid niche id format', 400)
				let niche = await Niche.findById(nichidsArr[i])
				if (!niche) throw new ApiError(`no niche found with this id: ${nichidsArr[i]}`, 400)
			}
			preferece.niche_id = nichidsArr;
		}

		if (country_id != undefined) {
			let countryidsArr = country_id ? country_id.split(',') : [];
			for (let i = 0; i < countryidsArr.length; i++) {
				if (!isValidObjectId(countryidsArr[i])) throw new ApiError('invalid country id format', 400)
				let country = await Country.findById(countryidsArr[i])
				if (!country) throw new ApiError(`no country found with this id: ${countryidsArr[i]}`, 400)
			}
			preferece.country_id = countryidsArr;
		}

		if (city_id != undefined) {
			let cityids = city_id ? city_id.split(',') : [];
			for (let i = 0; i < cityids.length; i++) {
				if (!isValidObjectId(cityids[i])) throw new ApiError('invalid city id format', 400)
				let city = await City.findById(cityids[i])
				if (!city) throw new ApiError(`no city found with this id: ${cityids[i]}`, 400)
			}
			preferece.city_id = cityids;
		}

		if (campaign_type_id != undefined) {
			let typeids = campaign_type_id ? campaign_type_id.split(',') : [];
			for (let i = 0; i < typeids.length; i++) {
				if (!isValidObjectId(typeids[i])) throw new ApiError('invalid type id format', 400)
				let type = await CampaignType.findById(typeids[i])
				if (!type) throw new ApiError(`no type found with this id: ${typeids[i]}`, 400)
			}
			preferece.campaign_type_id = typeids;
		}

		if (gender != undefined) {
			let genderids = gender ? gender.split(',') : [];
			let genderEnum = ['male', 'female', 'other']
			for (let i = 0; i < genderids.length; i++) {
				if (!genderEnum.includes(genderids[i])) throw new ApiError(`invalid gender value: ${genderids[i]}`, 400)
			}
			preferece.gender = genderids;
		}

		if (min_follower) {
			if (isNaN(min_follower)) throw new ApiError('invalid minimum follower number format', 400);
			preferece.min_follower = min_follower;
		}
		if (max_follower) {
			if (isNaN(max_follower)) throw new ApiError('invalid maxinum follower number format', 400);
			preferece.max_follower = max_follower;
		}
		if (min_budget) {
			if (isNaN(min_budget)) throw new ApiError('invalid minimum budget number format', 400);
			preferece.min_budget = min_budget;
		}
		if (max_budget) {
			if (isNaN(max_budget)) throw new ApiError('invalid maxinum budget number format', 400);
			preferece.max_budget = max_budget;
		}
		if (min_cpm) {
			if (isNaN(min_cpm)) throw new ApiError('invalid minimum cpm number format', 400);
			preferece.min_cpm = min_cpm;
		}
		if (max_cpm) {
			if (isNaN(max_cpm)) throw new ApiError('invalid maxinum cpm number format', 400);
			preferece.max_cpm = max_cpm;
		}
		preferece.all_notification = all_notification || true;
		preferece.new_campaign_notification = new_campaign_notification || true;
		preferece.prefered_email = prefered_email || "";

		await preferece.save();
		res.status(200).json({ status: true, message: 'preferece updated', data: { preferece } });
	} catch (error) {
		next(error);
	}
}

module.exports = updatePreference;