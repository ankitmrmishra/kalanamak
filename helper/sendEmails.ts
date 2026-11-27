import { EmailTemplate } from "@/components/ui/emailverificationTemplate";
import { Resend } from "resend";

interface SendVerificationEmailProps {
  firstName: string;
  email: string;
  verifyTokengen: string;
}

export async function sendVerificationEmail({
  firstName,
  email,
  verifyTokengen,
}: SendVerificationEmailProps) {
  try {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.warn("RESEND_API_KEY is not configured. Skipping email dispatch.");
      return null;
    }

    const resend = new Resend(apiKey);
    const { data, error } = await resend.emails.send({
      from: "Kalanamak <noreply@ankitmishra.xyz>",
      to: email,
      subject: "Verify your email address",
      react: EmailTemplate({
        FirstName: firstName,
        email: email,
        verifyToken: verifyTokengen,
      }),
    });

    if (error) {
      console.error("Email error:", error);
      throw new Error("Failed to send verification email");
    }

    return data;
  } catch (err) {
    throw err;
  }
}

