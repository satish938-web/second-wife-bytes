const { ApiError } = require("../../../errorHandler/apiErrorHandler");
let bcrypt = require('bcrypt');
const signJWT = require("../../../utils/signJWT");
const Admin = require("../../../models/adminModel");

const loginAdmin = async (req, res, next) => {
	// console.log('loginAdmin', req.body);

	try {
		const { email, password } = req.body;
		if (!email) throw new ApiError("Email is required!", 400);
		if (!password) throw new ApiError("Password is required!", 400);

		   const admin = await Admin.findOne({ email })
      .select({ name: 1, email: 1, profile_image: 1, phone_number: 1, user_type: 1, status: 1, password: 1 })
      .lean();

		if (!admin) throw new ApiError("admin does not exist!", 404);
		const passMatched = await bcrypt.compare(password, admin.password);
		if (!passMatched) throw new ApiError("Invalid credentails!", 404);
		admin.password = undefined;

		const token = signJWT(admin._id);
		res.status(200).json({ status: true, message: "Login successful.", data: { user: admin, token } });
	} catch (error) {
		next(error);
	}
}

module.exports = loginAdmin;