import { Box } from '@mui/material';
import { keyframes } from '@mui/material/styles';

const spin = keyframes`
  0%   { transform: rotate(0deg) scale(1); }
  50%  { transform: rotate(180deg) scale(1.12); }
  100% { transform: rotate(360deg) scale(1); }
`;

interface DogBoneSpinnerProps {
  size?: number;
  label?: string;
}

/** A spinning dog bone used as a loading indicator. */
export const DogBoneSpinner: React.FC<DogBoneSpinnerProps> = ({ size = 22, label = 'Loading' }) => (
  <Box
    component="svg"
    role="status"
    aria-label={label}
    viewBox="0 0 24 24"
    width={size}
    height={size}
    sx={{
      color: 'primary.main',
      flexShrink: 0,
      animation: `${spin} 1.1s ease-in-out infinite`,
      '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
    }}
  >
    {/* Bone drawn diagonally: a shaft with two round knobs on each end */}
    <g fill="currentColor" transform="rotate(-45 12 12)">
      <rect x="6" y="10" width="12" height="4" rx="1" />
      <circle cx="6" cy="9.5" r="2.6" />
      <circle cx="6" cy="14.5" r="2.6" />
      <circle cx="18" cy="9.5" r="2.6" />
      <circle cx="18" cy="14.5" r="2.6" />
    </g>
  </Box>
);
