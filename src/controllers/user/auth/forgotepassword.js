const { ApiError } = require("../../../errorHandler/apiErrorHandler");
const User = require("../../../models/userModel");
const sendEmail = require("../../../utils/sendEmail");


const forgotpassword = async (req,res,next) =>{
    try {
        const {email} = req.body;
        if(!email) throw new ApiError("Email is required", 400);
        const user= await User.findOne({email});
        console.log("user exist",user);
        if(!user) throw new ApiError("user doesnot exist",404);
        if(!user.isverified) throw new ApiError("please verify your account first",400);


        // generate 6-Digit OTP

        const otp= Math.floor(100000+Math.random()*900000);
        const otp_expiry= new Date(Date.now()+5*60*1000);//5 minutes

        user.otp=otp;
        user.otp_expiry=otp_expiry;
        await user.save();

        
    await sendEmail(
      email,
      "Password Reset OTP",
      `Your OTP for password reset is: ${otp}\n\nValid for 5 minutes. Do not share with anyone.`
    );

    res.status(200).json({
        status:true,
        message:"OTP sent to your email for password reset"
    })
    } catch (error) {
        next(error)
    }
}

module.exports=forgotpassword