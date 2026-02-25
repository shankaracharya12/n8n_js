
import type { NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";
import { verifyCredentials, verifyCustomer } from "./auth-utils";

declare module "next-auth" {
  interface Session {
    user: {
      email?: string;
      role?: "admin" | "customer";
      name?: string | null;
      image?: string | null;
    };
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    email?: string;
    role?: "admin" | "customer";
  }
}

export const authOptions: NextAuthOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    }),
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;

        const email = credentials.email;
        const password = credentials.password;

        // 1. Check if Admin
        const isAdmin = await verifyCredentials(email, password);
        if (isAdmin) {
          return {
            id: "admin",
            email: email,
            name: "Admin",
            role: "admin",
          };
        }

        // 2. Check if Customer
        const customer = await verifyCustomer(email, password);
        if (customer) {
          return {
            id: customer.id,
            email: customer.email,
            name: customer.name || "Customer",
            role: "customer",
          };
        }

        return null;
      },
    }),
  ],
  secret: process.env.NEXTAUTH_SECRET,
  callbacks: {
    async signIn() {
      // Allow all Google logins (customers)
      // We can add specific logic here if we want to block certain domains, etc.
      return true;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.email = token.email as string;
        session.user.role = token.role || "customer"; // Default to customer if not set (e.g. Google login)
        
        // Override role if it's the known admin email
        const adminEmail = "oracletech222@gmail.com";
        if (session.user.email === adminEmail || session.user.email === process.env.ADMIN_EMAIL) {
          session.user.role = "admin";
        }
      }
      return session;
    },
    async jwt({ token, user }) {
      if (user) {
        token.email = user.email;
        // @ts-expect-error role is not defined in User type but we added it in authorize
        token.role = user.role;
      }
      return token;
    },
  },
  pages: {
    signIn: "/login", // Redirect to our custom login page
    error: "/login",
  },
};
