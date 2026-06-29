const Notification = require('../../../models/notificationModel');
const SubscriptionItem = require('../../../models/subscriptionItemModel');
const Subscription = require('../../../models/subscriptionModel');
const sendEmail = require('../../../utils/sendEmail');

const webhook = async (req, res) => {
  const sig = req.headers['stripe-signature'];
  const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET;
  const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

  let event;
  try {
    event = stripe.webhooks.constructEvent(req.body, sig, endpointSecret);
  } catch (err) {
    return res.status(400).send(`Webhook error: ${err.message}`);
  }

  try {
    const subscriptionId = event.data.object.subscription;
    let subscription = await Subscription.findOne({ subscriptionId })
    if (!subscription) throw new ApiError('no subscription found with this id', 404);

    if (event.type === 'invoice.payment_succeeded') {
      // this event triggers when a payment for an invoice is successfully processed
      subscription.status = 'active';
      subscription.subscription_start_date = new Date();
      subscription.subscription_end_date = new Date(new Date().setMonth(new Date().getMonth() + 1));

      await SubscriptionItem.create({
        subscription_id: subscription._id,
        user_id: subscription.user_id,
        plan_id: subscription.plan_id,
        stripe_customer_id: subscription.stripe_customer_id,
        stripe_subscription_id: subscription.stripe_subscription_id,
        status: 'active',
        subscription_start_date:  new Date(),
        subscription_end_date: new Date(new Date().setMonth(new Date().getMonth() + 1)),
      })

      await Notification.create({
        user_id: newUser._id,
        title: 'Subscription renewed',
        description: 'Your Subscription has renewed.',
        module: 'subscription',
      })
  
      let to = newUser.email;
      let subject = 'sw - Subscription renewed'
      let text = 'Your Subscription has renewed.'
      await sendEmail(to, subject, text)

    } else if (event.type === 'invoice.payment_failed') {
      // this event triggers if a payment fails (e.g., due to an expired or declined card)
      subscription.status = 'past_due';
      subscription.subscription_end_date = new Date();

      await SubscriptionItem.create({
        subscription_id: subscription._id,
        user_id: subscription.user_id,
        plan_id: subscription.plan_id,
        stripe_customer_id: subscription.stripe_customer_id,
        stripe_subscription_id: subscription.stripe_subscription_id,
        status: 'past_due',
        subscription_start_date:  subscription.subscription_start_date,
        subscription_end_date: new Date(),
      })

      await Notification.create({
        user_id: newUser._id,
        title: 'Subscription expired',
        description: 'Your Subscription has expired.',
        module: 'subscription',
      })
  
      let to = newUser.email;
      let subject = 'sw - Subscription expired'
      let text = 'Your Subscription has expired.'
      await sendEmail(to, subject, text)

    } else if (event.type === 'customer.subscription.created') {
      // this event triggers when a new subscription is created
      // send notification to user

    } else if (event.type === 'customer.subscription.deleted') {
      // this event triggers when a subscription is canceled, either by the user or because the payment fails after multiple attempts
      // send notification to user

    } else if (event.type === 'customer.subscription.trial_will_end') {
      // this event triggers a few days before a trial period ends, giving you a chance to notify the user

      await Notification.create({
        user_id: newUser._id,
        title: 'Subscription is going to expire soon',
        description: 'Your Subscription is going to expire soon.',
        module: 'subscription',
      })
  
      let to = newUser.email;
      let subject = 'sw - Subscription is going to expire soon'
      let text = 'Your Subscription is going to expire soon.'
      await sendEmail(to, subject, text)
    }

    await subscription.save();
    res.status(200).json({ received: true });
  } catch (error) {
    console.error(`Failed to handle webhook event: ${error}`);
    res.status(500).send(`Webhook handler error: ${error.message}`);
  }
}

module.exports = webhook;