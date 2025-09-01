const nodemailer = require('nodemailer');
const logger = require('./logger');

// Create transporter (using Gmail as example)
const createTransporter = () => {
    if (process.env.NODE_ENV === 'production') {
        return nodemailer.createTransporter({
            service: 'gmail',
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASSWORD
            }
        });
    } else {
        // For development, use Ethereal Email (fake SMTP service)
        return nodemailer.createTransporter({
            host: 'smtp.ethereal.email',
            port: 587,
            auth: {
                user: 'ethereal.user@ethereal.email',
                pass: 'ethereal.pass'
            }
        });
    }
};

// Send OTP email
const sendOTPEmail = async (email, otp, name) => {
    try {
        const transporter = createTransporter();

        const mailOptions = {
            from: process.env.EMAIL_FROM || 'noreply@ecommerce.com',
            to: email,
            subject: 'Email Verification - OTP',
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                    <h2>Email Verification</h2>
                    <p>Dear ${name},</p>
                    <p>Thank you for registering with our e-commerce platform. Please use the following OTP to verify your email address:</p>
                    <div style="background-color: #f4f4f4; padding: 20px; text-align: center; margin: 20px 0;">
                        <h1 style="color: #333; font-size: 32px; letter-spacing: 5px;">${otp}</h1>
                    </div>
                    <p>This OTP will expire in 5 minutes.</p>
                    <p>If you didn't create an account, please ignore this email.</p>
                    <p>Best regards,<br>E-commerce Team</p>
                </div>
            `
        };

        if (process.env.NODE_ENV !== 'production') {
            // In development, just log the email content
            logger.info('OTP Email (Dev Mode):', { email, otp, name });
            console.log(`📧 OTP Email sent to ${email}: ${otp}`);
            return;
        }

        await transporter.sendMail(mailOptions);
        logger.info('OTP email sent successfully', { email });
    } catch (error) {
        logger.error('Failed to send OTP email:', error);
        throw error;
    }
};

// Send password reset email
const sendPasswordResetEmail = async (email, resetToken, name) => {
    try {
        const transporter = createTransporter();
        const resetUrl = `${process.env.FRONTEND_URL}/reset-password?token=${resetToken}`;

        const mailOptions = {
            from: process.env.EMAIL_FROM || 'noreply@ecommerce.com',
            to: email,
            subject: 'Password Reset Request',
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                    <h2>Password Reset Request</h2>
                    <p>Dear ${name},</p>
                    <p>You requested to reset your password. Click the link below to create a new password:</p>
                    <div style="margin: 30px 0;">
                        <a href="${resetUrl}" style="background-color: #007bff; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px;">Reset Password</a>
                    </div>
                    <p>If the button doesn't work, copy and paste this link into your browser:</p>
                    <p>${resetUrl}</p>
                    <p>This link will expire in 1 hour.</p>
                    <p>If you didn't request this password reset, please ignore this email.</p>
                    <p>Best regards,<br>E-commerce Team</p>
                </div>
            `
        };

        if (process.env.NODE_ENV !== 'production') {
            logger.info('Password Reset Email (Dev Mode):', { email, resetUrl });
            console.log(`📧 Password Reset Email sent to ${email}: ${resetUrl}`);
            return;
        }

        await transporter.sendMail(mailOptions);
        logger.info('Password reset email sent successfully', { email });
    } catch (error) {
        logger.error('Failed to send password reset email:', error);
        throw error;
    }
};

module.exports = {
    sendOTPEmail,
    sendPasswordResetEmail
};
