const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: process. env.EMAIL_HOST,
  port: process.env.EMAIL_PORT,
  secure: false, // true for 465, false for other ports
  auth: {
    user: process.env.EMAIL_USER,
    pass: process. env.EMAIL_PASS
  }
});

/**
 * Send email utility function
 * @param {Object} options - Email options
 * @param {string} options.to - Recipient email
 * @param {string} options.subject - Email subject
 * @param {string} options.html - HTML content
 */
const sendEmail = async (options) => {
  const mailOptions = {
    from: `"Certi-Pro" <${process.env.EMAIL_USER}>`,
    to: options.to,
    subject: options.subject,
    html: options.html
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log(`📧 Email sent:  ${info.messageId}`);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error(`❌ Email error: ${error.message}`);
    throw new Error('Failed to send email');
  }
};

/**
 * Send verification code email
 */
const sendVerificationEmail = async (email, name, code) => {
  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #1a56db 0%, #3b82f6 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
        .content { background: #f9fafb; padding: 30px; border-radius: 0 0 10px 10px; }
        .code { background: #1a56db; color: white; font-size: 32px; font-weight: bold; letter-spacing: 8px; padding: 15px 30px; border-radius: 8px; display: inline-block; margin: 20px 0; }
        .footer { text-align: center; margin-top: 20px; color: #6b7280; font-size: 14px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>🎓 Certi-Pro</h1>
          <p>Verify Your Email</p>
        </div>
        <div class="content">
          <h2>Hello ${name}!  👋</h2>
          <p>Thank you for registering with Certi-Pro.  Please use the verification code below to complete your registration: </p>
          <div style="text-align: center;">
            <div class="code">${code}</div>
          </div>
          <p><strong>This code will expire in 10 minutes.</strong></p>
          <p>If you didn't create an account with Certi-Pro, you can safely ignore this email.</p>
        </div>
        <div class="footer">
          <p>© 2024 Certi-Pro. All rights reserved.</p>
        </div>
      </div>
    </body>
    </html>
  `;

  return sendEmail({
    to: email,
    subject: '🔐 Verify Your Certi-Pro Account',
    html
  });
};

/**
 * Send password reset code email
 */
const sendPasswordResetEmail = async (email, name, code) => {
  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family:  Arial, sans-serif; line-height: 1.6; color: #333; }
        . container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #dc2626 0%, #ef4444 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
        .content { background: #f9fafb; padding: 30px; border-radius: 0 0 10px 10px; }
        .code { background: #dc2626; color:  white; font-size: 32px; font-weight: bold; letter-spacing: 8px; padding: 15px 30px; border-radius: 8px; display: inline-block; margin: 20px 0; }
        .footer { text-align: center; margin-top: 20px; color: #6b7280; font-size: 14px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>🔑 Password Reset</h1>
          <p>Certi-Pro</p>
        </div>
        <div class="content">
          <h2>Hello ${name}! 👋</h2>
          <p>We received a request to reset your password. Use the code below to proceed:</p>
          <div style="text-align: center;">
            <div class="code">${code}</div>
          </div>
          <p><strong>This code will expire in 10 minutes.</strong></p>
          <p>If you didn't request a password reset, please ignore this email or contact support if you have concerns.</p>
        </div>
        <div class="footer">
          <p>© 2024 Certi-Pro. All rights reserved.</p>
        </div>
      </div>
    </body>
    </html>
  `;

  return sendEmail({
    to: email,
    subject: '🔑 Reset Your Certi-Pro Password',
    html
  });
};

/**
 * Send certificate received notification
 */
const sendCertificateReceivedEmail = async (email, recipientName, certificateName, organizationName, certificateCode) => {
  const verifyUrl = `${process.env.FRONTEND_URL}/verify/${certificateCode}`;
  
  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #059669 0%, #10b981 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
        .content { background: #f9fafb; padding: 30px; border-radius: 0 0 10px 10px; }
        .button { background: #059669; color: white; padding:  12px 30px; border-radius: 6px; text-decoration: none; display: inline-block; margin:  20px 0; }
        .footer { text-align: center; margin-top: 20px; color: #6b7280; font-size: 14px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>🎉 Congratulations!</h1>
          <p>You've Received a Certificate</p>
        </div>
        <div class="content">
          <h2>Hello ${recipientName}! 👋</h2>
          <p>Great news! <strong>${organizationName}</strong> has issued you a certificate: </p>
          <h3 style="color: #059669; text-align: center;">${certificateName}</h3>
          <p>Your certificate is now available on Certi-Pro. You can view, download, and share it with others.</p>
          <div style="text-align: center;">
            <a href="${verifyUrl}" class="button">View Certificate</a>
          </div>
          <p style="color: #6b7280; font-size: 14px;">Certificate Code: <strong>${certificateCode}</strong></p>
        </div>
        <div class="footer">
          <p>© 2024 Certi-Pro. All rights reserved.</p>
        </div>
      </div>
    </body>
    </html>
  `;

  return sendEmail({
    to: email,
    subject: `🎓 You've received a certificate:  ${certificateName}`,
    html
  });
};

module.exports = {
  sendEmail,
  sendVerificationEmail,
  sendPasswordResetEmail,
  sendCertificateReceivedEmail
};