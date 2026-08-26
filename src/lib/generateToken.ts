import prisma from "@/lib/prisma";
import { randomInt, randomUUID } from "node:crypto";

// generate verification token
export const generateVerificationToken = async (email: string) => {
  const verificationToken = await prisma.verificationToken.findFirst({
    where: { email },
  });

  if (verificationToken)
    await prisma.verificationToken.delete({
      where: { id: verificationToken.id },
    });

  const newVerificationToken = await prisma.verificationToken.create({
    data: {
      email,
      token: randomUUID(),
      expires: new Date(Date.now() + 60 * 60 * 1000),
    },
  });
  return newVerificationToken;
};

// generate reset password token
export const generateResetPasswordToken = async (email: string) => {
  const resetPasswordToken = await prisma.resetPasswordToken.findFirst({
    where: { email },
  });

  if (resetPasswordToken)
    await prisma.resetPasswordToken.delete({
      where: { id: resetPasswordToken.id },
    });

  const newResetPasswordToken = await prisma.resetPasswordToken.create({
    data: {
      email,
      token: randomUUID(),
      expires: new Date(Date.now() + 60 * 60 * 1000),
    },
  });
  return newResetPasswordToken;
};

// generate reset password token
// export const generateTwoStepToken = async (email: string) => {
//   const token = await prisma.twoStepToken.findFirst({
//     where: { email },
//   });

//   if (token)
//     await prisma.twoStepToken.delete({
//       where: { id: token.id },
//     });

//   const newToken = await prisma.twoStepToken.create({
//     data: {
//       email,
//       token: String(randomInt(100000, 1000000)),
//       expires: new Date(Date.now() + 60 * 60 * 1000),
//     },
//   });
//   return newToken;
// };
