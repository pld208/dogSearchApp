import { createClient } from "./client";

// Starts Google sign-in and returns the user to the page they were on.
export async function signInWithGoogle() {
  const { error } = await createClient().auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(window.location.pathname)}`,
    },
  });
  if (error) console.error("Google sign-in failed:", error);
}
