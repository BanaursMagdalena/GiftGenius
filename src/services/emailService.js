import emailjs from "emailjs-com";

export async function sendGiftIdeaEmail({ toEmail, userName, idea }) {
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

  const templateParams = {
    to_email: toEmail,
    to_name: userName || "GiftGenius User",
    gift_idea: idea,
  };

  return emailjs.send(serviceId, templateId, templateParams, publicKey);
}
