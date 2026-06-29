const { isValidObjectId } = require("mongoose");
const { ApiError } = require("../../../errorHandler/apiErrorHandler");
const deleteImageHandler = require("../../../utils/deleteImageHandler");
const imageUpload = require("../../../utils/imageUplaod");
const User = require("../../../models/userModel");
const Subscription = require("../../../models/subscriptionModel");

let statusEnum = ['active', 'inactive'];

const updateUser = async (req, res, next) => {
	imageUpload(req, res, async (error) => {
		try {
			if (error) throw new ApiError(error.message, 400);

			let { id, name, email, password, phone_number, agency_name, owner_name, influencers_range, address, about_agency, status, trial_period } = req.body;

			if (!id) throw new ApiError('id is required', 400);
			if (!isValidObjectId(id)) throw new ApiError('invalid id format', 400);
			let user = await User.findById(id)
			if (!user) throw new ApiError('no user found with these ids', 404);
			if (user.is_deleted === true) throw new ApiError('no user found with these ids', 404);
			if (user.is_suspended === true) throw new ApiError('no user found with these ids', 404);

			if (name) user.name = name;
			if (email) {
				let existingRecord = await User.findOne({ _id: { $ne: user._id }, email });
				if (existingRecord) throw new ApiError('email already exist', 400);
				user.email = email
			}
			if (password) user.password = password;
			if (phone_number) {
				if (isNaN(phone_number)) throw new ApiError('invalid phone_number format', 400);
				if (phone_number.length > 12) throw new ApiError('incorrect phone_number format', 400);
				user.phone_number = phone_number;
			}
			if (agency_name) user.agency_name = agency_name;
			if (owner_name) user.owner_name = owner_name;
			if (influencers_range) user.influencers_range = influencers_range;
			if (address) user.address = address;
			if (about_agency) user.about_agency = about_agency;

			if (status) {
				if (!statusEnum.includes(status)) throw new ApiError('please provide valid order frequency value', 400)
				user.status = status;
			}

			if (trial_period) {
				let subscription = await Subscription.findOne({ user_id: id });
				subscription.trial_period = trial_period;
				subscription.subscription_end_date = new Date().setDate(new Date(subscription.subscription_start_date).getDate() + Number(trial_period))
				subscription.save();
			}

			if (req.files?.profile_image) {
				let oldImage = user.profile_image;
				user.profile_image = "image/" + req.files?.profile_image?.[0]?.filename;

				await user.save();
				res.status(200).json({ status: true, message: 'user updated', data: { user } });
				return deleteImageHandler(oldImage);
			}

			await user.save();
			res.status(200).json({ status: true, message: 'user updated', data: { user } });
		} catch (error) {
			next(error);
		}
	})
}

module.exports = updateUser;