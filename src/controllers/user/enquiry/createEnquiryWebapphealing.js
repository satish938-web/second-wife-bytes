const { isValidObjectId } = require("mongoose");
const { ApiError } = require("../../../errorHandler/apiErrorHandler");
const sendEmail = require("../../../utils/sendEmail");
const sendEmailWAH = require("../../../utils/sendEmailWAH");

const createEnquiryWebapphealing = async (req, res, next) => {
  try {
    let {
      fullName,
      email,
      phone,
      company,
      service,
      budget,
      timeline,
      message,
      agreedToPolicy
    } = req.body;

    // ✅ optional user validation

    // ✅ required fields
    if (!fullName) throw new ApiError('fullName is required', 400);
    if (!email) throw new ApiError('email is required', 400);
    if (!service) throw new ApiError('service is required', 400);
    if (!message) throw new ApiError('message is required', 400);
    if (!agreedToPolicy) throw new ApiError('privacy policy must be accepted', 400);

    // ✅ email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) throw new ApiError('invalid email format', 400);

    // ✅ phone validation (optional)
    if (phone && isNaN(Number(phone))) {
      throw new ApiError('provide a valid phone number', 400);
    }

    // ✅ email content
    const subject = "New Contact Form Submission";

    const text = `
			New Project Inquiry

			Name: ${fullName}
			Email: ${email}
			Phone: ${phone || "N/A"}
			Company: ${company || "N/A"}

			Service: ${service}
			Budget: ${budget || "N/A"}
			Timeline: ${timeline || "N/A"}

			Message:
			${message}
			`;

    const html = `
<div style="font-family: Arial, sans-serif; background-color: #f4f6f8; padding: 20px;">
  <div style="max-width: 600px; margin: auto; background: #ffffff; border-radius: 10px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.05);">
    
    <!-- Header -->
    <div style="background: #111827; color: #ffffff; padding: 20px;">
      <h2 style="margin: 0;">New Project Inquiry</h2>
      <p style="margin: 5px 0 0; font-size: 14px; opacity: 0.8;">
        You received a new contact request
      </p>
    </div>

    <!-- Body -->
    <div style="padding: 20px; color: #333;">
      
      <!-- User Info -->
      <h3 style="margin-bottom: 10px;">👤 Client Details</h3>
      <table style="width: 100%; border-collapse: collapse;">
        <tr>
          <td style="padding: 8px 0;"><strong>Name:</strong></td>
          <td>${fullName}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0;"><strong>Email:</strong></td>
          <td>${email}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0;"><strong>Phone:</strong></td>
          <td>${phone || "N/A"}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0;"><strong>Company:</strong></td>
          <td>${company || "N/A"}</td>
        </tr>
      </table>

      <hr style="margin: 20px 0;" />

      <!-- Project Info -->
      <h3 style="margin-bottom: 10px;">📊 Project Details</h3>
      <table style="width: 100%; border-collapse: collapse;">
        <tr>
          <td style="padding: 8px 0;"><strong>Service:</strong></td>
          <td>${service}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0;"><strong>Budget:</strong></td>
          <td>${budget || "N/A"}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0;"><strong>Timeline:</strong></td>
          <td>${timeline || "N/A"}</td>
        </tr>
      </table>

      <hr style="margin: 20px 0;" />

      <!-- Message -->
      <h3 style="margin-bottom: 10px;">💬 Message</h3>
      <div style="background: #f9fafb; padding: 15px; border-radius: 6px; line-height: 1.6;">
        ${message}
      </div>

    </div>

    <!-- Footer -->
    <div style="background: #f4f6f8; padding: 15px; text-align: center; font-size: 12px; color: #777;">
      This email was sent from your website contact form.
    </div>

  </div>
</div>
`;

    // ✅ send email
    await sendEmailWAH(
      process.env.WAH_CONTACT_EMAIL,
      subject,
      text,
      html
    );

    res.status(200).json({
      status: true,
      message: 'Enquiry sent successfully'
    });

  } catch (error) {
    next(error);
  }
};

module.exports = createEnquiryWebapphealing;