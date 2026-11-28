"use client";
import React, { useEffect, useState } from "react";
import { Alert, Avatar, Box, Button, IconButton, Menu, MenuItem, Snackbar, Tooltip, Typography } from "@mui/material";
import GoogleIcon from "@mui/icons-material/Google";
import type { User } from "@supabase/supabase-js";
import { createClient } from "@/src/lib/supabase/client";
import { signInWithGoogle } from "@/src/lib/supabase/sign-in";

// Set just before the post-sign-out reload so the toast can show afterwards.
const SIGNED_OUT_FLAG = "dogSearch:signedOut";

export default function AuthButton() {
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);
  const [menuAnchor, setMenuAnchor] = useState<HTMLElement | null>(null);
  const [showSignedOutToast, setShowSignedOutToast] = useState(false);

  // The client is created in the browser only (it's a singleton there),
  // so server prerendering never needs the Supabase keys.
  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user);
      setReady(true);
      // Show the "signed out" toast once, after the reload that follows sign-out.
      if (sessionStorage.getItem(SIGNED_OUT_FLAG)) {
        sessionStorage.removeItem(SIGNED_OUT_FLAG);
        setShowSignedOutToast(true);
      }
    });
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });
    return () => listener.subscription.unsubscribe();
  }, []);

  const signOut = async () => {
    setMenuAnchor(null);
    const { error } = await createClient().auth.signOut();
    if (error) {
      console.error("Sign out failed:", error);
      return;
    }
    sessionStorage.setItem(SIGNED_OUT_FLAG, "1");
    // Reload so favorites switch back to this browser's guest list.
    window.location.reload();
  };

  const signedOutToast = (
    <Snackbar
      open={showSignedOutToast}
      autoHideDuration={4000}
      onClose={(_e, reason) => {
        if (reason !== "clickaway") setShowSignedOutToast(false);
      }}
      anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
    >
      <Alert severity="success" variant="standard" onClose={() => setShowSignedOutToast(false)}>
        You have successfully signed out
      </Alert>
    </Snackbar>
  );

  if (!ready) return null;

  if (!user) {
    return (
      <>
        {signedOutToast}
        <Button
          color="inherit"
          startIcon={<GoogleIcon />}
          onClick={signInWithGoogle}
          aria-label="Login with Google"
          // Icon only on phones so the navbar fits
          sx={{
            flexShrink: 0,
            minWidth: 0,
            "& .MuiButton-startIcon": { mr: { xs: 0, sm: 1 } },
          }}
        >
          <Box component="span" sx={{ display: { xs: "none", sm: "inline" } }}>
            Login
          </Box>
        </Button>
      </>
    );
  }

  const name = user.user_metadata?.full_name ?? user.email ?? "Account";
  const avatarUrl = user.user_metadata?.avatar_url as string | undefined;

  return (
    <>
      <Tooltip title={name}>
        <IconButton onClick={(e) => setMenuAnchor(e.currentTarget)} sx={{ p: 0 }}>
          <Avatar src={avatarUrl} alt={name} slotProps={{ img: { referrerPolicy: "no-referrer" } }}>
            {name.charAt(0).toUpperCase()}
          </Avatar>
        </IconButton>
      </Tooltip>
      <Menu anchorEl={menuAnchor} open={Boolean(menuAnchor)} onClose={() => setMenuAnchor(null)}>
        <MenuItem disabled>
          <Typography variant="body2">{user.email}</Typography>
        </MenuItem>
        <MenuItem onClick={signOut}>Sign out</MenuItem>
      </Menu>
    </>
  );
}
