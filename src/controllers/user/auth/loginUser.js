const { ApiError } = require("../../../errorHandler/apiErrorHandler");
let bcrypt = require("bcrypt");
const signJWT = require("../../../utils/signJWT");
const User = require("../../../models/userModel");
const sendEmail = require("../../../utils/sendEmail");
// const Subscription = require("../../../models/subscriptionModel");

const loginUser = async (req, res, next) => {
  try {
    const { email, password, phone_number } = req.body;

    if (!email && !phone_number)
      throw new ApiError("Email or Phone Number required!", 400);
    if (!password) throw new ApiError("Password is required!", 400);

    const user = await User.findOne({
      $or: [{ email }, { phone_number }],
    }).select({ password: 1, name: 1, email: 1, phone_number: 1, isverified: 1 });

    if (!user) throw new ApiError("User does not exist!", 404);

    // Check password
    const passMatch = await bcrypt.compare(password, user.password);
    if (!passMatch) throw new ApiError("Invalid credentials!", 401);

    // Check if email is verified
    if (!user.isverified) {
      const otp = Math.floor(100000 + Math.random() * 900000);
      const otp_expiry = new Date(Date.now() + 5 * 60 * 1000);

      user.otp = otp;
      user.otp_expiry = otp_expiry;
      await user.save();

      await sendEmail(
        user.email,
        "Verify Your Account - OTP",
        `Your OTP is: ${otp}\n\nValid for 5 minutes. Do not share with anyone.`
      );

      return res.status(403).json({
        status: false,
        message: "Email not verified. OTP sent.",
      });
    }

    user.password = undefined;
    const token = signJWT(user._id);

    // let subscription = await Subscription.findOne({ user_id: user._id }).lean();

    res.status(200).json({
      status: true,
      message: "Login successful.",
      data: { user, token },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = loginUser;