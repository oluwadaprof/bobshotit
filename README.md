# Bob Shotit

Bob Shotit's photography website. The visitor picks an occasion and the whole site takes on its
colour, type, shape and pace.

## Run it

```bash
pnpm install
pnpm dev        # http://localhost:8083
pnpm verify     # typecheck, lint, tests and production build
```

| Route                                                              | Page                           |
| ------------------------------------------------------------------ | ------------------------------ |
| `/`                                                                | Occasion picker, recent frames |
| `/weddings` `/events` `/official` `/birthdays` `/parties` `/raves` | One page per occasion          |
| `/book`                                                            | Booking request                |
| `/design-system`                                                   | Tokens and components, live    |

Every path must serve `index.html`, so turn on single-page-app fallback wherever this is hosted.

## Where things live

```
media/                  Original photos and films
public/media/           What the site serves, made by `pnpm media`
scripts/                Media optimiser and silhouette generator
api/                    The Vercel function that receives bookings
server/booking/         The booking email
src/
  constants/            Occasions, contact details, routes
  design-system/
    theme/              Tokens, the six occasions, silhouettes, font
    primitives/         Layout, text, button, form, date field, photo
    components/         Logo, lens hero, loupe, film, marquee, photo frame
  lib/lens/             The WebGL lens
  modules/<name>/       One folder per page or feature
  pages/<name>/         Route components
  stores/               The chosen occasion
```

## Common changes

- **Phone, email, city:** `src/constants/contact.ts`
- **Occasion colours, type and motion:** `src/design-system/theme/occasions.css`
- **Photos:** put the original in `media/photos`, run `pnpm media`, then use its file name in
  `<Photo name="…" />`. TypeScript knows every name. Films also need `ffmpeg`.
- **Email logos:** change `server/booking/email-colours.ts`, then run `pnpm email-logos`
- **Silhouettes:** edit `scripts/build-shapes.mjs`, then run `pnpm shapes`

## How a booking is sent

The form posts to `api/booking.ts`, a Vercel function that checks the request and emails it to Bob
through [Resend](https://resend.com). The email itself is in `server/booking/booking-template.ts`.

1. Create a Resend account **with Bob's address** (`src/constants/contact.ts`). Until a domain is
   verified, Resend only delivers to the address that owns the account.
2. Create an API key with "Sending access".
3. In Vercel, open Settings, Environment Variables, add `RESEND_API_KEY`, then redeploy.
   Open `/api/booking` on the live site: `{"emailReady":true}` means the key is in place.
4. For local work, copy `.env.example` to `.env.local` and add the key there. `pnpm dev` runs the
   same function, and `pnpm booking:test` sends Bob one sample booking. Never put a real key in
   `.env.example`: git tracks that file.

Once there is a domain, verify it in Resend and set `BOOKING_FROM` to an address on it.

When a booking is not sent, `/api/booking` answers with a `reason`, and the Vercel function log has
Resend's full answer:

| `reason`                | What to do                                                             |
| ----------------------- | ---------------------------------------------------------------------- |
| `key-missing`           | Add `RESEND_API_KEY` for this environment in Vercel, then redeploy     |
| `key-rejected`          | Create a new key in Resend, replace the old one, then redeploy         |
| `recipient-not-allowed` | Set `BOOKING_TO` to the Resend account's own email, or verify a domain |
| `sender-not-verified`   | Clear `BOOKING_FROM`, or verify its domain in Resend                   |
| `resend-refused`        | Read the function log, for example for a used-up quota                 |
| `resend-unreachable`    | Try again, then read the function log                                  |

If the email cannot go out, the form keeps the answers and offers the visitor's own email app or a
call instead.

## Motion and access

- "Pause all motion" in the footer stops every animation, film and the lens, and is remembered.
  Devices that ask for reduced motion start that way.
- The lens is skipped where there is no graphics card, and softened where frames are slow.
- The tripod mirrors the browser's own scrolling, so wheel, keyboard and touch are unchanged.
- Files imported by the Vercel function end in `.js`, because it runs as native ES modules.
