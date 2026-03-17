import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: process.env.EMAIL_PORT,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
});

export const sendVerificationEmail = async (email, verificationLink) => {
  await transporter.sendMail({
    from: '"Tourism App" <no-reply@yourapp.com>',
    to: email,
    subject: "Verify Your Email - Tourism App",
    html: `
      <div style="font-family: sans-serif; max-width: 600px; margin: auto;">
        <h2>Welcome to the Tourism App!</h2>
        <p>Thank you for signing up. Please verify your email address to activate your account:</p>
        <div style="margin: 20px 0;">
          <a href="${verificationLink}" 
             style="background-color: #007bff; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;">
             Verify My Email
          </a>
        </div>
        <p>Or copy and paste this link into your browser:</p>
        <p><a href="${verificationLink}">${verificationLink}</a></p>
        <p>This link will expire in 24 hours.</p>
      </div>
    `,
  });
};

export const sendResetEmail = async (email, resetLink) => {
  await transporter.sendMail({
    from: '"Tourism App" <no-reply@yourapp.com>',
    to: email,
    subject: "Password Reset Request",
    html: `
      <p>You requested a password reset.</p>
      <p>Click the link below to reset your password. This link expires in 15 minutes:</p>
      <a href="${resetLink}">${resetLink}</a>
      <p>If you didn't request this, please ignore this email.</p>
    `,
  });
};