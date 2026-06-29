const { ApiError } = require("../../../errorHandler/apiErrorHandler");
const User = require("../../../models/userModel");
const sendEmail = require("../../../utils/sendEmail");

const resendOtp = async (req, res, next) => {
  try {
    const { email } = req.body;
    if (!email) throw new ApiError("Email is required", 400);

    const user = await User.findOne({ email });
    if (!user) throw new ApiError("User does not exist", 404);
    if (user.isverified) throw new ApiError("User already verified", 400);

    // Naya OTP generate karo
    const otp = Math.floor(100000 + Math.random() * 900000);
    const otp_expiry = new Date(Date.now() + 5 * 60 * 1000);

    user.otp = otp;
    user.otp_expiry = otp_expiry;
    await user.save();

    await sendEmail(
      email,
      "Resend OTP - Verify your Account",
      `Your new OTP is: ${otp}\n\nValid for 5 minutes. Do not share with anyone.`
    );

    res.status(200).json({
      status: true,
      message: "OTP resent to your email.",
    });
  } catch (error) {
    next(error);
  }
};

module.exports = resendOtp;