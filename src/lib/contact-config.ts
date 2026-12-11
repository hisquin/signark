import { z } from "zod";
// Set these public business destinations once the owner supplies them.
export const contactConfig = { email: "kampusagency@gmail.com", whatsapp: "" };
export function enquiryLinks(email: string, whatsapp: string, message: string) {
  const body = z.string().max(16000).parse(message);
  const validEmail = z.email().max(255).safeParse(email.trim());
  const validPhone = z.string().regex(/^\+?[1-9]\d{6,14}$/).safeParse(whatsapp.trim());
  return {
    email: validEmail.success ? `mailto:${validEmail.data}?subject=${encodeURIComponent("ARKON SIGNAL — Project enquiry")}&body=${encodeURIComponent(body)}` : null,
    whatsapp: validPhone.success ? `https://wa.me/${validPhone.data.replace(/^\+/, "")}?text=${encodeURIComponent(body)}` : null,
  };
}
