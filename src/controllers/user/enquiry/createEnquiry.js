const { isValidObjectId } = require("mongoose");
const { ApiError } = require("../../../errorHandler/apiErrorHandler");
const User = require("../../../models/userModel");
const Enquiry = require("../../../models/enquiryModel");

const createEnquiry = async (req, res, next) => {
	try {
		let { user_id, name, phone_number, email, message, } = req.body;

		if (user_id) {
			if (!isValidObjectId(user_id)) throw new ApiError('invalid user_id format', 400);
			let user = await User.findById(user_id).lean();
			if (!user) throw new ApiError('user does not exist with this id', 404);
		}

		if (!name) throw new ApiError('name is required', 400);
		if (!phone_number) throw new ApiError('phone number is required', 400);
		if (isNaN(Number(phone_number))) throw new ApiError('provide a valid phone number', 400);
		if (!message) throw new ApiError('message is required', 400);

		await Enquiry.create({ user_id, name, phone_number, email, message, });
		res.status(201).json({ status: true, message: 'enquiry created' });

	} catch (error) {
		next(error);
	}
}

module.exports = createEnquiry;