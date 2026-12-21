import nodemailer from "nodemailer";

// Escape user input before putting it in HTML emails.
const escapeHtml = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

let transporter;
const getTransporter = () =>
  (transporter ??= nodemailer.createTransport({
    service: "gmail",
    auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
  }));

export const sendContactEmail = async (req, res) => {
  const { name, email, message } = req.body;
  if (!name || !email || !message)
    return res.status(400).json({ message: "All fields are required." });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    return res.status(400).json({ message: "Invalid email address." });

  const [safeName, safeEmail, safeMessage] = [name, email, message].map(escapeHtml);

  try {
    const mailer = getTransporter();
    await mailer.sendMail({
      from: `"MediAid Contact Form" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_USER,
      replyTo: email,
      subject: `New Message from ${String(name).slice(0, 100)}`,
      html: `<h2>New Contact Message</h2>
        <p><strong>Name:</strong> ${safeName}</p>
        <p><strong>Email:</strong> ${safeEmail}</p>
        <p><strong>Message:</strong></p>
        <p>${safeMessage.replace(/\n/g, "<br/>")}</p>`,
    });

    await mailer.sendMail({
      from: `"MediAid Support" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "We received your message!",
      html: `<p>Hi ${safeName},</p>
        <p>Thank you for contacting <strong>MediAid</strong>. Our support team will get back to you soon.</p>
        <p>Best Regards,<br/>MediAid Team</p>`,
    });

    res.json({ message: "Emails sent successfully!" });
  } catch (error) {
    console.error("Email sending failed:", error.message);
    res.status(500).json({ message: "Failed to send email." });
  }
};
