const { ApiError } = require("../../../errorHandler/apiErrorHandler");
const User = require("../../../models/userModel");

const resetPassword = async (req, res, next) => {
    try {
        const { email, password } = req.body;
        
        // OTP NAHI LE RAHE YAHAN PAR
        if (!email) throw new ApiError("Email is required", 400);
        if (!password) throw new ApiError("New password is required", 400);

        const user = await User.findOne({ email });
        if (!user) throw new ApiError("User does not exist", 404);

        // Verify if OTP was previously checked and verified
        if (user.resetpasswordToken !== "verified_for_reset" || (user.resetpasswordExpire && user.resetpasswordExpire < new Date())) {
            throw new ApiError("OTP not verified / expired.", 400);
        }

        // Set new password (bcrypt hook will handle hashing)
        user.password = password;
        
        // Remove the temporary flag so it cannot be used again
        user.resetpasswordToken = undefined;
        user.resetpasswordExpire = undefined;
        
        await user.save();

        res.status(200).json({
            status: true,
            message: "Password reset successfully. You can now login.",
        });
    } catch (error) {
        next(error);
    }
};

module.exports = resetPassword;
