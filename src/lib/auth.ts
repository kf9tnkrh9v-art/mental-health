import { PrismaAdapter } from "@next-auth/prisma-adapter";
import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GitHubProvider from "next-auth/providers/github";
import GoogleProvider from "next-auth/providers/google";

import { prisma } from "@/lib/db";
import { hashPassword, verifyPassword } from "@/lib/password";
import { ROLE_OWNER, ROLE_VISITOR, isOwnerEmail, roleForEmail } from "@/lib/roles";

const providers: NextAuthOptions["providers"] = [
  CredentialsProvider({
    name: "Owner Login",
    credentials: {
      email: { label: "Email", type: "text" },
      password: { label: "Password", type: "password" }
    },
    async authorize(credentials) {
      const email = credentials?.email?.trim();
      const password = credentials?.password || "";

      if (!email || !password || !isOwnerEmail(email)) {
        return null;
      }

      let user = await prisma.user.findUnique({
        where: {
          email
        }
      });

      if (!user) {
        try {
          user = await prisma.user.create({
            data: {
              email,
              name: "Owner",
              role: ROLE_OWNER,
              passwordHash: hashPassword(password)
            }
          });
        } catch {
          user = await prisma.user.findUnique({ where: { email } });
        }
      }

      if (!user || user.role !== ROLE_OWNER || !verifyPassword(password, user.passwordHash)) {
        return null;
      }

      return {
        id: user.id,
        email: user.email,
        name: user.name,
        image: user.image,
        role: user.role
      };
    }
  })
];

if (process.env.GITHUB_ID && process.env.GITHUB_SECRET) {
  providers.push(
    GitHubProvider({
      clientId: process.env.GITHUB_ID,
      clientSecret: process.env.GITHUB_SECRET
    })
  );
}

if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
  providers.push(
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET
    })
  );
}

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma),
  providers,
  session: {
    strategy: "jwt"
  },
  pages: {
    signIn: "/login"
  },
  events: {
    async createUser({ user }) {
      if (!isOwnerEmail(user.email)) return;

      await prisma.user.update({
        where: {
          id: user.id
        },
        data: {
          role: ROLE_OWNER
        }
      });
    }
  },
  callbacks: {
    async signIn({ user }) {
      if (!isOwnerEmail(user.email)) {
        return false;
      }

      if (user.id) {
        await prisma.user.update({
          where: {
            id: user.id
          },
          data: {
            role: ROLE_OWNER
          }
        });
      }

      return true;
    },
    async jwt({ token, user }) {
      const email = user?.email || token.email;
      token.role = roleForEmail(email);
      return token;
    },
    session({ session, token }) {
      if (session.user) {
        session.user.id = token.sub || "";
        session.user.role = token.role === ROLE_OWNER ? ROLE_OWNER : ROLE_VISITOR;
      }
      return session;
    }
  }
};
