const axios = require("axios");

const verifyOTP = async (otp) => {

  let config = {
    method: "post",
    url: 'https://auth.otpless.app/auth/v1/verify/otp',
    headers: {
      clientId: '<api-key>',
      clientSecret: '<api-key>',
      'Content-Type': 'application/json'
    },
    data: {
      requestId: 'unique_request_id',
      otp,
    },
  };

  try {
    let response = await axios(config)
    return response;
  } catch (error) {
    console.log('verifyOTP error', error);
    return error;
  }
}

module.exports = verifyOTP;