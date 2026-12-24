import type { Occasion } from '../../src/constants/occasions.js';

interface EmailColours {
  ground: string;
  ink: string;
  accent: string;
}

/** Email apps do not read CSS variables, so the occasion's colours are repeated here. */
export const EMAIL_COLOURS: Record<Occasion, EmailColours> = {
  weddings: { ground: '#e9e1f0', ink: '#35163f', accent: '#8a4e9e' },
  events: { ground: '#07233f', ink: '#eaf2fa', accent: '#ffc46b' },
  official: { ground: '#e4e8ec', ink: '#10151c', accent: '#1059be' },
  birthdays: { ground: '#ffc526', ink: '#2a1500', accent: '#b0124c' },
  parties: { ground: '#cf2a17', ink: '#ffffff', accent: '#ffd23a' },
  raves: { ground: '#08070a', ink: '#f5f2f7', accent: '#c8f02a' },
};
