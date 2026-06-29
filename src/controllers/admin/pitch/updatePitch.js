const { isValidObjectId } = require("mongoose");
const { ApiError } = require("../../../errorHandler/apiErrorHandler");
const User = require("../../../models/userModel");
const Campaign = require("../../../models/campaignModel");
const Pitch = require("../../../models/pitchModel");
const Notification = require("../../../models/notificationModel");
const sendEmail = require("../../../utils/sendEmail");

let statusEnum = ['pending', 'accepted', 'rejected', 'closed']

const updatePitch = async (req, res, next) => {

  try {
    let { id, status } = req.body;

    let pitch;

    if (id) {
      if (!isValidObjectId(id)) throw new ApiError('invalid id format', 400);
      pitch = await Pitch.findById(id).populate('user_id');
      if (!pitch) throw new ApiError('pitch does not exist', 404);
    } else throw new ApiError('pitch id is required', 400);

    if (status) {
      if (!statusEnum.includes(status)) throw new ApiError('provide valid status field', 400);
      pitch.status = status;
    }

    await Notification.create({
      user_id: pitch.user_id._id,
      title: `Your pitch is ${status}`,
      description: `Your pitch is ${status}`,
      module: 'pitch',
    })

    let to = pitch.user_id.email;
    let subject = 'sw - Pitch Status'
    let text = `Your pitch is ${status}`;
    await sendEmail(to, subject, text)

    await pitch.save()
    res.status(200).json({ status: true, message: 'pitch updated' });

  } catch (error) {
    next(error);
  }
}

module.exports = updatePitch;