"use client";
import { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Box,
  Button,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from '@mui/material';
import { useColorScheme } from '@mui/material/styles';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutlineOutlined';
import LightModeIcon from '@mui/icons-material/LightModeOutlined';
import DarkModeIcon from '@mui/icons-material/DarkModeOutlined';
import { glassSoft } from '@/src/theme/theme';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import AuthButton from './AuthButton';

interface NavbarProps {
  search?: React.ReactNode;
}

// Links in the hamburger menu.
const MENU_LINKS = [
  { href: '/', label: 'Search breeds', emoji: '🔍' },
  { href: '/favorites', label: 'Favorites', emoji: '🐶' },
  { href: '/dog-chat', label: 'Chat', emoji: '💬' },
];

export default function ButtonAppBar({ search }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  // mode is undefined until mounted; "system" follows the OS setting.
  const { mode, systemMode, setMode } = useColorScheme();
  const activeMode = mode === 'system' ? systemMode : mode;

  return (
    <>
      {/* Floating glass bar that stays at the top while scrolling */}
      <AppBar position="sticky" sx={{ top: 12, mt: 1.5, zIndex: (t) => t.zIndex.appBar }}>
        <Toolbar sx={{ gap: { xs: 1, sm: 2 } }}>
          <IconButton
            edge="start"
            color="inherit"
            aria-label="menu"
            onClick={() => setMenuOpen(true)}
          >
            <MenuIcon />
          </IconButton>
          <Link href="/" style={{ display: 'flex' }}>
            {/* Both logos render; CSS shows the one matching the color scheme, so it's
                correct on first paint (no flash before React knows the mode). */}
            <Box
              component="img"
              alt="Doggo Dictionary home"
              src="/logo.svg"
              sx={(t) => ({ height: { xs: 32, sm: 40 }, ...t.applyStyles('dark', { display: 'none' }) })}
            />
            <Box
              component="img"
              alt="Doggo Dictionary home"
              src="/logo-dark.svg"
              sx={(t) => ({ height: { xs: 32, sm: 40 }, display: 'none', ...t.applyStyles('dark', { display: 'block' }) })}
            />
          </Link>

          <Box sx={{ flexGrow: 1, minWidth: 0, display: 'flex', justifyContent: 'center' }}>
            {search && <Box sx={{ width: '100%', maxWidth: 500 }}>{search}</Box>}
          </Box>
          <Button
            component={Link}
            href="/dog-chat"
            color="inherit"
            startIcon={<ChatBubbleOutlineIcon />}
            aria-label="Chat with Dog Buddy"
            aria-current={pathname === '/dog-chat' ? 'page' : undefined}
            // Icon only on phones so the navbar fits; highlighted while on the chat page
            sx={{
              flexShrink: 0,
              minWidth: 0,
              '& .MuiButton-startIcon': { mr: { xs: 0, sm: 1 } },
              ...(pathname === '/dog-chat' && { bgcolor: (t) => t.alpha(t.vars!.palette.primary.main, 0.12) }),
            }}
          >
            <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>Chat</Box>
          </Button>
          <AuthButton />
        </Toolbar>
      </AppBar>

      <Drawer
        anchor="left"
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        slotProps={{
          paper: { sx: { width: 260, p: 1.5 } },
          backdrop: { sx: { backgroundColor: 'rgba(10, 25, 15, 0.25)', backdropFilter: 'blur(3px)' } },
        }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
          <IconButton aria-label="close menu" onClick={() => setMenuOpen(false)}>
            <CloseIcon />
          </IconButton>
        </Box>
        <List component="nav" sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
          {MENU_LINKS.map((link) => (
            <ListItemButton
              key={link.href}
              component={Link}
              href={link.href}
              selected={pathname === link.href}
              onClick={() => setMenuOpen(false)}
            >
              <ListItemIcon sx={{ minWidth: 36, fontSize: 22 }}>
                <span aria-hidden="true">{link.emoji}</span>
              </ListItemIcon>
              <ListItemText primary={link.label} slotProps={{ primary: { sx: { fontWeight: 600 } } }} />
            </ListItemButton>
          ))}
        </List>

        <Divider sx={{ my: 1.5 }} />
        <Typography variant="overline" color="text.secondary" sx={{ px: 1 }}>
          Theme
        </Typography>
        <ToggleButtonGroup
          exclusive
          fullWidth
          size="small"
          aria-label="Color theme"
          value={activeMode ?? null}
          onChange={(_e, value: 'light' | 'dark' | null) => {
            if (value) setMode(value);
          }}
          sx={{
            ...glassSoft,
            mt: 0.5,
            p: 0.5,
            gap: 0.5,
            borderRadius: 999,
            '& .MuiToggleButton-root': {
              border: 'none',
              borderRadius: '999px !important',
              gap: 0.75,
              textTransform: 'none',
              fontWeight: 600,
            },
            '& .MuiToggleButton-root.Mui-selected': {
              bgcolor: 'primary.main',
              color: 'primary.contrastText',
              '&:hover': { bgcolor: 'primary.main' },
            },
          }}
        >
          <ToggleButton value="light">
            <LightModeIcon fontSize="small" /> Light
          </ToggleButton>
          <ToggleButton value="dark">
            <DarkModeIcon fontSize="small" /> Dark
          </ToggleButton>
        </ToggleButtonGroup>
      </Drawer>
    </>
  );
}
