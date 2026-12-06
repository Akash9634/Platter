import nodemailer from 'nodemailer';

export default async function handler(req, res) {

  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method Not Allowed' });
  }

  const { name, phone, projectType, confirm, location } = req.body;

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: 'keshavarora@theplatter.in',
    subject: `New Project Inquiry from ${name} - The Platter`,
    text: `You have a new inquiry from platter.in!

Name: ${name}
Phone: ${phone}
Location: ${location}
Project Type: ${projectType}
Confirmation Status: ${confirm}`
  };

  try {
    await transporter.sendMail(mailOptions);
    return res.status(200).json({ success: true, message: 'Email sent successfully!' });
  } catch (error) {
    console.error('Nodemailer Error:', error);
    return res.status(500).json({ success: false, message: 'Failed to send email.' });
  }
}