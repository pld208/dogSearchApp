import { alpha, createTheme } from "@mui/material/styles";

// Brand colors used everywhere in the app.
const GREEN = "#085726";
const GREEN_LIGHT = "#5fbf7f"; // primary in dark mode, readable on dark glass
const AMBER = "#dea037";
const INK = "#16301f"; // light-mode text, a very dark green
const MIST = "#e4f1e6"; // dark-mode text, a very pale green

// Glass surfaces: translucent panels + blur over the colorful page background.
// Colors come from CSS variables (set per color scheme in MuiCssBaseline below),
// so these same objects work in light and dark mode.
// `glass` is for main surfaces (navbar, cards, menus); `glassSoft` is for
// panels that sit inside a glass surface (card body, inputs).
export const glass = {
  backgroundColor: "var(--glass-bg)",
  backdropFilter: "blur(18px) saturate(160%)",
  WebkitBackdropFilter: "blur(18px) saturate(160%)",
  border: "1px solid var(--glass-border)",
  boxShadow: "var(--glass-shadow)",
} as const;

// More opaque, for floating surfaces that hold text over other content
// (menus, drawer, search suggestions).
export const glassStrong = {
  ...glass,
  backgroundColor: "var(--glass-strong-bg)",
} as const;

export const glassSoft = {
  backgroundColor: "var(--glass-soft-bg)",
  border: "1px solid var(--glass-soft-border)",
} as const;

// Background for glass elements on hover or focus.
export const GLASS_HOVER_BG = "var(--glass-hover-bg)";

// Accessible (WCAG AA) colors that differ per color scheme:
// heart icon (>= 3:1 on glass) and text-input borders (>= 3:1 against the glass around them).
export const HEART_COLOR = "var(--heart)";
export const INPUT_BORDER = "1px solid var(--input-border)";

// 2px solid focus outline for keyboard users (>= 3:1 against every surface).
const focusOutline = (color: string) => ({ outline: `2px solid ${color}`, outlineOffset: 2 });

const RADIUS = 20;

const lightGlassVars = {
  "--glass-bg": "rgba(255, 255, 255, 0.42)",
  "--glass-strong-bg": "rgba(255, 255, 255, 0.72)",
  "--glass-soft-bg": "rgba(255, 255, 255, 0.55)",
  "--glass-hover-bg": "rgba(255, 255, 255, 0.8)",
  "--glass-border": "rgba(255, 255, 255, 0.65)",
  "--glass-soft-border": "rgba(255, 255, 255, 0.7)",
  "--glass-shadow": `0 8px 32px ${alpha(GREEN, 0.14)}, inset 0 1px 0 rgba(255, 255, 255, 0.6)`,
  "--heart": "#c92a45",
  "--input-border": alpha(INK, 0.6),
};

const darkGlassVars = {
  "--glass-bg": "rgba(18, 34, 24, 0.5)",
  "--glass-strong-bg": "rgba(16, 30, 21, 0.85)",
  "--glass-soft-bg": "rgba(255, 255, 255, 0.07)",
  "--glass-hover-bg": "rgba(255, 255, 255, 0.14)",
  "--glass-border": "rgba(255, 255, 255, 0.12)",
  "--glass-soft-border": "rgba(255, 255, 255, 0.1)",
  "--glass-shadow": "0 8px 32px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.08)",
  "--heart": "#f0607a",
  "--input-border": alpha(MIST, 0.5),
};

