import { Routes } from "@/constants/enums";
import { BASE_URL } from "@/constants/variables";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

// send verification email
export const sendVerificationEmail = async (email: string, token: string) => {
  const link = `${BASE_URL}${Routes.VERIFY}?token=${token}`;

  try {
    await resend.emails.send({
      from: "onboarding@resend.dev",
      to: email,
      subject: "Verify your email",
      html: `<div><a href="${link}">Click here to verify your email</a></div>`,
    });
  } catch (error) {
    console.error("Verify email error:", error);
  }
};

// send reset password email
export const sendResetPasswordEmail = async (email: string, token: string) => {
  const link = `${BASE_URL}${Routes.RESET_PASSWORD}?token=${token}`;
  try {
    await resend.emails.send({
      from: "onboarding@resend.dev",
      to: email,
      subject: "Reset your password",
      html: `<div><a href="${link}">Click here to reset your password</a></div>`,
    });
  } catch (error) {
    console.error("Reset password email error:", error);
  }
};

// send two step email
export const sendTwoStepEmail = async (email: string, token: string) => {
  try {
    await resend.emails.send({
      from: "onboarding@resend.dev",
      to: email,
      subject: "Two Step Code",
      html: `
    <div>
    <h1>Code: ${token}</h1>
    </div>
    `,
    });
  } catch (error) {
    console.error("Email error:", error);
  }
};
