const { ApiError } = require("../../../errorHandler/apiErrorHandler");
const Admin = require("../../../models/adminModel");

const signupAdmin = async (req, res, next) => {
	console.log('signupAdmin', req.body);

	try {
		let {name,email, password, } = req.body;
		// if(!name)throw new ApiError('name is required',400)
		if (!email) throw new ApiError('email is required', 400);
		const emailRegex = /[^@ \t\r\n]+@[^@ \t\r\n]+\.[^@ \t\r\n]+/;
		if (!emailRegex.test(email)) throw new ApiError('email is invalid', 400);
		if (!password) throw new ApiError('password is required', 400);

		let oldRecord = await Admin.findOne({ user_type: 'admin', email });
		if (oldRecord) throw new ApiError('admin already exist', 400);

		const newRecord = await Admin.create({ name,email, password, user_type: 'admin' });
		res.status(201).json({ status: true, message: 'admin created successfully' });

	} catch (error) {
		next(error);
	}
}

module.exports = signupAdmin;