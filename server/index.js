import express from 'express';
import cors from 'cors';
import nodemailer from 'nodemailer';
import { Resend } from 'resend';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Multi-provider transporter creation (Gmail, Resend, or Custom SMTP)
const createTransporter = async () => {
  // Option 1: Gmail App Password
  if (process.env.GMAIL_USER && (process.env.GMAIL_APP_PASSWORD || process.env.GMAIL_PASS)) {
    console.log('⚡ Using Gmail SMTP Transporter for direct email delivery...');
    return nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD || process.env.GMAIL_PASS,
      },
    });
  }

  // Option 2: Generic Custom SMTP
  if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
    console.log('⚡ Using Custom SMTP Transporter...');
    return nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT) || 587,
      secure: Boolean(process.env.SMTP_SECURE === 'true'),
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });
  }

  return null;
};

app.post('/api/send-date-request', async (req, res) => {
  try {
    const {
      mood,
      dateType,
      dateTitle,
      selectedDate,
      timeSlot,
      placeName,
      placeArea,
      placeAddress,
      mapsUrl,
      customIdea,
      optionalMessage,
    } = req.body;

    const targetEmail = process.env.TARGET_EMAIL || 'gamingbhai2595@gmail.com';
    const timestamp = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });

    const htmlContent = `
      <div style="font-family: 'Georgia', serif; max-width: 600px; margin: 0 auto; padding: 24px; background-color: #FFF8F2; border-radius: 16px; border: 1px solid #F4A7B9; color: #49363C;">
        <div style="text-align: center; margin-bottom: 24px;">
          <h1 style="color: #8F455B; font-size: 28px; margin: 0;">💌 New Date Request!</h1>
          <p style="color: #EC7FA0; font-size: 16px; font-style: italic; margin-top: 6px;">Someone planned a special date with you 💕</p>
        </div>

        <div style="background-color: #FFFFFF; padding: 20px; border-radius: 12px; border: 1px solid #FCE7EC; margin-bottom: 20px; box-shadow: 0 4px 12px rgba(143, 69, 91, 0.05);">
          <h2 style="color: #8F455B; font-size: 20px; border-bottom: 2px solid #FCE7EC; padding-bottom: 8px; margin-top: 0;">💗 Date Overview</h2>

          <p style="margin: 12px 0;"><strong>✨ Mood:</strong> <span style="background-color: #FCE7EC; color: #8F455B; padding: 4px 8px; border-radius: 6px;">${mood || 'Not specified'}</span></p>
          <p style="margin: 12px 0;"><strong>🎬 Date Type:</strong> ${dateTitle || dateType || 'Not specified'}</p>
          <p style="margin: 12px 0;"><strong>📅 Date:</strong> ${selectedDate || 'Upcoming date'}</p>
          <p style="margin: 12px 0;"><strong>⏰ Time:</strong> ${timeSlot || 'Flex time'}</p>
        </div>

        <div style="background-color: #FFFFFF; padding: 20px; border-radius: 12px; border: 1px solid #FCE7EC; margin-bottom: 20px;">
          <h2 style="color: #8F455B; font-size: 20px; border-bottom: 2px solid #FCE7EC; padding-bottom: 8px; margin-top: 0;">📍 Location Details</h2>
          <p style="margin: 12px 0; font-size: 18px; color: #8F455B;"><strong>${placeName || 'Surprise Location'}</strong></p>
          ${placeArea ? `<p style="margin: 6px 0; color: #6B525B;"><strong>Area:</strong> ${placeArea}</p>` : ''}
          ${placeAddress ? `<p style="margin: 6px 0; color: #6B525B;"><strong>Address:</strong> ${placeAddress}</p>` : ''}
          ${mapsUrl ? `<p style="margin: 12px 0;"><a href="${mapsUrl}" style="background-color: #EC7FA0; color: white; padding: 8px 14px; text-decoration: none; border-radius: 8px; font-weight: bold; display: inline-block;">📍 View on Google Maps</a></p>` : ''}
        </div>

        ${customIdea ? `
        <div style="background-color: #FFF3F6; padding: 16px; border-radius: 12px; border-left: 4px solid #EC7FA0; margin-bottom: 20px;">
          <h3 style="color: #8F455B; margin-top: 0;">💭 Custom Idea / Request:</h3>
          <p style="color: #49363C; font-style: italic; font-size: 16px; margin-bottom: 0;">"${customIdea}"</p>
        </div>
        ` : ''}

        ${optionalMessage ? `
        <div style="background-color: #FCE7EC; padding: 16px; border-radius: 12px; border: 1px dashed #EC7FA0; margin-bottom: 20px;">
          <h3 style="color: #8F455B; margin-top: 0;">💌 Note for you:</h3>
          <p style="color: #8F455B; font-size: 17px; font-style: italic; margin-bottom: 0;">"${optionalMessage}"</p>
        </div>
        ` : ''}

        <div style="text-align: center; margin-top: 24px; font-size: 12px; color: #A0838D;">
          <p>Sent via Our Little Date Planner 💕 • ${timestamp}</p>
        </div>
      </div>
    `;

    // 1. Try Resend API first if key exists
    if (process.env.RESEND_API_KEY) {
      console.log('⚡ Dispatching email via Resend API...');
      const resend = new Resend(process.env.RESEND_API_KEY);
      const resendData = await resend.emails.send({
        from: 'Our Little Date Planner <onboarding@resend.dev>',
        to: [targetEmail],
        subject: `💌 You've got a date request: ${dateTitle || 'Romantic Date'}!`,
        html: htmlContent,
      });

      console.log('Resend Response:', resendData);
      if (resendData.error) {
        console.error('Resend Error:', resendData.error);
        return res.status(400).json({ success: false, error: resendData.error.message });
      }
      return res.status(200).json({ success: true, message: 'Date request sent via Resend!' });
    }

    // 2. Try Nodemailer SMTP (Gmail / Custom)
    const transporter = await createTransporter();
    if (transporter) {
      const info = await transporter.sendMail({
        from: `"Our Little Date Planner 💌" <${process.env.GMAIL_USER || process.env.SMTP_USER}>`,
        to: targetEmail,
        subject: `💌 You've got a date request: ${dateTitle || 'Romantic Date'}!`,
        html: htmlContent,
      });

      console.log('Nodemailer Email sent successfully! MessageID:', info.messageId);
      return res.status(200).json({ success: true, message: 'Date request sent via SMTP!' });
    }

    // 3. Fallback: Log email details in server console if credentials aren't set in .env yet
    console.log('\n==================================================');
    console.log('💌 [LOCAL DEMO EMAIL LOGGED]');
    console.log(`To: ${targetEmail}`);
    console.log(`Subject: 💌 You've got a date request: ${dateTitle || 'Romantic Date'}!`);
    console.log(`Mood: ${mood}`);
    console.log(`Date: ${selectedDate} @ ${timeSlot}`);
    console.log(`Location: ${placeName} (${placeArea})`);
    if (optionalMessage) console.log(`Note: "${optionalMessage}"`);
    console.log('==================================================\n');
    console.log('⚠️ Notice: To deliver REAL emails directly to aadityag69af@gmail.com, set GMAIL_USER & GMAIL_APP_PASSWORD or RESEND_API_KEY in server/.env file!');

    return res.status(200).json({
      success: true,
      message: 'Date request processed! (Add credentials in .env to deliver real emails to Gmail inbox)',
    });
  } catch (error) {
    console.error('Error sending date request email:', error);
    return res.status(500).json({
      success: false,
      error: 'Failed to send love letter. Please check email credentials in .env!',
    });
  }
});

app.listen(PORT, () => {
  console.log(`🌸 Date planner backend server running on http://localhost:${PORT}`);
});
