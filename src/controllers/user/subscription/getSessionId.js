const { ApiError } = require('../../../errorHandler/apiErrorHandler');

const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

const getSessionId = async (req, res, next) => {
  try {
    // const { stripe_price_id } = req.body;
    // if (!stripe_price_id) throw new ApiError('price id is required', 400);

    // const session = await stripe.checkout.sessions.create({
    //   mode: 'subscription',
    //   payment_method_types: ['card'],
    //   line_items: [{ price: stripe_price_id, quantity: 1 }],
    //   success_url: 'http://localhost:3000/payment-success?session_id={CHECKOUT_SESSION_ID}',
    //   cancel_url: 'http://localhost:3000/payment-cancel',
    // });

    // res.json({ sessionId: session.id });



    // Retrieve session_id from the query string
    const { session_id } = req.body;
    if (!session_id) throw new ApiError('Session ID is required', 400);
    // Retrieve the session using the session ID
    const session = await stripe.checkout.sessions.retrieve(session_id);
    // Respond with the session details
    res.status(200).json({ session });

  } catch (error) {
    next(error)
  }
}

module.exports = getSessionId;