const axios = require("axios");

const sendOTP = async (phoneNumber) => {

  let config = {
    method: "post",
    url: '',
    headers: {
      clientId: '<api-key>',
      clientSecret: '<api-key>',
      'Content-Type': 'application/json'
    },
    data: {
      phoneNumber,
      expiry: 600, // in seconds
      otpLength: 6,
      channels: ['SMS'], // ["WHATSAPP", "SMS"]
      // "metaData": { "key1": "Data1", "key2": "Data2" }'
    },
  };

  try {
    let response = await axios(config)
    return response;
  } catch (error) {
    console.log('sendOTP error', error);
    return error;
  }
}

module.exports = sendOTP;