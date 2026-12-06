require('dotenv').config();
const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');

const app = express();

app.use(cors()); 
app.use(express.json());

app.post('/api/contact', async (req, res) => {
    
    const { name, phone, projectType, confirm, location } = req.body;

    if (!name || !phone) {
        return res.status(400).json({ success: false, message: 'Name and Phone are required.' });
    }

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
        text: `
You have a new inquiry from platter.in!

Name: ${name}
Phone: ${phone}
Location: ${location}
Project Type: ${projectType}
Confirmation Status: ${confirm}
        `
    };

    try {
        await transporter.sendMail(mailOptions);
        console.log(`Email sent successfully for inquiry from ${name}`);
        res.status(200).json({ success: true, message: 'Email sent successfully!' });
    } catch (error) {
        console.error('Nodemailer Error:', error);
        res.status(500).json({ success: false, message: 'Failed to send email.' });
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Backend is locked and loaded on port ${PORT}`);
});