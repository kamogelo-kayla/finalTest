# Hotel Booking App – DSW02B1 Final Lab

## Setup

1. `npm install`
2. Create `.env` with Firebase keys (see `.env.example`)
3. `npx expo start`

## Structure

- `src/screens/` – all screens
- `src/components/` – reusable UI
- `utils/firebase.js` – Firebase boot-strap

## Features

- Onboarding (only once)
- Auth (signup, login, forgot password)
- Explore (hotel list)
- Hotel details (reviews + book button)
- Booking (date pickers, price calc, save to Firebase)
- Profile (user info + bookings list)
- Firebase backend (Auth + Firestore)