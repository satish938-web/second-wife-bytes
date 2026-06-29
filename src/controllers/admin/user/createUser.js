const { isValidObjectId } = require("mongoose");
const { ApiError } = require("../../../errorHandler/apiErrorHandler");
const imageUpload = require("../../../utils/imageUplaod");
const User = require("../../../models/userModel");
const UserPreference = require("../../../models/userPreferenceModel");
const Subscription = require("../../../models/subscriptionModel");
const Notification = require("../../../models/notificationModel");
const sendEmail = require("../../../utils/sendEmail");

const createUser = async (req, res, next) => {
	// console.log('createUser', req.body);

	imageUpload(req, res, async (error) => {
		try {
			if (error) throw new ApiError(error.message, 400);

			let { name, email, password, phone_number, agency_name, owner_name, influencers_range, address, about_agency, trial_period } = req.body;
			if (!name) throw new ApiError('name is required', 400);
			if (!email) throw new ApiError('phone_number is required', 400);
			if (!password) throw new ApiError('phone_number is required', 400);

			else {
				let existingRecord = await User.findOne({ email });
				if (existingRecord) throw new ApiError('email already exist', 400);
			}

			let profile_image;
			if (req.files?.profile_image) profile_image = "image/" + req.files?.profile_image?.[0]?.filename;

			let newUser = await User.create({ name, email, password, phone_number, agency_name, owner_name, influencers_range, address, about_agency, profile_image });
			await UserPreference.create({ user_id: newUser._id, prefered_email: email });
			await Subscription.create({
				user_id: newUser._id,
				plan_id: null,
				trial_period,
				status: 'trialing',
				subscription_start_date: new Date(),
				subscription_end_date: new Date().setDate(new Date().getDate() + 15),
			})

			await Notification.create({
				user_id: newUser._id,
				title: 'Your trial has started.',
				description: 'Your trial has started for 15 days.',
				module: 'subscription',
			})

			let to = newUser.email;
			let subject = 'Braco - Free trial of 15 days'
			let text = 'user subscribed to free trial'
			await sendEmail(to, subject, text)

			res.status(201).json({ status: true, message: 'user created' });

		} catch (error) {
			next(error);
		}
	})
}

module.exports = createUser;