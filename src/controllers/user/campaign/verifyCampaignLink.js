const { ApiError } = require("../../../errorHandler/apiErrorHandler");
const verifyJWT = require("../../../utils/verifyJWT");

const verifyCampaignLink = async (req, res, next) => {
  try {

    let { token } = req.body;
    if (!token) throw new ApiError('token is required!', 400)

    const id = verifyJWT(token);
    res.status(200).json({ status: true, message: 'campaign token verified' });
  } catch (error) {
    next(error)
  }
}

module.exports = verifyCampaignLink;