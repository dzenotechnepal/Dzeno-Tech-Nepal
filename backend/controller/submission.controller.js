import { ContactInquiry } from '../models/ContactInquiry.model.js';
import { JobApplication } from '../models/JobApplication.model.js';
import { sendCompanyEmail } from '../services/email.service.js';

const escapeHtml = (value = '') =>
  String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MIN_FILL_MS = 2500;
const clip = (value, max) => (typeof value === 'string' ? value.trim().slice(0, max) : undefined);

const companyRecipient = () => process.env.CONTACT_NOTIFICATION_EMAIL || process.env.EMAIL_USER;

const sendSubmissionEmails = async ({ type, name, email, subject, summary }) => {
  const recipient = companyRecipient();
  if (!recipient) return;

  await sendCompanyEmail({
    to: [recipient],
    subject,
    text: `${summary}\n\nFrom: ${name} <${email}>`,
    html: `<h2>${escapeHtml(subject)}</h2><p>${escapeHtml(summary).replace(/\n/g, '<br />')}</p><p>From: ${escapeHtml(name)} &lt;${escapeHtml(email)}&gt;</p>`,
  });

  await sendCompanyEmail({
    to: [email],
    subject: `We received your ${type === 'application' ? 'application' : 'inquiry'}`,
    text: `Hi ${name},\n\nThank you for contacting Dzeno Tech Nepal. Our team has received your ${type === 'application' ? 'application' : 'inquiry'} and will get back to you soon.`,
    html: `<p>Hi ${escapeHtml(name)},</p><p>Thank you for contacting Dzeno Tech Nepal. Our team has received your ${type === 'application' ? 'application' : 'inquiry'} and will get back to you soon.</p>`,
  });
};

export const createContactInquiry = async (req, res) => {
  try {
    const body = req.body || {};

    // Spam protection: honeypot filled or form submitted implausibly fast.
    // Respond as if successful so bots get no signal, but store nothing.
    const elapsed = Number(body.elapsedMs);
    if (body.website || (Number.isFinite(elapsed) && elapsed < MIN_FILL_MS)) {
      return res.status(201).json({ success: true, message: 'Inquiry received successfully' });
    }

    const data = {
      name: clip(body.name, 100),
      company: clip(body.company, 150),
      email: clip(body.email, 200),
      phone: clip(body.phone, 40),
      country: clip(body.country, 80),
      service: clip(body.service, 120),
      budget: clip(body.budget, 60),
      preferredContact: clip(body.preferredContact, 40),
      message: clip(body.message, 5000),
      source: clip(body.source, 300),
    };

    if (!data.name || !data.email || !data.service || !data.message) {
      return res.status(400).json({ success: false, message: 'Name, email, service, and message are required' });
    }
    if (!EMAIL_RE.test(data.email)) {
      return res.status(400).json({ success: false, message: 'Please provide a valid email address' });
    }

    const inquiry = await ContactInquiry.create(data);
    try {
      await sendSubmissionEmails({
        type: 'inquiry',
        name: data.name,
        email: data.email,
        subject: `New Contact Inquiry - ${data.service}`,
        summary: [
          `Service: ${data.service}`,
          `Budget: ${data.budget || 'Not provided'}`,
          `Company: ${data.company || 'Not provided'}`,
          `Country: ${data.country || 'Not provided'}`,
          `Preferred contact: ${data.preferredContact || 'Not provided'}`,
          `Phone: ${data.phone || 'Not provided'}`,
          `Page: ${data.source || 'Not provided'}`,
          '',
          data.message,
        ].join('\n'),
      });
    } catch (emailError) {
      console.error('Contact notification email failed:', emailError.message);
    }

    return res.status(201).json({ success: true, data: { id: inquiry._id }, message: 'Inquiry received successfully' });
  } catch (error) {
    console.error('Contact inquiry failed:', error.message);
    return res.status(500).json({ success: false, message: 'Unable to save your inquiry. Please try again.' });
  }
};

export const createJobApplication = async (req, res) => {
  try {
    const body = req.body || {};

    // Spam protection: same silent drop as the contact form
    const elapsed = Number(body.elapsedMs);
    if (body.website || (Number.isFinite(elapsed) && elapsed < MIN_FILL_MS)) {
      return res.status(201).json({ success: true, message: 'Application received successfully' });
    }

    const name = clip(body.name, 100);
    const email = clip(body.email, 200);
    const phone = clip(body.phone, 40);
    const portfolio = clip(body.portfolio, 300);
    const applicationType = clip(body.applicationType, 60);
    const position = clip(body.position, 120);
    const message = clip(body.message, 5000);

    if (!name || !email || !applicationType || !position || !message) {
      return res.status(400).json({ success: false, message: 'Name, email, application type, position, and message are required' });
    }
    if (!EMAIL_RE.test(email)) {
      return res.status(400).json({ success: false, message: 'Please provide a valid email address' });
    }

    const application = await JobApplication.create({ name, portfolio, email, phone, applicationType, position, message });
    try {
      await sendSubmissionEmails({
        type: 'application',
        name,
        email,
        subject: `New Job Application - ${position}`,
        summary: `Position: ${position}\nApplication type: ${applicationType}\nPortfolio: ${portfolio || 'Not provided'}\nPhone: ${phone || 'Not provided'}\n\n${message}`,
      });
    } catch (emailError) {
      console.error('Application notification email failed:', emailError.message);
    }

    return res.status(201).json({ success: true, data: { id: application._id }, message: 'Application received successfully' });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

/** Only the fields an admin may change, and only when they were sent */
const adminUpdate = (body = {}) => {
  const update = {};
  if (typeof body.status === 'string') update.status = body.status;
  if (typeof body.adminNotes === 'string') update.adminNotes = body.adminNotes.slice(0, 5000);
  return update;
};

/** Counts for the admin sidebar badge and dashboard */
export const getSubmissionSummary = async (req, res) => {
  try {
    const [newInquiries, newApplications, totalInquiries, totalApplications] = await Promise.all([
      ContactInquiry.countDocuments({ status: 'new' }),
      JobApplication.countDocuments({ status: 'new' }),
      ContactInquiry.estimatedDocumentCount(),
      JobApplication.estimatedDocumentCount(),
    ]);
    return res.status(200).json({
      success: true,
      data: { newInquiries, newApplications, totalInquiries, totalApplications },
      message: 'Summary fetched',
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getContactInquiries = async (req, res) => {
  try {
    const query = req.query.status ? { status: req.query.status } : {};
    const inquiries = await ContactInquiry.find(query).sort({ createdAt: -1 }).lean();
    return res.status(200).json({ success: true, data: inquiries, message: 'Inquiries fetched' });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const updateContactInquiry = async (req, res) => {
  try {
    const inquiry = await ContactInquiry.findByIdAndUpdate(req.params.id, adminUpdate(req.body), { new: true, runValidators: true });
    if (!inquiry) return res.status(404).json({ success: false, message: 'Inquiry not found' });
    return res.status(200).json({ success: true, data: inquiry, message: 'Inquiry updated' });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getJobApplications = async (req, res) => {
  try {
    const query = req.query.status ? { status: req.query.status } : {};
    const applications = await JobApplication.find(query).sort({ createdAt: -1 }).lean();
    return res.status(200).json({ success: true, data: applications, message: 'Applications fetched' });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const updateJobApplication = async (req, res) => {
  try {
    const application = await JobApplication.findByIdAndUpdate(req.params.id, adminUpdate(req.body), { new: true, runValidators: true });
    if (!application) return res.status(404).json({ success: false, message: 'Application not found' });
    return res.status(200).json({ success: true, data: application, message: 'Application updated' });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
