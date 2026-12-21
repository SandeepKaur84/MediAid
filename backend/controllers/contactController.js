import nodemailer from "nodemailer";
import Message from "../models/Message.js";

// Escape user input before putting it in HTML emails.
const escapeHtml = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

let transporter;
const getTransporter = () =>
  (transporter ??= nodemailer.createTransport({
    service: "gmail",
    auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
    // Fail fast: some hosts (e.g. Render's free plan) block SMTP entirely.
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  }));

// Optional email notification. Runs in the background and never blocks the visitor.
const notifyByEmail = async ({ name, email, message }) => {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) return;
  const [safeName, safeEmail, safeMessage] = [name, email, message].map(escapeHtml);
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
};

export const sendContactEmail = async (req, res) => {
  const { name, email, message } = req.body;
  if (!name || !email || !message)
    return res.status(400).json({ message: "All fields are required." });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    return res.status(400).json({ message: "Invalid email address." });

  try {
    // Saving the message is what counts; email is a bonus.
    await Message.create({ name: String(name), email: String(email), message: String(message) });
  } catch (error) {
    const status = error.name === "ValidationError" ? 400 : 500;
    return res.status(status).json({ message: status === 400 ? "Message is too long." : "Could not send message." });
  }

  res.json({ message: "Message received!" });
  notifyByEmail({ name, email, message }).catch((error) => console.error("Email notification failed:", error.message));
};

// Admin: list, mark read, delete.
export const getMessages = async (req, res) => {
  try {
    res.json(await Message.find().sort({ createdAt: -1 }).limit(500));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const markMessageRead = async (req, res) => {
  try {
    const msg = await Message.findByIdAndUpdate(req.params.id, { read: true }, { new: true });
    if (!msg) return res.status(404).json({ message: "Message not found" });
    res.json(msg);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteMessage = async (req, res) => {
  try {
    const msg = await Message.findByIdAndDelete(req.params.id);
    if (!msg) return res.status(404).json({ message: "Message not found" });
    res.json({ message: "Deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
