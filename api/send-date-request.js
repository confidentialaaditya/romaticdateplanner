import nodemailer from 'nodemailer';
import { Resend } from 'resend';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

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

    // 1. Resend API
    const resendKey = process.env.RESEND_API_KEY || 're_DYCw1n9M_6znxQKVgDtZ7vJtJ7jUp6rZB';
    if (resendKey) {
      const resend = new Resend(resendKey);
      const resendData = await resend.emails.send({
        from: 'Our Little Date Planner <onboarding@resend.dev>',
        to: [targetEmail],
        subject: `💌 You've got a date request: ${dateTitle || 'Romantic Date'}!`,
        html: htmlContent,
      });

      if (resendData.error) {
        return res.status(400).json({ success: false, error: resendData.error.message });
      }
      return res.status(200).json({ success: true, message: 'Date request sent via Resend!' });
    }

    return res.status(200).json({ success: true, message: 'Date request processed!' });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
}
