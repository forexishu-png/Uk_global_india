# Paylex mobile app

React Native + Expo foundation for Android and iOS.

## Current status

This is the initial mobile UI foundation. It does not create orders, move money, credit balances, or claim payment completion. Those capabilities must be connected only to verified server-side workflows after security, legal, and payment-provider review.

## Setup

1. Install Node.js LTS.
2. From this directory, install dependencies: `npm install`.
3. Copy `.env.example` to `.env`.
4. Set the Supabase project URL and the project's **publishable/anon key**. Never put a service-role key in a mobile app.
5. Run `npx expo install --fix` to align native package versions with the installed Expo SDK.
6. Run `npx expo start`, then open the project with Expo Go or a development build.

## Structure

- `App.tsx` — Paylex light-theme mobile shell and navigation.
- `src/lib/supabase.ts` — Supabase client with SecureStore-backed session persistence.
- `.env.example` — public client configuration placeholders.

## Next implementation stages

1. Confirm Expo SDK/package compatibility and run on Android.
2. Implement authentication and profile retrieval using Supabase Auth and RLS.
3. Map existing production-safe tables and replace demo-only flows with audited server-side operations.
4. Add order, support, and activity screens.
5. Add iOS build validation, accessibility, security review, and release configuration.

Do not ship until RLS policies, authorization boundaries, secrets handling, payment verification, and applicable regulatory requirements have been independently reviewed.
