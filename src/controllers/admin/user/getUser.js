const { isValidObjectId } = require("mongoose");
const { ApiError } = require("../../../errorHandler/apiErrorHandler");
const User = require("../../../models/userModel");
const Subscription = require("../../../models/subscriptionModel");
const UserPreference = require("../../../models/userPreferenceModel");
const SubscriptionItem = require("../../../models/subscriptionItemModel");

const getUser = async (req, res, next) => {
	try {
		let { id } = req.params;
		if (!id) throw new ApiError('id is required', 400);
		if (!isValidObjectId(id)) throw new ApiError('invalid id format', 400);

		let user = await User.findById(id).lean();
		if (!user) throw new ApiError('user does not exist', 404);
		let subscription = await Subscription.findOne({ user_id: id }).populate('plan_id').lean();
		let subscriptionItem = await SubscriptionItem.find({ user_id: id }).lean();
		let userPreference = await UserPreference.findOne({ user_id: id }).populate('niche_id country_id city_id campaign_type_id').lean()

		res.status(200).json({ status: true, message: 'user detail', data: { user, subscription, user_preference: userPreference, subscription_item: subscriptionItem } });

	} catch (error) {
		next(error);
	}
}

module.exports = getUser;