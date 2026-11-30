// sendmail.js
import "dotenv/config";
import nodemailer from "nodemailer";

// Read arguments from bash command line
// Example: node sendmail.js "to@example.com" "Subject" "Message body"
const [,, to, subject, text] = process.argv;

if (!to || !subject || !text) {
    console.error("Usage: node sendmail.js <to> <subject> <message>");
    process.exit(1);
}

if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    console.error("Missing EMAIL_USER or EMAIL_PASS. Set both environment variables before running.");
    process.exit(1);
}

(async () => {
    try {
        // Configure transporter (example: Gmail SMTP)
        let transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.EMAIL_USER, // set in environment
                pass: process.env.EMAIL_PASS  // set in environment
            }
        });

        // Send email
        let info = await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to,
            subject,
            text
        });

        console.log(`Email sent: ${info.messageId}`);
    } catch (err) {
        console.error("Error sending email:", err.message);
        process.exit(1);
    }
})();
