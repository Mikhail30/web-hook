export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const {
    email,
    name,
    phone,
    checkin,
    checkout,
    hotel
  } = req.body;

  const payload = {
    api_key: process.env.UNISENDER_API_KEY,
    email,
    sender_name: "Booking Bot",
    sender_email: "info@welcomebikers.eu",
    subject: "Booking Confirmation",
    body: `
      Hello ${name},

      Your booking at "${hotel}" is confirmed.
      Dates: ${checkin} → ${checkout}
      Phone: ${phone}

      Thank you for choosing WelcomeBikers!
    `,
    format: "text"
  };

  const response = await fetch("https://api.unisender.com/ru/api/email/send.json", {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });

  const data = await response.json();

  if (data.result) {
    return res.status(200).json({ success: true });
  } else {
    return res.status(500).json({ error: data.error || 'Unisender API error' });
  }
}
