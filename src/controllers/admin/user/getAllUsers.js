const { ApiError } = require("../../../errorHandler/apiErrorHandler");
const { ObjectId } = require('bson');
const User = require("../../../models/userModel");

const getAllUsers = async (req, res, next) => {

  try {
    let { page, limit, search } = req.query;
    page = page ? parseInt(page) : 1;
    limit = limit ? parseInt(limit) : 10;

    let conditionObj = { is_deleted: false, };
    if (search) {
      conditionObj['$or'] = [
        { name: new RegExp(search, 'i') },
      ]
    }

    let aggregateData = await User.aggregate([
      { $match: conditionObj },
      { $sort: { is_suspended: 1, created_at: -1 } },
      {
        $lookup: {
          from: 'subscription',
          localField: '_id',
          foreignField: 'user_id',
          as: 'subscription',
          let: {
            user_id: '$user_id',
          },
          pipeline: [
            {
              $lookup: {
                from: 'subscription_item',
                localField: '_id',
                foreignField: 'user_id',
                as: 'subscription_item',
              }
            },
            { $sort: { 'created_at': -1 } },
          ]
        }
      },
      { $unwind: { path: "$subscription", preserveNullAndEmptyArrays: true } },
      {
        $lookup: {
          from: 'user_preference',
          localField: '_id',
          foreignField: 'user_id',
          as: 'user_preference',
          let: {
            niche_id: '$user_preference.niche_id',
            country_id: '$user_preference.country_id',
            city_id: '$user_preference.city_id',
            campaign_type_id: '$user_preference.campaign_type_id',
          },
          pipeline: [
            {
              $lookup: {
                from: 'niche',
                localField: 'niche_id',
                foreignField: '_id',
                as: 'niche',
              }
            },
            {
              $lookup: {
                from: 'country',
                localField: 'country_id',
                foreignField: '_id',
                as: 'country',
              }
            },
            {
              $lookup: {
                from: 'city',
                localField: 'city_id',
                foreignField: '_id',
                as: 'city',
              }
            },
            {
              $lookup: {
                from: 'campaign_type',
                localField: 'campaign_type_id',
                foreignField: '_id',
                as: 'campaign_type',
              }
            },
          ]
        }
      },
      { $unwind: { path: "$user_preference", preserveNullAndEmptyArrays: true } },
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
    ])

    let { data = [], meta_data = {} } = aggregateData[0];

    res.status(200).json({
      status: true,
      message: 'all users listing',
      data,
      meta_data,
    });

  } catch (error) {
    next(error);
  }
}

module.exports = getAllUsers;