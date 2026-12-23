import { NextResponse } from "next/server";
import { profile } from "@/data/portfolio";

type Payload = {
  name?: string;
  email?: string;
  company?: string;
  role?: string;
  workMode?: string;
  message?: string;
  website?: string;
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(req: Request) {
  let body: Payload;
  try {
    body = (await req.json()) as Payload;
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  // Honeypot field: silently ignore automated bot submissions
  if (body.website && body.website.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  const name = (body.name ?? "").trim();
  const email = (body.email ?? "").trim();
  const company = (body.company ?? "").trim();
  const role = (body.role ?? "").trim();
  const workMode = (body.workMode ?? "").trim();
  const message = (body.message ?? "").trim();

  if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { error: "Please provide a valid name and work email address." },
      { status: 400 }
    );
  }

  if (!company) {
    return NextResponse.json({ error: "Please enter your company name." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "Email service is not configured yet (missing RESEND_API_KEY)." },
      { status: 503 }
    );
  }

  const toEmail = process.env.CONTACT_TO_EMAIL || profile.email;
  const fromEmail = process.env.RESEND_FROM_EMAIL || "Krunal Portfolio <onboarding@resend.dev>";

  const subject = `[HR Shortlist] ${company} — ${role || "Backend Role"} (${name})`;

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeCompany = escapeHtml(company);
  const safeRole = escapeHtml(role || "Not specified");
  const safeWorkMode = escapeHtml(workMode || "Not specified");
  const safeMessage = escapeHtml(message || "No additional notes provided.").replace(/\n/g, "<br />");

  const html = `
    <div style="font-family:system-ui,-apple-system,sans-serif;max-width:560px;margin:0 auto;padding:24px;border:1px solid #e4e4e7;border-radius:12px;background:#ffffff;color:#18181b;">
      <p style="margin:0 0 8px;font-size:12px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#d97706;">New HR Shortlist</p>
      <h2 style="margin:0 0 16px;font-size:20px;">${safeCompany} shortlisted you</h2>
      <table style="width:100%;border-collapse:collapse;font-size:14px;">
        <tr><td style="padding:8px 0;color:#71717a;width:130px;">HR / Recruiter</td><td style="padding:8px 0;font-weight:600;">${safeName}</td></tr>
        <tr><td style="padding:8px 0;color:#71717a;">Work Email</td><td style="padding:8px 0;"><a href="mailto:${safeEmail}" style="color:#d97706;">${safeEmail}</a></td></tr>
        <tr><td style="padding:8px 0;color:#71717a;">Company</td><td style="padding:8px 0;font-weight:600;">${safeCompany}</td></tr>
        <tr><td style="padding:8px 0;color:#71717a;">Role / Stack</td><td style="padding:8px 0;">${safeRole}</td></tr>
        <tr><td style="padding:8px 0;color:#71717a;">Work Mode</td><td style="padding:8px 0;">${safeWorkMode}</td></tr>
      </table>
      <div style="margin-top:16px;padding:14px;border-radius:8px;background:#faf8f5;border:1px solid #e4e4e7;font-size:14px;line-height:1.5;">
        <strong style="display:block;margin-bottom:6px;font-size:12px;text-transform:uppercase;color:#71717a;">Notes / Interview Details</strong>
        ${safeMessage}
      </div>
    </div>
  `;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject,
        html,
      }),
    });

    if (!res.ok) {
      const errText = await res.text();
      console.error("Resend API error:", res.status, errText);
      return NextResponse.json(
        { error: "Failed to deliver email. Please try again or email directly." },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Resend request failed:", error);
    return NextResponse.json(
      { error: "Network error while sending email. Please try again." },
      { status: 502 }
    );
  }
}
