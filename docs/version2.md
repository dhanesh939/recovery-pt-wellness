# Version 2 — Experimental Redesign

## Purpose

Version 2 is an experimental redesign of the Recovery PT & Wellness website. It exists as a parallel implementation at `/version2` for side-by-side comparison with the production homepage at `/`.

**Do not promote Version 2 to `/` until it has been reviewed and approved.**

## Route

```
/version2
```

The page is set to `noindex, nofollow` to prevent search engine indexing during evaluation.

## Design Tokens

### Colors

| Token | Hex | Usage |
|-------|-----|-------|
| Deep Ink Navy | `#103441` | Headings, header/footer, dark sections |
| Action Teal | `#176C67` | Primary CTA, active states, accents |
| Warm Ivory | `#F7F4EE` | Warm backgrounds, hero |
| White | `#FFFFFF` | Clean sections, cards |
| Charcoal | `#1E2A2F` | Body copy |
| Muted Slate | `#58676D` | Secondary copy, labels |
| Soft Sage | `#DCEBE7` | Highlighted backgrounds, chips, icon containers |
| Warm Clay Accent | `#C9654D` | Decorative accents (used sparingly) |

### Typography

| Role | Font | Source |
|------|------|--------|
| Headings | Manrope | `next/font/google` (loaded in root layout) |
| Body | Inter | `next/font/google` (loaded in root layout) |

## Image Locations

Place these files in `public/images/` when available:

| Path | Purpose |
|------|---------|
| `public/images/payal-hero.jpg` | Hero section portrait (4:5 aspect ratio recommended) |
| `public/images/payal-about.jpg` | About section portrait (3:4 aspect ratio recommended) |

Both components gracefully fall back to designed placeholder treatments when images are absent.

## Content Editing

V2 content lives in:

```
content/version2.ts
```

This file contains all configurable text, service data, FAQ items, and section copy. Edit this file to change V2 content without touching components.

## Component Structure

All V2 components are in:

```
components/version2/
```

Components are prefixed with `V2` and isolated from V1. V2-specific CSS uses the `.v2` class namespace with CSS custom properties.

## Promotion Process

To promote Version 2 to the production homepage:

1. Review `/version2` at all breakpoints (375px, 768px, 1024px, 1440px)
2. Verify all content is accurate and approved
3. Add professional photography to `public/images/`
4. Update `app/version2/layout.tsx` to remove `noindex/nofollow`
5. Move `app/version2/page.tsx` content to `app/page.tsx`
6. Update root layout metadata as needed
7. Remove V1 components if no longer needed
8. Run `npm run build` to verify

**Do not perform this migration without explicit approval.**
