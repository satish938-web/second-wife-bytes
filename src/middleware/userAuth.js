const { ApiError } = require("../errorHandler/apiErrorHandler");
const User = require("../models/userModel");
const verifyJWT = require("../utils/verifyJWT");

const userAuth = async (req, res, next) => {
	try {
		const header = req.header('Authorization');
		if (!header) throw new ApiError('header is not present', 400);
		const token = header.split(" ")[1];
		if (!token) throw new ApiError('token is required', 400);

		const user = verifyJWT(token);
		console.log("user in userAuth",user);
		const rootUser = await User.findById(user.id);
		if (!rootUser) throw new ApiError('user does not exist', 404);
		// if (rootUser.is_deleted) throw new ApiError('user doest not exist', 404);
		// if (rootUser.is_suspended) throw new ApiError('user doest not exist', 404);

		req.user = rootUser;
		next();
	} catch (error) {
		next(error);
	}
}

module.exports = userAuth;