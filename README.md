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
- **Silhouettes:** edit `scripts/build-shapes.mjs`, then run `pnpm shapes`

## How a booking is sent

The form checks the answers and writes an email in the visitor's own email app. Nothing is stored
and there is no server. To receive requests directly, replace `bookingEmailHref` with a mutation.
