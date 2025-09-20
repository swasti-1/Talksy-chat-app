"use client"

import { useSession } from "next-auth/react";
import { useEffect } from "react";
import { Session } from "next-auth";
import { signInWithCustomToken , signOut} from "firebase/auth";
import { auth } from "../../firebase";

async function syncFirebaseAuth(session: Session | null) {
  if (session?.firebaseToken) {
    try {
      await signInWithCustomToken(auth, session.firebaseToken);
      console.log("✅ Signed in to Firebase with custom token");
    } catch (error) {
      console.error("❌ Error signing in with custom token:", error);
    }
  } else {
    try {
      await signOut(auth);
      console.log("ℹ️ Signed out from Firebase");
    } catch (error) {
      console.error("❌ Error signing out from Firebase:", error);
    }
  }
}

export default function FirebaseAuthProvider({ children }: { children: React.ReactNode }) {
  const { data: session } = useSession();

  useEffect(() => {
    syncFirebaseAuth(session ?? null);
  }, [session]);

  return <>{children}</>;
}