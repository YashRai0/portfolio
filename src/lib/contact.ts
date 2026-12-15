import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { SITE_CONFIG } from "./siteConfig";
import { normalizeEnvValue } from "./utils";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(100),
  email: z.string().trim().toLowerCase().email("Please enter a valid email address").max(150),
  phone: z.string().trim().max(25).optional(),
  projectType: z.string().trim().min(1, "Please select a project type"),
  message: z.string().trim().min(10, "Message must be at least 10 characters").max(2000),
  honeypot: z.string().max(0, "Bot detected").optional(),
});

export type ContactFormData = z.infer<typeof contactSchema>;

export interface ContactResponse {
  success: boolean;
  message: string;
  error?: string;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

async function postResendEmail(
  apiKey: string,
  payload: {
    from: string;
    to: string[];
    reply_to?: string;
    subject: string;
    html: string;
    text: string;
  }
): Promise<boolean> {
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      signal: AbortSignal.timeout(8000),
      headers: {
        "content-type": "application/json",
        authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const errBody = await res.text().catch(() => "");
      console.error("[Resend Error]", res.status, errBody.slice(0, 200));
      return false;
    }

    return true;
  } catch (err: any) {
    console.error("[Resend Error]", err?.message || err);
    return false;
  }
}

async function sendResendNotification(data: ContactFormData): Promise<{ sent: boolean; configured: boolean }> {
  const apiKey = normalizeEnvValue(process.env.RESEND_API_KEY);
  if (!apiKey) {
    return { sent: false, configured: false };
  }

  const fromEmail =
    normalizeEnvValue(process.env.RESEND_FROM_EMAIL) ?? "Yash Rai <contact@yashrai.cv>";
  const toEmail = normalizeEnvValue(process.env.CONTACT_TO_EMAIL) ?? SITE_CONFIG.inboxEmail;

  const safeName = escapeHtml(data.name);
  const safeEmail = escapeHtml(data.email);
  const safePhone = escapeHtml(data.phone || "Not provided");
  const safeProjectType = escapeHtml(data.projectType);
  const safeMessage = escapeHtml(data.message).replace(/\n/g, "<br />");

  const ownerHtml = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; color: #18181b;">
      <h2 style="margin-bottom: 16px; color: #f97316;">New Portfolio Enquiry</h2>
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 16px;">
        <tr><td style="padding: 6px 0; font-weight: 600; width: 130px;">Name:</td><td>${safeName}</td></tr>
        <tr><td style="padding: 6px 0; font-weight: 600;">Email:</td><td><a href="mailto:${safeEmail}">${safeEmail}</a></td></tr>
        <tr><td style="padding: 6px 0; font-weight: 600;">Phone:</td><td>${safePhone}</td></tr>
        <tr><td style="padding: 6px 0; font-weight: 600;">Project Type:</td><td>${safeProjectType}</td></tr>
      </table>
      <div style="padding: 14px; background: #f4f4f5; border-radius: 8px; line-height: 1.6;">
        ${safeMessage}
      </div>
    </div>
  `.trim();

  const ownerText = [
    "New Portfolio Enquiry",
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Phone: ${data.phone || "Not provided"}`,
    `Project Type: ${data.projectType}`,
    "",
    "Message:",
    data.message,
  ].join("\n");

  const ownerSent = await postResendEmail(apiKey, {
    from: fromEmail,
    to: [toEmail],
    reply_to: data.email,
    subject: `New Portfolio Enquiry: ${data.projectType} — ${data.name}`,
    html: ownerHtml,
    text: ownerText,
  });

  if (ownerSent && data.email !== toEmail) {
    const replyHtml = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 580px; margin: 0 auto; color: #18181b; line-height: 1.6;">
        <h2 style="margin-bottom: 12px; color: #f97316;">Thanks for reaching out, ${safeName}!</h2>
        <p>I've received your message regarding <strong>${safeProjectType}</strong> and will get back to you within 24 hours.</p>
        <div style="margin: 16px 0; padding: 14px; background: #f4f4f5; border-radius: 8px; font-size: 14px; color: #3f3f46;">
          ${safeMessage}
        </div>
        <p style="font-size: 14px; color: #52525b;">
          Best regards,<br />
          <strong>Yash Rai</strong><br />
          <a href="${SITE_CONFIG.url}" style="color: #f97316; text-decoration: none;">${SITE_CONFIG.url}</a>
        </p>
      </div>
    `.trim();

    const replyText = [
      `Hi ${data.name},`,
      "",
      `Thanks for reaching out regarding ${data.projectType}. I've received your message and will reply within 24 hours.`,
      "",
      "Your message:",
      data.message,
      "",
      "Best regards,",
      "Yash Rai",
      SITE_CONFIG.url,
    ].join("\n");

    await postResendEmail(apiKey, {
      from: fromEmail,
      to: [data.email],
      reply_to: SITE_CONFIG.email,
      subject: `Re: Your enquiry (${data.projectType}) — Yash Rai`,
      html: replyHtml,
      text: replyText,
    });
  }

  return { sent: ownerSent, configured: true };
}

export const submitContactForm = createServerFn({ method: "POST" })
  .validator((data: unknown) => {
    return contactSchema.parse(data);
  })
  .handler(async ({ data }): Promise<ContactResponse> => {
    try {
      // Spam honeypot verification
      if (data.honeypot && data.honeypot.length > 0) {
        return {
          success: false,
          message: "Submission flagged by anti-spam filter.",
        };
      }

      // Log server-side record securely
      console.log("[Contact Submission Received]", {
        name: data.name,
        email: data.email,
        phone: data.phone || "Not provided",
        projectType: data.projectType,
        messageLength: data.message.length,
        timestamp: new Date().toISOString(),
      });

      // 1. Save to Supabase if configured
      let savedToDb = false;
      const supabaseUrl = normalizeEnvValue(process.env.VITE_SUPABASE_URL);
      const supabaseKey = normalizeEnvValue(process.env.VITE_SUPABASE_ANON_KEY);

      if (supabaseUrl && supabaseKey) {
        try {
          const { createClient } = await import("@supabase/supabase-js");
          const client = createClient(supabaseUrl, supabaseKey);
          const { error: dbError } = await client.from("contact_submissions").insert({
            name: data.name,
            email: data.email,
            phone: data.phone || null,
            project_type: data.projectType,
            message: data.message,
            created_at: new Date().toISOString(),
          });
          if (dbError) {
            console.warn("[Contact DB Save Note]", dbError.message);
          } else {
            savedToDb = true;
          }
        } catch (dbErr) {
          console.warn("[Contact DB Save Note]", dbErr);
        }
      }

      // 2. Send email notification via Resend
      const emailResult = await sendResendNotification(data);

      if (!emailResult.sent && !savedToDb) {
        return {
          success: false,
          message: emailResult.configured
            ? `Unable to deliver your message right now. Please email Yash directly at ${SITE_CONFIG.email}.`
            : `Contact form email delivery isn't configured yet. Please email Yash directly at ${SITE_CONFIG.email}.`,
        };
      }

      return {
        success: true,
        message: "Thank you! Your message has been received. Yash will respond to your email within 24 hours.",
      };
    } catch (err: any) {
      console.error("[Contact Form Error]", err);
      return {
        success: false,
        message: `Unable to process your enquiry. Please reach Yash directly at ${SITE_CONFIG.email}.`,
        error: err.message || "Unknown error",
      };
    }
  });
