import { FirestoreAdapter } from "@auth/firebase-adapter";
import { NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import { adminAuth, adminDb } from "./firebase-admin";

export const authOptions: NextAuthOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],
  session: {
    strategy: "jwt",
  },
  callbacks: {
    async jwt({ user, token }) {
      if (user) {
        // Ensure the JWT always carries the user ID
        token.sub = user.id ?? token.sub;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user && token.sub) {
        // Attach user ID to session
        session.user.id = token.sub;

        // Generate Firebase custom token
        try {
          session.firebaseToken = await adminAuth.createCustomToken(token.sub);
        } catch (e) {
          console.error("❌ Failed to create Firebase custom token:", e);
        }
      }
      return session;
    },
  },
  // Optional: only needed if you want to persist users/sessions in Firestore
  adapter: FirestoreAdapter(adminDb),
};
