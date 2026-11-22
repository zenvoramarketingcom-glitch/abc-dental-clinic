// ==============================================================================
// AuraDent Studio - Official WhatsApp & Voice AI Webhook (Vercel Serverless Function)
// Endpoint: https://<your-vercel-domain>/api/whatsapp-webhook
// Connects Meta WhatsApp Cloud API / Twilio to Supabase Database
// ==============================================================================

import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.VITE_SUPABASE_URL || process.env.SUPABASE_URL;
const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY;

const supabase = (supabaseUrl && supabaseKey) 
  ? createClient(supabaseUrl, supabaseKey) 
  : null;

// Clinic Knowledge Base
const CLINIC_INFO = {
  name: "AuraDent Studio — Luxury 3D Dental Clinic & Night Care",
  phone: "+917275478585",
  whatsapp: "+917275478585",
  address: "Metro Pillar 148, Main Rohtak Road, Near Inderlok Metro Station, Delhi - 110035",
  timing: "Monday to Saturday: 9:00 PM to 6:00 AM (Exclusive Night Clinic & 24/7 Dental Emergency Care)",
  promo: "NEWIND30 (Flat 30% OFF on all dental treatments + Free ₹1,500 3D Oral Scan)"
};

export default async function handler(req, res) {
  // 1. Meta Webhook Verification (GET request during initial WhatsApp setup)
  if (req.method === 'GET') {
    const mode = req.query['hub.mode'];
    const token = req.query['hub.verify_token'];
    const challenge = req.query['hub.challenge'];

    const VERIFY_TOKEN = process.env.WHATSAPP_VERIFY_TOKEN || 'auradent_clinic_secret_2026';

    if (mode === 'subscribe' && token === VERIFY_TOKEN) {
      console.log('WhatsApp Webhook Verified!');
      return res.status(200).send(challenge);
    }
    return res.status(403).send('Verification token mismatch');
  }

  // 2. Incoming WhatsApp Message (POST request from patient)
  if (req.method === 'POST') {
    try {
      const body = req.body;

      // Extract message from Meta WhatsApp Cloud API payload
      const entry = body?.entry?.[0];
      const changes = entry?.changes?.[0];
      const value = changes?.value;
      const message = value?.messages?.[0];

      if (!message) {
        // Return 200 for delivery receipts / status pings
        return res.status(200).json({ status: 'No message payload' });
      }

      const patientPhone = message.from; // e.g. "917275478585"
      const patientName = value?.contacts?.[0]?.profile?.name || 'Patient';
      const text = message.text?.body?.toLowerCase() || '';

      console.log(`Incoming message from ${patientName} (${patientPhone}): ${text}`);

      let reply = '';
      let autoBooked = false;

      // AI Decision Logic
      if (text.includes('time') || text.includes('timing') || text.includes('kab') || text.includes('hours') || text.includes('open')) {
        reply = `Namaste ${patientName}! 🙏\n\n⏰ *Clinic Operating Hours:*\nMonday to Saturday: 9:00 PM to 6:00 AM (Exclusive Night Clinic)\n\n24/7 doctors are available for severe toothaches and emergency trauma. Would you like to book a night consultation tonight?`;
      } 
      else if (text.includes('address') || text.includes('location') || text.includes('kahan') || text.includes('metro') || text.includes('map')) {
        reply = `📍 *Clinic Address:*\n${CLINIC_INFO.address}\n\n🚇 *Metro Access:* Just a 2-minute walk from Inderlok Metro Station (Red & Green Line Interchange). Dedicated free patient valet parking available!`;
      } 
      else if (text.includes('price') || text.includes('cost') || text.includes('fees') || text.includes('offer') || text.includes('discount')) {
        reply = `💎 *Popular Dental Services:*\n• Laser Teeth Whitening: ₹4,999\n• Invisible Clear Aligners: ₹34,999\n• Dental Implants: ₹18,999\n• Painless Single-Visit RCT: ₹3,499\n• Night Emergency Check: ₹999\n\n🎉 *Grand Opening Special:* Use code *NEWIND30* for 30% OFF + Free 3D Oral Scan!`;
      } 
      else if (text.includes('book') || text.includes('appointment') || text.includes('doctor') || text.includes('slot')) {
        const bookingId = `AUR-${Math.floor(10000 + Math.random() * 90000)}`;

        if (supabase) {
          await supabase.from('bookings').insert([{
            id: bookingId,
            patient_name: patientName,
            phone: `+${patientPhone}`,
            email: 'whatsapp@auradent.com',
            service: 'General Consultation / Whitening',
            doctor: 'Dr. Sameer Mehra',
            date: new Date().toISOString().split('T')[0],
            time: '10:00 PM',
            address: 'Delhi NCR',
            symptoms: `Automated WhatsApp Booking — ${message.text?.body}`,
            status: 'Confirmed',
            promo_applied: 'NEWIND30 (30% OFF Applied)'
          }]);
          autoBooked = true;
        }

        reply = `✅ *VIP Appointment Confirmed!*\n\n• Token ID: *${bookingId}*\n• Patient: ${patientName}\n• Slot: Tonight at 10:00 PM\n• Clinic: AuraDent Studio, Near Inderlok Metro, Delhi\n\nYour appointment is automatically locked in our doctor's schedule. See you tonight!`;
      } 
      else {
        reply = `Hello ${patientName}! 👋\nWelcome to AuraDent Studio (Inderlok, Delhi).\n\nI am the clinic's 24/7 AI Receptionist. I can assist you with:\n1. ⏰ Night Clinic Timings (9 PM - 6 AM)\n2. 💎 Prices & 30% Grand Opening Discount\n3. 📍 Inderlok Metro Directions\n4. 📅 Instant Appointment Booking\n\nHow can I help your smile today?`;
      }

      // Return processed response for webhook consumer / Twilio / Meta
      return res.status(200).json({
        status: 'success',
        patient: { name: patientName, phone: patientPhone },
        reply,
        autoBooked
      });

    } catch (err) {
      console.error('Webhook error:', err);
      return res.status(500).json({ error: err.message });
    }
  }

  res.setHeader('Allow', ['GET', 'POST']);
  res.status(405).end(`Method ${req.method} Not Allowed`);
}
