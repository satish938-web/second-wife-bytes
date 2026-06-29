const { ApiError } = require("../../../errorHandler/apiErrorHandler");
const Notification = require("../../../models/notificationModel");
const Plan = require("../../../models/planModel");
const SubscriptionItem = require("../../../models/subscriptionItemModel");
const Subscription = require("../../../models/subscriptionModel");
const sendEmail = require("../../../utils/sendEmail");
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

const createSubscription = async (req, res, next) => {
  try {
    // const { payment_method_id, stripe_price_id } = req.body;
    // if (!payment_method_id) throw new ApiError('payment method id is required', 400);
    // if (!stripe_price_id) throw new ApiError('price id is required', 400);
    // let user = req.user;

    // let subscription = await Subscription.findOne({ user_id: user._id }).lean();

    // let customer;
    // if (!subscription) {
    //   customer = await stripe.customers.create({
    //     email: user.email,
    //     payment_method: payment_method_id,
    //     invoice_settings: { default_payment_method: payment_method_id },
    //   });
    // } else {
    //   customer = await stripe.customers.retrieve(user.stripeCustomerId);
    // }

    // let plan = await Plan.findOne({ stripe_price_id })

    // const stripeSubscription = await stripe.subscriptions.create({
    //   customer: customer.id,
    //   items: [{ price: stripe_price_id }],
    //   trial_period_days: plan.trial_period,
    //   expand: ['latest_invoice.payment_intent'],
    // });

    // await Subscription.create({
    //   user_id: user._id,
    //   plan_id: plan._id,
    //   stripe_customer_id: customer.id,
    //   stripe_subscription_id: stripeSubscription.id,
    //   status: stripeSubscription.status,
    //   subscription_start_date: new Date(stripeSubscription.current_period_start * 1000),
    //   subscription_end_date: new Date(stripeSubscription.current_period_end * 1000),
    // })

    // res.status(200).json({ status: true, message: 'subscription created', data: subscription });



    // NEW
    let { customer, subscription, status, payment_status } = req.body;
    if (status !== 'complete' && payment_status !== 'paid') throw new ApiError('payment operation should be complete', 400)

    // let paymentMethodData = await stripe.paymentMethods.list({ customer: customer, type: 'card', });
    // let customerData = await stripe.customers.retrieve(customer);
    let subscriptionData = await stripe.subscriptions.retrieve(subscription);
    let user = req.user;

    let plan = await Plan.findOne({ stripe_price_id: subscriptionData.plan.id })

    let updatedSubscription = await Subscription.findOneAndUpdate(
      { user_id: user._id },
      {
        plan_id: plan.id,
        stripe_customer_id: subscriptionData.customer,
        stripe_subscription_id: subscriptionData.id,
        status: subscriptionData.status,
        subscription_start_date: new Date(subscriptionData.current_period_start * 1000),
        subscription_end_date: new Date(subscriptionData.current_period_end * 1000),
      },
      { new: true }
    )

    await SubscriptionItem.create({
      subscription_id: updatedSubscription._id,
      user_id: user._id,
      plan_id: plan.id,
      stripe_customer_id: subscriptionData.customer,
      stripe_subscription_id: subscriptionData.id,
      status: subscriptionData.status,
      subscription_start_date: new Date(subscriptionData.current_period_start * 1000),
      subscription_end_date: new Date(subscriptionData.current_period_end * 1000),
    })

    await Notification.create({
      user_id: user._id,
      title: 'Subscription started from today',
      description: 'Your Subscription has started.',
      module: 'subscription',
    })

    let to = user.email;
    let subject = 'sw - Subscription started'
    let text = 'Your Subscription has started.'
    await sendEmail(to, subject, text)

    res.status(200).json({ status: true, message: 'subscription created' });
  } catch (error) {
    next(error)
  }
}

module.exports = createSubscription;