const { ApiError } = require("../../../errorHandler/apiErrorHandler");
const User = require("../../../models/userModel");

const isOtpMatch = async (req, res, next) => {
    try {
        const { email, otp } = req.body;
        if (!email) throw new ApiError("Email is required", 400);
        if (!otp) throw new ApiError("OTP is required", 400);

        const user = await User.findOne({ email });
        if (!user) throw new ApiError("User does not exist", 404);

        // check otp match
        if (String(user.otp) !== String(otp)) {
            throw new ApiError("Invalid OTP", 400);
        }

        // check otp Expiry
        if (user.otp_expiry < new Date()) {
            throw new ApiError("OTP has expired, please request a new one", 400);
        }

        // OTP verify hone ke baad hum ek temporary flag dal dete hain DB me tab tak ke liye,
        // Taaki next step me OTP wapas na mangna pade.
        user.resetpasswordToken = "verified_for_reset";
        user.resetpasswordExpire = new Date(Date.now() + 5 * 60 * 1000); // 5 mins window to change pass
        user.otp = undefined; // ek baar ban gya to hata de
        user.otp_expiry = undefined;
        await user.save();

        res.status(200).json({
            status: true,
            message: "OTP matched"
        });

    } catch (error) {
        next(error);
    }
};

module.exports = isOtpMatch;
