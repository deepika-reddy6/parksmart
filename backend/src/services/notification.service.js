"use strict";Object.defineProperty(exports, "__esModule", {value: true}); function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }var _nodemailer = require('nodemailer'); var _nodemailer2 = _interopRequireDefault(_nodemailer);

const transporter = _nodemailer2.default.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

 const sendBookingConfirmationEmail = async (
  to,
  bookingDetails







) => {
  const emailUser = process.env.EMAIL_USER;
  if (!emailUser || emailUser.includes('your_')) {
    console.log('Email not configured, skipping confirmation email');
    return;
  }

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #22c55e;">ParkSmart Booking Confirmed!</h2>
      <p>Your parking reservation has been confirmed.</p>
      <table style="width: 100%; border-collapse: collapse;">
        <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Booking ID</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${bookingDetails.bookingId}</td></tr>
        <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Location</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${bookingDetails.lotName}</td></tr>
        <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Slot</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${bookingDetails.slotNumber}</td></tr>
        <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Start</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${bookingDetails.startTime.toLocaleString()}</td></tr>
        <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>End</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${bookingDetails.endTime.toLocaleString()}</td></tr>
        <tr><td style="padding: 8px;"><strong>Amount Paid</strong></td><td style="padding: 8px;">₹${bookingDetails.totalAmount}</td></tr>
      </table>
      <p style="margin-top: 20px;">Show your QR code at the parking entrance for check-in.</p>
    </div>
  `;

  try {
    await transporter.sendMail({
      from: `"ParkSmart" <${emailUser}>`,
      to,
      subject: 'Booking Confirmation - ParkSmart',
      html,
    });
    console.log(`Confirmation email sent to ${to}`);
  } catch (error) {
    console.error('Failed to send confirmation email:', error);
  }
}; exports.sendBookingConfirmationEmail = sendBookingConfirmationEmail;

 const sendBookingReminderEmail = async (
  to,
  message
) => {
  const emailUser = process.env.EMAIL_USER;
  if (!emailUser || emailUser.includes('your_')) {
    return;
  }

  try {
    await transporter.sendMail({
      from: `"ParkSmart" <${emailUser}>`,
      to,
      subject: 'Parking Session Reminder - ParkSmart',
      html: `<p>${message}</p>`,
    });
  } catch (error) {
    console.error('Failed to send reminder email:', error);
  }
}; exports.sendBookingReminderEmail = sendBookingReminderEmail;
