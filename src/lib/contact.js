export const CONTACT_EMAIL = "ghaithjridi5@gmail.com";

export const MIN_MESSAGE_LENGTH = 10;

/**
 * Mirrors the server-side rules in api/contact.js so the user gets instant
 * feedback. The server stays the source of truth — never trust this alone.
 */
export const validateContactForm = ({ name, email, message }) => {
  const errors = {};

  if (!name.trim()) errors.name = "Please enter your name.";
  if (!email.trim()) errors.email = "Please enter your email.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim()))
    errors.email = "That doesn't look like a valid email address.";

  if (!message.trim()) errors.message = "Please enter a message.";
  else if (message.trim().length < MIN_MESSAGE_LENGTH)
    errors.message = `Please write at least ${MIN_MESSAGE_LENGTH} characters.`;

  return errors;
};

export const sendContactMessage = async (values, { signal } = {}) => {
  const response = await fetch("/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(values),
    signal,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const error = new Error(data.error || "Something went wrong. Please try again.");
    error.status = response.status;
    error.fieldErrors = data.errors;
    throw error;
  }

  return data;
};
