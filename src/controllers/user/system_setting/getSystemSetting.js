const SystemSetting = require("../../../models/systemSettingModel");

const getSystemSetting = async (req, res, next) => {
	// console.log('getSystemSetting', req.query);

	try {
		const result = await SystemSetting.find();

		res.status(200).json({
			status: true,
			message: 'setting details',
			data: (result && result.length > 0) ? result[0] : {},
		});

	} catch (error) {
		next(error);
	}
}

module.exports = getSystemSetting;