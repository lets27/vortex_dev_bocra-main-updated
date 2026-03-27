import nodemailer from "nodemailer";
import {
  buildComplaintEmailHtml,
  buildComplaintEmailText,
  type EmailTemplateProps,
} from "@/components/email-template";

export const runtime = "nodejs";

const gmailUser = process.env.GMAIL_USER;
const gmailAppPassword = process.env.GMAIL_APP_PASSWORD;

type ComplaintEmailPayload = EmailTemplateProps & {
  referenceNumber: string;
  trackingToken: string;
  operatorName: string;
  category: string;
  consumerEmail: string;
};

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function validatePayload(payload: unknown): payload is ComplaintEmailPayload {
  if (!payload || typeof payload !== "object") {
    return false;
  }

  const record = payload as Record<string, unknown>;
  return (
    isNonEmptyString(record.referenceNumber) &&
    isNonEmptyString(record.trackingToken) &&
    isNonEmptyString(record.operatorName) &&
    isNonEmptyString(record.category) &&
    isNonEmptyString(record.consumerEmail)
  );
}

function buildFromAddress(user: string): string {
  return `BOCRA <${user}>`;
}

export async function POST(request: Request) {
  if (!gmailUser) {
    return Response.json({ error: "Missing GMAIL_USER." }, { status: 500 });
  }

  if (!gmailAppPassword) {
    return Response.json({ error: "Missing GMAIL_APP_PASSWORD." }, { status: 500 });
  }

  const body = await request.json();

  if (!validatePayload(body)) {
    return Response.json(
      {
        error:
          "Invalid payload. referenceNumber, trackingToken, operatorName, category, and consumerEmail are required.",
      },
      { status: 400 },
    );
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: gmailUser,
      pass: gmailAppPassword,
    },
  });

  const html = buildComplaintEmailHtml(body);
  const text = buildComplaintEmailText(body);

  try {
    await transporter.verify();

    const result = await transporter.sendMail({
      from: buildFromAddress(gmailUser),
      to: body.consumerEmail,
      subject: `BOCRA complaint received: ${body.referenceNumber}`,
      text,
      html,
    });

    return Response.json({
      messageId: result.messageId,
      accepted: result.accepted,
      rejected: result.rejected,
      response: result.response,
    });
  } catch (error) {
    console.error("Failed to send complaint notification email.", error);

    return Response.json(
      { error: "Failed to send complaint notification email." },
      { status: 500 },
    );
  }
}
