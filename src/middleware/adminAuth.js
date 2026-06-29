const { ApiError } = require("../errorHandler/apiErrorHandler");
const Admin = require("../models/adminModel");
const verifyJWT = require("../utils/verifyJWT");

const adminAuth = async (req, res, next) => {
	try {
		const header = req.header('Authorization')
		if (!header) throw new ApiError('header is not present', 400);
		const token = header.split(" ")[1];
		if (!token) throw new ApiError('token is required', 400);

		const user = verifyJWT(token);
		console.log(user)
		const rootUser = await Admin.findById(user.id);
		if (!rootUser) throw new ApiError('admin does not exist', 404);
		if (rootUser.user_type !== 'admin' && rootUser.user_type !== 'sub-admin') throw new ApiError('user is not admin', 401);

		req.user = rootUser;
		next()
	} catch (error) {
		next(error)
	}
}

module.exports = adminAuth;