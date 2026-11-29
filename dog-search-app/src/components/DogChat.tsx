'use client';

import { useChat } from '@ai-sdk/react';
import { SubmitEvent, useEffect, useRef, useState } from 'react';
import {
  Avatar,
  Box,
  Chip,
  Container,
  IconButton,
  Paper,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import PetsIcon from '@mui/icons-material/Pets';
import PersonIcon from '@mui/icons-material/Person';
import { glass, glassSoft, INPUT_BORDER } from '@/src/theme/theme';
import { DogBoneSpinner } from './DogBoneSpinner';
import { Nunito } from 'next/font/google';
import ReactMarkdown from 'react-markdown';

const nunito = Nunito({ subsets: ['latin'] });

const SUGGESTIONS = [
  'How often should I feed my dog?',
  'How do I trim my dog’s nails safely?',
  'What should I feed a puppy?',
  'Fun facts about Doodles',
];

export const DogChat: React.FC = () => {
  const [input, setInput] = useState('');
  const { messages, sendMessage, status, error, regenerate, clearError } = useChat();
  const bottomRef = useRef<HTMLDivElement>(null);

  const isLoading = status === 'submitted' || status === 'streaming';

  // Keep the spinner up until the assistant's first words actually arrive
  // (the stream opens before any text is produced).
  const lastMessage = messages[messages.length - 1];
  const awaitingFirstToken =
    status === 'submitted' ||
    (status === 'streaming' &&
      (lastMessage?.role !== 'assistant' ||
        !lastMessage.parts.some((part) => part.type === 'text' && part.text.length > 0)));

  // Auto-scroll to the newest message
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const send = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isLoading) return;
    sendMessage({ text: trimmed });
    setInput('');
  };

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    send(input);
  };

  return (
    <Container
      maxWidth="md"
      // Fill the space below the sticky navbar
      sx={{ height: 'calc(100dvh - 110px)', minHeight: 420, display: 'flex', flexDirection: 'column', py: 3 }}
    >
      {/* Header */}
      <Stack direction="row" spacing={1} sx={{ alignItems: 'center', mb: 2 }}>
        <PetsIcon color="primary" />
        <Typography variant="h5" sx={{ fontWeight: 600 }}>
          Dog Chat Buddy
        </Typography>
        <Typography variant="body2" color="text.secondary">
          — facts, care &amp; grooming tips
        </Typography>
      </Stack>

      {/* Messages */}
      <Paper elevation={0} sx={{ ...glass, borderRadius: '20px', flex: 1, overflowY: 'auto', p: 2, mb: 2 }}>
        {messages.length === 0 && (
          <Box sx={{ textAlign: 'center', mt: 6 }}>
            <Typography variant="h6" gutterBottom>
              Ask me anything about dogs 🐶
            </Typography>
            <Stack direction="row" sx={{ flexWrap: 'wrap', justifyContent: 'center', gap: 1, mt: 2 }}>
              {SUGGESTIONS.map((s) => (
                <Chip key={s} label={s} onClick={() => send(s)} clickable sx={glassSoft} />
              ))}
            </Stack>
          </Box>
        )}

        <Stack spacing={2}>
          {messages.map((message) => {
            const isUser = message.role === 'user';
            const text = message.parts
              .filter((part) => part.type === 'text')
              .map((part) => part.text)
              .join('');

            // Don't render an empty assistant bubble while waiting for the first token
            if (!isUser && !text) return null;

            return (
              <Stack
                key={message.id}
                direction={isUser ? 'row-reverse' : 'row'}
                spacing={1}
                sx={{ alignItems: 'flex-start' }}
              >
                <Avatar
                  sx={{
                    bgcolor: isUser ? 'secondary.main' : 'primary.main',
                    // contrastText keeps the icon >= 3:1 (dark on amber, etc.)
                    color: isUser ? 'secondary.contrastText' : 'primary.contrastText',
                    width: 32,
                    height: 32,
                  }}
                >
                  {isUser ? <PersonIcon fontSize="small" /> : <PetsIcon fontSize="small" />}
                </Avatar>
                <Paper
                  elevation={0}
                  sx={{
                    ...(isUser ? {} : glassSoft),
                    px: 2,
                    py: 1.5,
                    maxWidth: '75%',
                    bgcolor: isUser ? 'primary.main' : glassSoft.backgroundColor,
                    color: isUser ? 'primary.contrastText' : 'text.primary',
                    borderRadius: '16px',
                  }}
                >
                  {isUser ? (
                    <Typography variant="body1" sx={{ whiteSpace: 'pre-wrap', fontFamily: nunito.style.fontFamily }}>
                      {text}
                    </Typography>
                  ) : (
                    // The model answers in Markdown: render bullets, numbered steps and bold text.
                    <Typography
                      component="div"
                      variant="body1"
                      sx={{
                        fontFamily: nunito.style.fontFamily,
                        '& > :first-of-type': { mt: 0 },
                        '& > :last-child': { mb: 0 },
                        '& p': { my: 1 },
                        '& ul, & ol': { my: 1, pl: 3 },
                        '& li': { mb: 0.5 },
                        '& li > p': { my: 0 },
                        '& h1, & h2, & h3, & h4': { fontSize: '1.05rem', fontWeight: 700, mt: 1.5, mb: 0.5 },
                        '& a': { color: 'primary.main' },
                        '& code': { fontFamily: 'monospace', fontSize: '0.9em' },
                      }}
                    >
                      <ReactMarkdown>{text}</ReactMarkdown>
                    </Typography>
                  )}
                </Paper>
              </Stack>
            );
          })}

          {awaitingFirstToken && (
            <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
              <DogBoneSpinner label="Fetching an answer" />
              <Typography variant="body2" color="text.secondary">
                Fetching an answer…
              </Typography>
            </Stack>
          )}

          {error && (
            <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
              <Typography color="error" variant="body2">
                {error.message || 'Woof RuhRoh wrong. Please try again.'}
              </Typography>
              <Chip
                label="Retry"
                size="small"
                color="error"
                variant="outlined"
                onClick={() => {
                  clearError();
                  regenerate();
                }}
              />
            </Stack>
          )}
          <div ref={bottomRef} />
        </Stack>
      </Paper>

      {/* Input */}
      <Box component="form" onSubmit={handleSubmit}>
        <Stack direction="row" spacing={1}>
          <TextField
            fullWidth
            placeholder="Ask about dog breeds, care, grooming…"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={isLoading}
            autoComplete="off"
            sx={{
              '& .MuiOutlinedInput-root': {
                ...glass,
                border: INPUT_BORDER,
                borderRadius: 999,
                '& fieldset': { border: 'none' },
                '&.Mui-focused': { outline: '2px solid', outlineColor: 'primary.main', outlineOffset: 2 },
              },
            }}
          />
          <IconButton type="submit" color="primary" disabled={isLoading || !input.trim()} size="large">
            <SendIcon />
          </IconButton>
        </Stack>
      </Box>
    </Container>
  );
};
