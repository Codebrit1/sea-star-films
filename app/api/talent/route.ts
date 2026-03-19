// app/api/talent/route.ts
import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs"; // ensure Node runtime for formData support

function getEnv(name: string): string {
  const v = process.env[name];
  if (!v) throw new Error(`Missing env var: ${name}`);
  return v;
}

export async function POST(req: Request) {
  try {
    // parse form data
    const formData = await req.formData();

    // helper to read text fields (empty string if not present)
    const getText = (key: string) => {
      const v = formData.get(key);
      return v === null ? "" : String(v);
    };

    const name = getText("name");
    const email = getText("email");
    const phone = getText("phone");
    const video_link = getText("video_link");
    const video_note = getText("video_note");
    const socials = getText("socials");

    // collect roles from checkboxes
    const roles: string[] = [];
    ["role_director", "role_producer", "role_writer", "role_actor", "role_crew", "role_other_check"].forEach((k) => {
      const v = formData.get(k);
      if (v) roles.push(String(v));
    });
    const role_other_text = getText("role_other_text");
    if (role_other_text) roles.push(role_other_text);

    // handle file (cv) - may be null
    const cvFile = formData.get("cv") as File | null;

    // Build email HTML and text
    const html = `
      <h2>New Talent Submission</h2>
      <p><strong>Name:</strong> ${escapeHtml(name)}</p>
      <p><strong>Email:</strong> ${escapeHtml(email)}</p>
      <p><strong>Phone:</strong> ${escapeHtml(phone)}</p>
      <p><strong>Roles:</strong> ${roles.length ? escapeHtml(roles.join(", ")) : "—"}</p>
      <p><strong>Video Link:</strong> ${escapeHtml(video_link)}</p>
      <p><strong>Video Note:</strong><br/> ${escapeHtml(video_note).replace(/\n/g, "<br/>")}</p>
      <p><strong>Socials:</strong><br/> ${escapeHtml(socials).replace(/\n/g, "<br/>")}</p>
    `;
    const text = `
New Talent Submission

Name: ${name}
Email: ${email}
Phone: ${phone}
Roles: ${roles.join(", ")}
Video Link: ${video_link}

Video Note:
${video_note}

Socials:
${socials}
    `;

    // create transporter using env vars
    const host = getEnv("SMTP_HOST");
    const port = Number(process.env.SMTP_PORT ?? 465);
    const secure = (process.env.SMTP_SECURE ?? "true") === "true";
    const user = getEnv("SMTP_USER");
    const pass = getEnv("SMTP_PASS");
    const toEmail = process.env.TO_EMAIL ?? getEnv("SMTP_USER");

    const transporter = nodemailer.createTransport({
      host,
      port,
      secure,
      auth: { user, pass },
    });

    // verify transporter (optional but helpful)
    try {
      await transporter.verify();
      console.log("SMTP verified");
    } catch (verErr) {
      console.error("SMTP verification failed:", verErr);
      return NextResponse.json({ error: "SMTP verification failed. Check credentials." }, { status: 500 });
    }

    const attachments: { filename: string; content: Buffer }[] = [];

    if (cvFile && (cvFile as any).size && (cvFile as any).name) {
      // File has arrayBuffer() in modern Node runtime
      const arrayBuffer = await cvFile.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      attachments.push({ filename: (cvFile as any).name ?? "cv.pdf", content: buffer });
    }

    // send mail
    const info = await transporter.sendMail({
      from: `"Website Talent Form" <${user}>`,
      to: toEmail,
      subject: `New Talent Submission: ${name || email}`,
    
      text,
      html,
      attachments: attachments.map((a) => ({ filename: a.filename, content: a.content })),
    });

    console.log("Talent email sent:", info.messageId);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Talent API error:", err);
    return NextResponse.json({ error: "Failed to send talent submission" }, { status: 500 });
  }
}

// small helper to escape HTML
function escapeHtml(str: string) {
  return (str || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
