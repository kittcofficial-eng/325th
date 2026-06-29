
## Overview

Build the entire experience on the home route (`src/routes/index.tsx`) as a single-page React component. A full-screen cinematic intro auto-plays on load, then transitions away to reveal a Toastmasters-branded registration form. No backend — submissions are logged and confirmed via toast + inline success state.

## Files

- `src/routes/index.tsx` — replace placeholder. Renders `<MilestoneIntro />` overlay and `<RegistrationForm />`. While `introDone === false`, the form wrapper gets `pointer-events-none`, `aria-hidden="true"`, and `tabIndex={-1}` so focus/AT don't leak through the intro. Set route head: title "KIT Toastmasters — 325th Meeting", matching description + OG tags.
- `src/components/milestone-intro.tsx` — new. Full-screen black overlay with the animated sequence; calls `onComplete` to fade/slide out.
- `src/components/registration-form.tsx` — new. Card-style form with maroon header bar + gold underline, all fields, submit handler, success state.
- `src/components/confetti-burst.tsx` — new. Lightweight gold/maroon particle burst using motion (no extra library); reused by intro and success.
- `src/styles.css` — add Toastmasters tokens using hex directly in custom properties (`--tm-maroon: #772432`, `--tm-gold: #A8813A`, `--tm-bg: #FAF9F7`) mapped through `@theme inline` to `--color-tm-maroon`, `--color-tm-gold`, `--color-tm-bg` so `bg-tm-maroon` etc. work. Register `--font-display` (Playfair Display) and override `--font-sans` to Inter. Define a `@keyframes tm-shimmer` (background-position 0% → 200%) and expose it via `@utility tm-shimmer` so the "325" gold gradient text can animate without relying on Tailwind preset animations.
- `src/routes/__root.tsx` — add Google Fonts `<link>` tags in `head().links` for Inter + Playfair Display (never `@import` font URLs in CSS on this stack). Render `<Toaster />` from sonner once inside `RootComponent`.

## Dependencies

- Check `package.json` first; only `bun add` what's missing. Expected installs: `motion`, `react-hook-form`. `sonner` ships with the modern Lovable stack — skip unless missing.

## Intro animation sequence (~4.5s, motion + AnimatePresence)

Overlay: `motion.div` `fixed inset-0 bg-black z-50`, exits with translate-y -100% + opacity 0 over 0.8s. Parent flips `introDone = true` in `onAnimationComplete` of the exit (not via setTimeout).

1. 0.0–0.6s: "325" fades + scales in, serif display, gold gradient text using the `tm-shimmer` utility for the subtle shimmer.
2. 0.6–1.2s: "Meetings of Excellence" fades in beneath it.
3. 1.5s: horizontal gold rule sweeps left → right (`scaleX` 0 → 1, `origin-left`).
4. 1.8s: confetti burst (~30 gold + maroon particles radiating from center, randomized angle/distance, ~1.2s lifespan).
5. 2.4–3.0s: "Where Leaders Are Made" tagline fades up.
6. 4.5s: trigger exit; on exit complete, set `introDone = true`.

Respect `prefers-reduced-motion`: skip particles and collapse to a single quick fade.

## Registration form

- Centered card on `bg-tm-bg`, `max-w-xl`, soft shadow, generous padding, rounded-2xl.
- Header: maroon bar with white serif "KIT Toastmasters Club" title and a 2px gold underline beneath the bar. Subtitle: "Join us for Meeting #325 — Where Leaders Are Made".
- Fields (react-hook-form, all required except the textarea):
  - Full Name (text)
  - Email (email, pattern validation)
  - Phone (tel)
  - Member Type (select: Guest / New Member / Returning Member)
  - How did you hear about us? (select: Social Media / Friend / College Notice Board / Other)
  - Why do you want to join? (textarea, optional)
- Labels above inputs; `focus:ring-2 focus:ring-tm-maroon`, maroon border on focus, gold-tinted invalid state.
- Submit button: `bg-tm-maroon text-tm-gold` pill, `hover:-translate-y-0.5 hover:shadow-lg`, disabled while submitting.
- On submit: `console.log(data)`, `toast.success(...)`, call `reset()` from react-hook-form, then swap card content for a success panel ("Welcome to the 325th Meeting family! We'll be in touch soon.") and trigger another `<ConfettiBurst />`. Calling `reset()` guarantees a clean form if the user dismisses the success state.
- Fully responsive: single column on mobile, comfortable spacing on desktop.

## Design tokens

In `src/styles.css`:
- `:root` raw hex vars: `--tm-maroon: #772432;` `--tm-gold: #A8813A;` `--tm-bg: #FAF9F7;`.
- `@theme inline` maps to `--color-tm-*`, `--font-display`, `--font-sans`.
- `@keyframes tm-shimmer` + `@utility tm-shimmer { animation: tm-shimmer 3s linear infinite; background-size: 200% 100%; }`.

## Out of scope

- No backend, persistence, or auth.
- No routing beyond the existing home route.
- No real Toastmasters logo asset (placeholder text only, as specified).
