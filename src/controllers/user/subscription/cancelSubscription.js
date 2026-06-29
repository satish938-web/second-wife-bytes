const { ApiError } = require("../../../errorHandler/apiErrorHandler");
const Notification = require("../../../models/notificationModel");
const SubscriptionItem = require("../../../models/subscriptionItemModel");
const Subscription = require("../../../models/subscriptionModel");
const sendEmail = require("../../../utils/sendEmail");
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

const cancelSubscription = async (req, res, next) => {
  try {
    const { stripe_subscription_id } = req.body;
    if (!stripe_subscription_id) throw new ApiError('subscription id is required', 400)
    const stripeSubscription = await stripe.subscriptions.cancel(stripe_subscription_id);

    let subscription = await Subscription.findOne({ stripe_subscription_id }).populate('user_id')
    if (!subscription) throw new ApiError('no subscription found with this id', 404);

    subscription.status = 'canceled';
    subscription.subscription_end_date = new Date();
    await subscription.save()

    await SubscriptionItem.create({
      subscription_id: subscription._id,
      user_id: subscription.user_id._id,
      plan_id: subscription.plan_id,
      stripe_customer_id: subscription.stripe_customer_id,
      stripe_subscription_id: subscription.stripe_subscription_id,
      status: 'canceled',
      subscription_start_date: subscription.subscription_start_date,
      subscription_end_date: new Date(),
    })

    await Notification.create({
      user_id: subscription.user_id._id,
      title: 'Subscription canceled',
      description: 'Your Subscription has canceled.',
      module: 'subscription',
    })

    let to = subscription.user_id.email;
    let subject = 'sw - Subscription canceled'
    let text = 'Your Subscription has canceled.'
    await sendEmail(to, subject, text)

    res.status(200).json({ status: true, message: 'subscription canceled successfully' });
  } catch (error) {
    next(error)
  }
}

module.exports = cancelSubscription;