const { ApiError } = require("../../../errorHandler/apiErrorHandler");
const { ObjectId } = require('bson');
const UserPreference = require("../../../models/userPreferenceModel");

const getPreference = async (req, res, next) => {

  try {
    let conditionObj = { user_id: new ObjectId(req.user._id) };

    let aggregateData = await UserPreference.aggregate([
      { $match: conditionObj },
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
    ])

    res.status(200).json({
      status: true,
      message: 'preference details',
      data: aggregateData,
    });

  } catch (error) {
    next(error);
  }
}

module.exports = getPreference;