const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  host: process.env.WAH_SMTP_HOST,
  port: Number(process.env.WAH_SMTP_PORT),
  secure: process.env.WAH_SMTP_SECURE,
  auth: {
    user: process.env.WAH_SMTP_USER,
    pass: process.env.WAH_SMTP_PASS,
  },
});

const sendEmailWAH = async (to, subject, text, html) => {
  try {
    const info = await transporter.sendMail({
      from: process.env.WAH_SMTP_USER,
      to,
      subject,
      text,
      html,
    });

    console.log("Message sent: %s", info.messageId);
    return info;
  } catch (error) {
    console.error("Error sending email:", error);
    throw error;
  }
};

module.exports = sendEmailWAH;