const theme = createTheme({
  // Light/dark is chosen by a `light`/`dark` class on <html>, set by
  // InitColorSchemeScript before paint and switched with useColorScheme().
  cssVariables: { colorSchemeSelector: "class" },
  colorSchemes: {
    light: {
      palette: {
        primary: { main: GREEN },
        secondary: { main: AMBER },
        // 75% keeps secondary text >= 4.5:1 even over the darkest background blob.
        text: { primary: INK, secondary: alpha(INK, 0.75) },
        background: { default: "#e6f2e4" },
      },
    },
    dark: {
      palette: {
        primary: { main: GREEN_LIGHT },
        secondary: { main: AMBER },
        text: { primary: MIST, secondary: alpha(MIST, 0.68) },
        background: { default: "#0d1a12", paper: "#13241a" },
      },
    },
  },
  shape: { borderRadius: 12 },
  typography: {
    fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    h4: { fontWeight: 700, letterSpacing: "-0.02em" },
    h5: { fontWeight: 700, letterSpacing: "-0.01em" },
    h6: { fontWeight: 700 },
    button: { textTransform: "none", fontWeight: 600 },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: (theme) => ({
        ":root": lightGlassVars,
        ".dark": darkGlassVars,
        // Plain links (e.g. the logo) get the same keyboard focus outline as MUI buttons.
        "a:focus-visible": focusOutline(theme.vars.palette.primary.main),
        body: {
          minHeight: "100vh",
          backgroundColor: "#e6f2e4",
          // Soft color blobs give the glass something to blur.
          backgroundImage: [
            `radial-gradient(circle at 12% 18%, ${alpha("#5fbf7f", 0.55)} 0, transparent 38%)`,
            `radial-gradient(circle at 88% 12%, ${alpha(AMBER, 0.45)} 0, transparent 34%)`,
            `radial-gradient(circle at 78% 82%, ${alpha("#2e8b57", 0.4)} 0, transparent 40%)`,
            `radial-gradient(circle at 20% 90%, ${alpha("#f3d9a4", 0.7)} 0, transparent 36%)`,
            "linear-gradient(160deg, #eaf5e6 0%, #f6f1e4 100%)",
          ].join(", "),
          backgroundAttachment: "fixed",
        },
        // Same blobs, dimmer, over a deep green night background.
        ".dark body": {
          backgroundColor: "#0d1a12",
          backgroundImage: [
            `radial-gradient(circle at 12% 18%, ${alpha("#2e8b57", 0.35)} 0, transparent 38%)`,
            `radial-gradient(circle at 88% 12%, ${alpha(AMBER, 0.22)} 0, transparent 34%)`,
            `radial-gradient(circle at 78% 82%, ${alpha("#1f6b43", 0.4)} 0, transparent 40%)`,
            `radial-gradient(circle at 20% 90%, ${alpha("#8a6a2e", 0.25)} 0, transparent 36%)`,
            "linear-gradient(160deg, #0b1710 0%, #17140c 100%)",
          ].join(", "),
        },
      }),
    },
    MuiButtonBase: {
      styleOverrides: {
        // Every button, icon button, chip, checkbox, menu item and toggle.
        root: ({ theme }) => ({ "&.Mui-focusVisible": focusOutline(theme.vars.palette.primary.main) }),
      },
    },
    MuiInputBase: {
      styleOverrides: {
        // MUI fades placeholders to 42%, which fails contrast; use full secondary text instead.
        input: ({ theme }) => ({
          "&::placeholder": { color: theme.vars.palette.text.secondary, opacity: 1 },
        }),
      },
    },
    MuiAppBar: {
      defaultProps: { elevation: 0, color: "transparent" },
      styleOverrides: {
        root: ({ theme }) => ({
          ...glass,
          color: theme.vars.palette.text.primary,
          borderRadius: RADIUS,
        }),
      },
    },
    MuiCard: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        root: { ...glass, borderRadius: RADIUS },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          ...glassStrong,
          borderRadius: `0 ${RADIUS}px ${RADIUS}px 0`,
        },
      },
    },
    MuiPopover: {
      styleOverrides: {
        paper: { ...glassStrong, borderRadius: 14 },
      },
    },
    MuiButton: {
      styleOverrides: { root: { borderRadius: 999, paddingInline: 16 } },
    },
    MuiListItemButton: {
      styleOverrides: {
        root: ({ theme }) => ({
          borderRadius: 12,
          // The tint alone is too faint, so the current page also gets a solid bar and bold text.
          "&.Mui-selected": {
            backgroundColor: theme.alpha(theme.vars.palette.primary.main, 0.12),
            boxShadow: `inset 4px 0 0 ${theme.vars.palette.primary.main}`,
            "& .MuiListItemText-primary": { fontWeight: 800 },
          },
          "&.Mui-selected:hover": { backgroundColor: theme.alpha(theme.vars.palette.primary.main, 0.18) },
        }),
      },
    },
    MuiPaginationItem: {
      styleOverrides: {
        root: ({ theme }) => ({
          ...glassSoft,
          "&.Mui-selected": {
            backgroundColor: theme.vars.palette.primary.main,
            color: theme.vars.palette.primary.contrastText,
            borderColor: theme.vars.palette.primary.main,
          },
          "&.Mui-selected:hover": { backgroundColor: theme.vars.palette.primary.main },
        }),
      },
    },
    MuiAlert: {
      styleOverrides: {
        root: ({ theme }) => ({ ...glass, borderRadius: 14, color: theme.vars.palette.text.primary }),
      },
    },
    MuiCircularProgress: {
      defaultProps: { color: "primary" },
    },
  },
});

export default theme;
