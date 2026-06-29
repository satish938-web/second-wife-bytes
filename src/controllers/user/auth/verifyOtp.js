const { ApiError } = require("../../../errorHandler/apiErrorHandler");
const User = require("../../../models/userModel");
const sendEmail = require("../../../utils/sendEmail");

const verifyOtp = async (req,res,next)=>{
    try {
        const {email,otp} = req.body;
        if(!email) throw new ApiError("email is Required",400);
        if(!otp) throw new ApiError("otp is required");

        const user = await User.findOne({email});
        if(!user) throw new ApiError("user does not exist",404)
            if(user.isverified) throw new  ApiError("user already verified",400);

         // check otp match
        if(String(user.otp)!== String(otp)){
            throw new ApiError("Invalid OTP",400);
        }

       
        // check otp Expiry
        if(user.otp_expiry < new Date()){
            throw new ApiError("otp expired,resend Otp",400)
        }
        console.log("user,",user)
        user.isverified=true,
        user.otp=undefined;
        user.otp_expiry=undefined;
        await user.save();

        res.status(200).json({
            status:true,
            messages:"Otp verified "
        })

    } catch (error) {
         next(error);
    }
}

module.exports=verifyOtp;