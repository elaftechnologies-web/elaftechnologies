import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import project_data from "@/data/projects-data";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, phone, company, notes, projectTitle, projectSlug } = body;

    if (!name?.trim() || !email?.trim() || !phone?.trim() || !projectSlug?.trim()) {
      return NextResponse.json(
        { error: "Name, email, phone, and project selection are required." },
        { status: 400 }
      );
    }

    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;

    if (!smtpUser || !smtpPass) {
      return NextResponse.json(
        {
          error:
            "SMTP is not configured yet. Please set SMTP_USER and SMTP_PASS in .env.local.",
        },
        { status: 500 }
      );
    }

    const smtpHost = process.env.SMTP_HOST || "smtp.gmail.com";
    const smtpPort = Number(process.env.SMTP_PORT || 465);
    const recipient = process.env.SMTP_TO || "elaftechnologies@gmail.com";

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const project = project_data.find((p) => p.slug === projectSlug);
    const demoUrl = project?.liveUrl || `/project-details?slug=${projectSlug}`;

    await transporter.sendMail({
      from: `"Elaf Technologies Demo Request" <${smtpUser}>`,
      to: recipient,
      replyTo: email.trim(),
      subject: `New Demo Request: ${projectTitle || projectSlug} — ${name.trim()}`,
      text: [
        `New Demo Request from Elaf Technologies Portfolio`,
        `--------------------------------------------------`,
        `Project: ${projectTitle || projectSlug}`,
        `Name: ${name.trim()}`,
        `Email: ${email.trim()}`,
        `Phone / WhatsApp: ${phone.trim()}`,
        `Company: ${company?.trim() || "N/A"}`,
        `Notes: ${notes?.trim() || "N/A"}`,
      ].join("\n"),
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden;">
          <div style="background: #071A40; color: #ffffff; padding: 20px 24px;">
            <h2 style="margin: 0; font-size: 20px;">New Demo Request — Elaf Technologies</h2>
          </div>
          <div style="padding: 24px; color: #1e293b; line-height: 1.6;">
            <p style="margin-top: 0;">A visitor has requested a demo for <strong>${projectTitle || projectSlug}</strong>.</p>
            <table style="width: 100%; border-collapse: collapse; margin-top: 12px;">
              <tr><td style="padding: 8px 0; font-weight: bold; width: 140px;">Name:</td><td>${name.trim()}</td></tr>
              <tr><td style="padding: 8px 0; font-weight: bold;">Email:</td><td>${email.trim()}</td></tr>
              <tr><td style="padding: 8px 0; font-weight: bold;">Phone:</td><td>${phone.trim()}</td></tr>
              <tr><td style="padding: 8px 0; font-weight: bold;">Company:</td><td>${company?.trim() || "N/A"}</td></tr>
              <tr><td style="padding: 8px 0; font-weight: bold;">Notes:</td><td>${notes?.trim() || "N/A"}</td></tr>
            </table>
          </div>
        </div>
      `,
    });

    return NextResponse.json({
      ok: true,
      demoUrl,
      projectTitle: project?.title || projectTitle,
    });
  } catch (error) {
    console.error("Book demo SMTP error:", error);
    return NextResponse.json(
      { error: "Failed to send demo request. Please check your SMTP settings." },
      { status: 500 }
    );
  }
}

