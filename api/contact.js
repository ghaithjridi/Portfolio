/**
 * POST /api/contact — contact form handler (Vercel Node serverless function).
 *
 * The API key never reaches the browser: the client posts here, this function
 * talks to the mail provider. Swapping providers is a change to sendEmail only.
 */

const MAX_LENGTHS = { name: 100, email: 254, message: 5000 };
const MIN_MESSAGE_LENGTH = 10;
const RATE_LIMIT = { windowMs: 60_000, max: 3 };

// Best-effort throttle. Serverless instances are ephemeral and can run in
// parallel, so this stops accidental double-submits and casual spam, not a
// determined attacker. Move to Upstash/Redis if that ever becomes a problem.
const hits = new Map();

const isRateLimited = (ip) => {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_LIMIT.windowMs);
  recent.push(now);
  hits.set(ip, recent);

  if (hits.size > 500) {
    for (const [key, times] of hits) {
      if (times.every((t) => now - t >= RATE_LIMIT.windowMs)) hits.delete(key);
    }
  }
  return recent.length > RATE_LIMIT.max;
};

const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);

const validate = ({ name, email, message }) => {
  const errors = {};
  if (!name?.trim()) errors.name = "Name is required.";
  else if (name.length > MAX_LENGTHS.name) errors.name = "Name is too long.";

  if (!email?.trim()) errors.email = "Email is required.";
  else if (email.length > MAX_LENGTHS.email || !isValidEmail(email))
    errors.email = "Please enter a valid email address.";

  if (!message?.trim()) errors.message = "Message is required.";
  else if (message.trim().length < MIN_MESSAGE_LENGTH)
    errors.message = `Message must be at least ${MIN_MESSAGE_LENGTH} characters.`;
  else if (message.length > MAX_LENGTHS.message) errors.message = "Message is too long.";

  return errors;
};

// Escape before interpolating user input into the HTML email body.
const escapeHtml = (value) =>
  value.replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])
  );

const sendEmail = async ({ name, email, message }) => {
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>",
      to: [process.env.CONTACT_TO_EMAIL],
      reply_to: email,
      subject: `Portfolio contact — ${name}`,
      text: `From: ${name} <${email}>\n\n${message}`,
      html: `
        <h2>New message from your portfolio</h2>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></p>
        <hr />
        <p style="white-space:pre-wrap">${escapeHtml(message)}</p>
      `,
    }),
  });

  if (!response.ok) {
    throw new Error(`Resend responded ${response.status}: ${await response.text()}`);
  }
};

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed." });
  }

  const body = typeof req.body === "string" ? safeParse(req.body) : req.body;
  if (!body) return res.status(400).json({ error: "Invalid request body." });

  // Honeypot: hidden from humans, filled in by naive bots. Return 200 so the
  // bot believes it succeeded and does not retry with a different strategy.
  if (body.website) return res.status(200).json({ ok: true });

  const errors = validate(body);
  if (Object.keys(errors).length > 0) {
    return res.status(422).json({ error: "Please check the form.", errors });
  }

  const ip =
    req.headers["x-forwarded-for"]?.split(",")[0].trim() ||
    req.socket?.remoteAddress ||
    "unknown";
  if (isRateLimited(ip)) {
    return res.status(429).json({ error: "Too many messages. Please try again in a minute." });
  }

  if (!process.env.RESEND_API_KEY || !process.env.CONTACT_TO_EMAIL) {
    console.error("Contact form misconfigured: RESEND_API_KEY or CONTACT_TO_EMAIL is missing.");
    return res.status(500).json({ error: "Email service is not configured." });
  }

  try {
    await sendEmail({
      name: body.name.trim(),
      email: body.email.trim(),
      message: body.message.trim(),
    });
    return res.status(200).json({ ok: true });
  } catch (error) {
    // Log the detail server-side; never hand provider internals to the client.
    console.error("Failed to send contact email:", error);
    return res.status(502).json({ error: "Could not send your message. Please email me directly." });
  }
}

function safeParse(value) {
  try {
    return JSON.parse(value);
  } catch {
    return null;
  }
}
