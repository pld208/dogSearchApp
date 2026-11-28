"use client";
import { Alert, Button, Snackbar } from "@mui/material";
import GoogleIcon from "@mui/icons-material/Google";
import { signInWithGoogle } from "@/src/lib/supabase/sign-in";

interface LoginRequiredToastProps {
  open: boolean;
  onClose: () => void;
}

// Shown when a signed-out user tries to favorite a breed.
export const LoginRequiredToast: React.FC<LoginRequiredToastProps> = ({ open, onClose }) => (
  <Snackbar
    open={open}
    autoHideDuration={6000}
    onClose={(_e, reason) => {
      if (reason !== "clickaway") onClose();
    }}
    anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
  >
    <Alert
      severity="info"
      action={
        <Button color="inherit" size="small" startIcon={<GoogleIcon />} onClick={signInWithGoogle}>
          Log in
        </Button>
      }
    >
      Log in to save your favorite dog breeds
    </Alert>
  </Snackbar>
);
