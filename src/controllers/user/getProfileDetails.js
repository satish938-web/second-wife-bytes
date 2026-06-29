// const Subscription = require("../../models/subscriptionModel");
// const UserPreference = require("../../models/userPreferenceModel");
const { ApiError } = require("../../errorHandler/apiErrorHandler");


const getProfileDetails = async (req, res, next) => {
	try {
		user = req.user;
 console.log(user)
     res.status(200).json({
		status:true,
		message:"Profile Fetched Successfully",
		data:{
			name:user.name,
			email:user.email,
			phone_number:user.phone_number,
			profile_image: user.profile_image || null, 
		}
	 })
		// rootUser.password = undefined;
		// rootUser.is_deleted = undefined;
		// rootUser.updated_at = undefined;
		// rootUser.__v = undefined;-

		// let subscription = await Subscription.findOne({ user_id: rootUser._id }).populate('plan_id').lean();
		// let userPreference = await UserPreference.findOne({ user_id: rootUser._id }).populate('niche_id country_id city_id campaign_type_id').lean()

	
	} catch (error) {
		next(error);
	}
}

module.exports = getProfileDetails;