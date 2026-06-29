const { ApiError } = require("../../../errorHandler/apiErrorHandler");
const { ObjectId } = require('bson');
const Campaign = require("../../../models/campaignModel");
const UserPreference = require("../../../models/userPreferenceModel");

const getAllCampaigns = async (req, res, next) => {

	try {
		let { page, limit, search } = req.query;
		page = page ? parseInt(page) : 1;
		limit = limit ? parseInt(limit) : 100;

		const userId = req.user._id;
		const userPreferences = await UserPreference.findOne({ user_id: userId });

		let conditionObj = { is_deleted: false, $and: [{ $or: [{ status: 'active' }, { status: 'verified' }] }] };
		let { min_cpm, max_cpm, niche_id, registration_start_date, registration_end_date, campaign_duration, min_follower, max_follower, min_age, max_age, gender, country_id, state_id, city_id, } = req.body;

		// if (cpm) conditionObj.cpm = Number(cpm);
		if (campaign_duration) conditionObj.campaign_duration = Number(campaign_duration);

		if (gender) {
			let idArr = [];
			gender = gender.split(",").map(id => idArr.push({ gender: id }));
			conditionObj['$and'].push({ $or: idArr });
		}

		if (niche_id) {
			let idArr = [];
			niche_id = niche_id.split(",").map(id => idArr.push({ niche_id: new ObjectId(id) }));
			conditionObj['$and'].push({ $or: idArr });
		}

		if (registration_start_date || max_follower) {
			if (registration_start_date) {
				conditionObj.registration_start_date = {};
				conditionObj.registration_start_date["$gte"] = new Date(registration_start_date)
			}
			if (registration_end_date) {
				conditionObj.registration_end_date = {};
				conditionObj.registration_end_date["$lte"] = new Date(registration_end_date)
			}
		}

		if (min_cpm || max_cpm) {
			if (min_cpm) {
				conditionObj.cpm = {};
				conditionObj.cpm["$gte"] = Number(min_cpm)
			}
			if (max_cpm) {
				conditionObj.cpm = {};
				conditionObj.cpm["$lte"] = Number(max_cpm)
			}
		}

		if (min_age || max_age) {
			if (min_age) {
				conditionObj.min_age = {};
				conditionObj.min_age["$gte"] = Number(min_age)
			}
			if (max_age) {
				conditionObj.max_age = {};
				conditionObj.max_age["$lte"] = Number(max_age)
			}
		}

		if (min_age || max_age) {
			if (min_age) {
				conditionObj.min_age = {};
				conditionObj.min_age["$gte"] = Number(min_age)
			}
			if (max_age) {
				conditionObj.max_age = {};
				conditionObj.max_age["$lte"] = Number(max_age)
			}
		}

		if (country_id) {
			let idArr = [];
			country_id = country_id.split(",").map(id => idArr.push({ country_id: new ObjectId(id) }));
			conditionObj['$and'].push({ $or: idArr });
		}

		if (state_id) {
			let idArr = [];
			state_id = state_id.split(",").map(id => idArr.push({ state_id: new ObjectId(id) }));
			conditionObj['$and'].push({ $or: idArr });
		}

		if (city_id) {
			let idArr = [];
			city_id = city_id.split(",").map(id => idArr.push({ city_id: new ObjectId(id) }));
			conditionObj['$and'].push({ $or: idArr });
		}

		if (search) {
			conditionObj['$or'] = [
				{ title: new RegExp(search, 'i') },
				{ brand_name: new RegExp(search, 'i') },
			]
		}

		let pipeline = [
			{ $match: conditionObj },
			{ $sort: { created_at: 1 } },
			{
				$addFields: {
					score: {
						$add: [
							{
								$cond: {
									if: { $in: ['$niche_id', userPreferences.niche_id] },
									then: 10,
									else: 0,
								},
							},
							{
								$cond: {
									if: { $in: ['$country_id', userPreferences.country_id] },
									then: 10,
									else: 0,
								},
							},
							{
								$cond: {
									if: { $in: ['$city_id', userPreferences.city_id] },
									then: 10,
									else: 0,
								},
							},
							{
								$cond: {
									if: { $in: ['$campaign_type_id', userPreferences.campaign_type_id] },
									then: 10,
									else: 0,
								},
							},
							{
								$cond: {
									if: { $in: [userPreferences.gender[0], ['$gender']] },
									then: 10,
									else: 0,
								},
							},
							{
								$cond: {
									if: { $gte: ['$min_follower', userPreferences.min_follower] },
									then: 10,
									else: 0,
								},
							},
							{
								$cond: {
									if: { $lte: ['$max_follower', userPreferences.max_follower] },
									then: 10,
									else: 0,
								},
							},
							{
								$cond: {
									if: { $gte: ['$cpm', userPreferences.min_cpm] },
									then: 10,
									else: 0,
								},
							},
							{
								$cond: {
									if: { $lte: ['$cpm', userPreferences.max_cpm] },
									then: 10,
									else: 0,
								},
							},
						],
					},
				},
			},
			{ $sort: { score: -1 } },
			{
				$lookup: {
					from: 'niche',
					localField: 'niche_id',
					foreignField: '_id',
					as: 'niche',
				}
			},
			{ $unwind: { path: "$niche", preserveNullAndEmptyArrays: true } },
			{
				$lookup: {
					from: 'campaign_type',
					localField: 'campaign_type_id',
					foreignField: '_id',
					as: 'campaign_type',
				}
			},
			{ $unwind: { path: "$campaign_type", preserveNullAndEmptyArrays: true } },
			{
				$lookup: {
					from: 'country',
					localField: 'country_id',
					foreignField: '_id',
					as: 'country',
				}
			},
			{ $unwind: { path: "$country", preserveNullAndEmptyArrays: true } },
			{
				$lookup: {
					from: 'state',
					localField: 'state_id',
					foreignField: '_id',
					as: 'state',
				}
			},
			{ $unwind: { path: "$state", preserveNullAndEmptyArrays: true } },
			{
				$lookup: {
					from: 'city',
					localField: 'city_id',
					foreignField: '_id',
					as: 'city',
				}
			},
			{ $unwind: { path: "$city", preserveNullAndEmptyArrays: true } },
			{
				$facet: {
					data: [{ $skip: (page * limit) - limit }, { $limit: limit }],
					total_data: [{ $count: 'total_data' },]
				}
			},
			{
				$addFields: {
					total_data: { $first: "$total_data.total_data" },
				}
			},
			{
				$project: {
					data: 1,
					meta_data: {
						current_page: { $literal: page },
						data_limit: { $literal: limit },
						total_data: { $ifNull: ["$total_data", 0] },
						total_pages: { $ifNull: [{ $ceil: { $divide: ["$total_data", limit] } }, 0] },
					},
				}
			}
		]

		let dashboardConditionObj = { is_deleted: false };
		let dashboardPipeline = {};

		dashboardPipeline = [
			{ $match: dashboardConditionObj },
			{
				$facet: {
					total_campaign: [
						{ $match: dashboardConditionObj },
						{ $count: "count" },
					],
					active_campaign: [
						{ $match: { status: "active" } },
						{ $count: "count" },
					],
					inactive_campaign: [
						{ $match: { status: "inactive" } },
						{ $count: "count" },
					],
					upcoming_campaign: [
						{ $match: { registration_start_date: { $gte: new Date() } } },
						{ $count: "count" },
					],
					completed_campaign: [
						{ $match: { registration_end_date: { $gte: new Date() } } },
						{ $count: "count" },
					],
				},
			},
		];

		let aggregateData = await Campaign.aggregate(pipeline)
		let { data = [], meta_data = {} } = aggregateData[0];

		let campaignData = await Campaign.aggregate(dashboardPipeline)
		let { total_campaign = [], active_campaign = [], inactive_campaign = [], upcoming_campaign = [], completed_campaign = [] } = campaignData[0]

		total_campaign = total_campaign?.[0]?.count || 0;
		active_campaign = active_campaign?.[0]?.count || 0;
		inactive_campaign = inactive_campaign?.[0]?.count || 0;
		upcoming_campaign = upcoming_campaign?.[0]?.count || 0;
		completed_campaign = completed_campaign?.[0]?.count || 0;

		res.status(200).json({
			conditionObj,
			status: true,
			message: 'all campaigns listing',
			data,
			meta_data,
			total_campaign,
			active_campaign,
			inactive_campaign,
			upcoming_campaign,
			completed_campaign
		});

	} catch (error) {
		next(error);
	}
}

module.exports = getAllCampaigns;