import { PrismaClient } from "@prisma/client";
import { randomBytes, scryptSync } from "crypto";

const prisma = new PrismaClient();

function hashPassword(password) {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

const email = process.env.OWNER_EMAIL;
const password = process.env.OWNER_PASSWORD;

if (!email || !password) {
  throw new Error("OWNER_EMAIL and OWNER_PASSWORD are required.");
}

await prisma.user.upsert({
  where: { email },
  update: {
    name: "Owner",
    role: "ROLE_OWNER",
    passwordHash: hashPassword(password)
  },
  data: {
    email,
    name: "Owner",
    role: "ROLE_OWNER",
    passwordHash: hashPassword(password)
  }
});

console.log(`Created ROLE_OWNER: ${email}`);

await prisma.$disconnect();
