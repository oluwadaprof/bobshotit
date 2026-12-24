const NIGERIA = '234';

export interface ReachDetails {
  isEmail: boolean;
  href: string;
  action: string;
}

/** Works out whether the visitor left an email or a phone number, and how Bob can use it. */
export const readReach = (reach: string, subject: string): ReachDetails => {
  if (reach.includes('@')) {
    return {
      isEmail: true,
      href: `mailto:${encodeURIComponent(reach).replace('%40', '@')}?subject=${encodeURIComponent(subject)}`,
      action: 'Reply by email',
    };
  }
  const digits = reach.replace(/\D/g, '');
  const isLocal = !reach.trim().startsWith('+') && digits.startsWith('0');
  const number = isLocal ? `${NIGERIA}${digits.slice(1)}` : digits;
  return { isEmail: false, href: `tel:+${number}`, action: 'Call them' };
};
