const { ApiError } = require("../../../errorHandler/apiErrorHandler");
const Notification = require("../../../models/notificationModel");
const SubscriptionItem = require("../../../models/subscriptionItemModel");
const Subscription = require("../../../models/subscriptionModel");
const User = require("../../../models/userModel");
const UserPreference = require("../../../models/userPreferenceModel");
const sendEmail = require("../../../utils/sendEmail");
const crypto= require("crypto")
const signupUser = async (req, res, next) => {
  try {
    let { name, email, password, phone_number } = req.body;
    if (!email) throw new ApiError("email is required", 400);
    const emailRegex = /[^@ \t\r\n]+@[^@ \t\r\n]+\.[^@ \t\r\n]+/;
    if (!emailRegex.test(email)) throw new ApiError("email is invalid", 400);
    if (!password) throw new ApiError("password is required", 400);

    let user = await User.findOne({
      $or: [{ email }, { phone_number }],
    });
    if (user) throw new ApiError("user already exist", 400);

    if (!name) {
      let totalUser = (await User.countDocuments()) + 1;
      name = "USER-" + String(totalUser).padStart(4, 0);
    }
      
    const otp = Math.floor(100000+Math.random()*900000);
    const otp_expiry=new Date(Date.now()+5*60*1000);
    let newUser = await User.create({ name, 
      email, 
      password,
       phone_number ,
       otp,
       otp_expiry,
       });


      //  EmailSend
    
      await sendEmail(
        email,
        "Verify your Account-otp",
         `Your OTP is: ${otp}\n\nValid for 5 minutes. Do not share with anyone.`

      )

    // await UserPreference.create({ user_id: newUser._id, prefered_email: email });
    // let newSubscription = await Subscription.create({
    // 	user_id: newUser._id,
    // 	plan_id: null,
    // 	status: 'trialing',
    // 	subscription_start_date: new Date(),
    // 	subscription_end_date: new Date().setDate(new Date().getDate() + 15),
    // })
    // await SubscriptionItem.create({
    // 	subscription_id: newSubscription._id,
    // 	user_id: newUser._id,
    // 	plan_id: null,
    // 	status: 'trialing',
    // 	subscription_start_date: new Date(),
    // 	subscription_end_date: new Date().setDate(new Date().getDate() + 15),
    // })

    // await Notification.create({
    // 	user_id: newUser._id,
    // 	title: `Hello ${newUser.name}`,
    // 	description: 'Welcome to sw',
    // 	module: 'subscription',
    // })

    // await Notification.create({
    // 	user_id: newUser._id,
    // 	title: 'Your trial has started.',
    // 	description: 'Your trial has started for 15 days.',
    // 	module: 'subscription',
    // })

    // let to = newUser.email;
    // let subject = 'sw - Free trial of 15 days'
    // let text = 'user subscribed to free trial'
    // await sendEmail(to, subject, text)

    res.status(201).json({
      status: true,
      message: "Otp Sent to Your email",
    });
  } catch (error) {
    next(error);
  }
};

module.exports = signupUser;
