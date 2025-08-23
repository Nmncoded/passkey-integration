import { AuthOptions } from "next-auth";
import AppleProvider from "next-auth/providers/apple";
import CredentialsProvider from "next-auth/providers/credentials";
import FacebookProvider from "next-auth/providers/facebook";
import GoogleProvider from "next-auth/providers/google";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      name?: string | null;
      email?: string | null;
      image?: string | null;
    };
  }
}

interface PasskeyCredential {
  id: string;
  publicKey: string;
  counter: number;
  userId: string;
}

// Mock database - replace with your actual database
export const users = new Map();
export const passkeys = new Map<string, PasskeyCredential[]>();

export const rpName = "proway-passkeys";
export const rpID = process.env.RP_ID || "localhost";
export const origin = process.env.NEXTAUTH_URL || "http://localhost:3000";

type RegistrationResponse = {
  id: string;
  publicKey: string;
  counter: number;
};

type PasskeyAuthorizeCredentials = {
  response?: string | RegistrationResponse;
  email?: string;
  type?: "registration" | "authentication";
};

export const authOptions: AuthOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
    FacebookProvider({
      clientId: process.env.FACEBOOK_CLIENT_ID!,
      clientSecret: process.env.FACEBOOK_CLIENT_SECRET!,
    }),
    AppleProvider({
      clientId: process.env.APPLE_CLIENT_ID!,
      clientSecret: process.env.APPLE_CLIENT_SECRET!,
    }),
    CredentialsProvider({
      id: "passkey",
      name: "Passkey",
      credentials: {},
      async authorize(credentials, _req) {
        try {
          void _req;
          const { response, email, type } = ((credentials ?? {}) as PasskeyAuthorizeCredentials);

          if (type === "registration") {
            // Handle passkey registration
            const user = users.get(email) || {
              id: Date.now().toString(),
              email,
            };
            users.set(email, user);

            // Store the passkey credential
            const userPasskeys = passkeys.get(user.id) || [];
            const registrationResponse = response as RegistrationResponse;
            userPasskeys.push({
              id: registrationResponse.id,
              publicKey: registrationResponse.publicKey,
              counter: registrationResponse.counter,
              userId: user.id,
            });
            passkeys.set(user.id, userPasskeys);

            return {
              id: user.id,
              email: user.email,
              name: user.email,
            };
          } else if (type === "authentication") {
            // Handle passkey authentication
            const parsedResponse = JSON.parse(response as string);

            // Find user by credential ID
            let authenticatedUser = null;
            for (const [userId, userPasskeys] of passkeys.entries()) {
              const credential = userPasskeys.find(
                pk => pk.id === parsedResponse.id
              );
              if (credential) {
                authenticatedUser = users.get(
                  Array.from(users.entries()).find(([, u]) => u.id === userId)?.[0]
                );
                break;
              }
            }

            if (authenticatedUser) {
              return {
                id: authenticatedUser.id,
                email: authenticatedUser.email,
                name: authenticatedUser.email,
              };
            }
          }

          return null;
        } catch {
          // console.error("Auth error:", error);
          return null;
        }
      },
    }),
  ],
  pages: {
    signIn: "/signin",
    error: "/auth/error",
    signOut: "/signin",
  },
  session: {
    strategy: "jwt",
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
      }
      return session;
    },
    async redirect({ baseUrl }) {
      return baseUrl;
    },
  },
  events: {
    async signOut() {},
  },
};
