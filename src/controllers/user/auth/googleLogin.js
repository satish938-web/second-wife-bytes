const { ApiError } = require("../../../errorHandler/apiErrorHandler");
const User = require("../../../models/userModel");
const signJWT = require("../../../utils/signJWT");

const googleLogin = async (req, res, next) => {

	try {
		const { name, email, profile_image } = req.body;

		if (!name) throw new ApiError("Name is required!", 400);
		if (!email) throw new ApiError("Email is required!", 400);
		if (!/^[\w-]+(\.[\w-]+)*@[\w-]+(\.[\w-]+)+$/.test(email)) throw new ApiError("Invalid email format!", 400);

		let user = await User.findOne({ email });
		if (!user) {
			let totalUser = await User.countDocuments() + 1;
			let name = 'USER-' + String(totalUser).padStart(4, 0);
			user = await User.create({ name, email, profile_image });
		}

		const token = signJWT(user._id);
		return res.status(200).json({ status: true, message: "login successful", data: { user, token } });

	} catch (error) {
		next(error);
	}
}

module.exports = googleLogin;