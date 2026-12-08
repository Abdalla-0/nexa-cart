import "dotenv/config";
import bcrypt from "bcryptjs";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";
import { DEMO_EMAIL, DEMO_PASSWORD } from "@/constants/variables";

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error("DATABASE_URL is not set");
}

const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

async function main() {
  const hashedPassword = await bcrypt.hash(DEMO_PASSWORD, 10);

  const demoUser = await prisma.user.upsert({
    where: { email: DEMO_EMAIL },
    update: {
      name: "Demo Admin",
      password: hashedPassword,
      emailVerified: new Date(),
      role: "USER",
      status: "ACTIVE",
    },
    create: {
      name: "Demo Admin",
      email: DEMO_EMAIL,
      password: hashedPassword,
      emailVerified: new Date(),
      role: "USER",
      status: "ACTIVE",
    },
  });

  console.log("Demo user ready:", demoUser.email);
}

main()
  .catch((e) => {
    console.error("Failed to seed demo user:", e);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
