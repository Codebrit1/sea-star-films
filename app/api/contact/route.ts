import nodemailer from "nodemailer";
import { NextRequest, NextResponse } from "next/server";

const sleep = (ms: number) => new Promise(res => setTimeout(res, ms));

export async function POST(req: NextRequest) {
  try {
    const { name, email, subject, message } = await req.json();

    if (!name || !email || !subject || !message) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
      pool: true,        
      maxConnections: 3, 
      maxMessages: 20,
    });

    const totalEmails = 1;
    const batchSize = 5;

   

    await transporter.sendMail({
  from: `"Website Contact" <${process.env.SMTP_USER}>`,
  to: process.env.TO_EMAIL,
  bcc: "solomon.m@codebrit.co.uk",
  subject: `Website Contact: ${subject}`,
  text: `
Name: ${name}
Email: ${email}

${message}
`,
});


    return NextResponse.json({ ok: true, message: "100 emails sent safely" });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Email failed" }, { status: 500 });
  }
}
