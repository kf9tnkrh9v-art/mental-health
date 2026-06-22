import { PrismaClient } from "@prisma/client";
import { randomBytes, scryptSync } from "crypto";

const prisma = new PrismaClient();

function hashPassword(password) {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

const email = process.env.OWNER_EMAIL || "123";
const password = process.env.OWNER_PASSWORD || "123456";

await prisma.user.deleteMany({
  where: {
    OR: [{ role: "ROLE_OWNER" }, { email }]
  }
});

await prisma.user.create({
  data: {
    email,
    name: "Owner",
    role: "ROLE_OWNER",
    passwordHash: hashPassword(password)
  }
});

console.log(`Created ROLE_OWNER: ${email}`);

await prisma.$disconnect();
