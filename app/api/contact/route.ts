import nodemailer from "nodemailer";
import { getSmtpSettings } from "@/app/lib/db/settings";

const MAX_NAME_LENGTH = 120;
const MAX_EMAIL_LENGTH = 254;
const MAX_MESSAGE_LENGTH = 5000;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function errorResponse(error: string, status: number) {
  return Response.json({ error }, { status });
}

export async function POST(request: Request) {
  const saved = await getSmtpSettings();
  const host = saved?.host ?? process.env.SMTP_HOST ?? "smtp.gmail.com";
  const port = saved?.port ?? Number(process.env.SMTP_PORT ?? "465");
  const username = saved?.username ?? process.env.SMTP_USER;
  const password = saved?.password ?? process.env.SMTP_APP_PASSWORD;
  const recipient = saved?.recipient ?? process.env.CONTACT_TO_EMAIL;

  if (
    !username ||
    !password ||
    !recipient ||
    !Number.isInteger(port) ||
    port < 1 ||
    port > 65535
  ) {
    console.error("Contact email is not configured. Check SMTP and recipient environment variables.");
    return errorResponse("Email delivery is not configured. Please contact us by email.", 503);
  }

  if (!request.headers.get("content-type")?.includes("application/json")) {
    return errorResponse("Expected a JSON request.", 415);
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return errorResponse("Invalid request body.", 400);
  }

  if (!isRecord(payload)) {
    return errorResponse("Invalid request body.", 400);
  }

  const submission = payload;
  const name = typeof submission.name === "string" ? submission.name.trim() : "";
  const email = typeof submission.email === "string" ? submission.email.trim() : "";
  const message =
    typeof submission.message === "string" ? submission.message.trim() : "";

  if (
    !name ||
    name.length > MAX_NAME_LENGTH ||
    !email ||
    email.length > MAX_EMAIL_LENGTH ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    !message ||
    message.length > MAX_MESSAGE_LENGTH
  ) {
    return errorResponse("Please provide a valid name, email, and message.", 400);
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user: username, pass: password },
  });

  try {
    await transporter.sendMail({
      from: { name: "CAFO Website Contact", address: username },
      to: recipient,
      replyTo: email,
      subject: "New message from the CAFO website",
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    });
  } catch (error) {
    console.error(
      "Contact email delivery failed:",
      error instanceof Error ? error.name : "Unknown error",
    );
    return errorResponse("We couldn't send your message. Please try again later.", 502);
  }

  return Response.json({ ok: true });
}
