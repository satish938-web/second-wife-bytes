const signJWT = require('../../../utils/signJWT');

const generateCampaignLink = async (req, res, next) => {
  try {
    const token = signJWT(1, 60 * 60);
    res.status(200).json({ status: true, message: 'campaign token', data: token });
  } catch (error) {
    next(error)
  }
}

module.exports = generateCampaignLink;