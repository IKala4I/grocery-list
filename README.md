# Grocery

Simple grocery list app built with Expo (React Native), React 19, TanStack Query, and json-server.

## Requirements
- Node.js LTS and Yarn
- Xcode (iOS) and/or Android Studio (Android) if running simulators

## Install
```bash
yarn install
```

## Start mock API
```bash
yarn mock:api
```
Serves `db.json` at `http://localhost:3000` (Android emulator: `http://10.0.2.2:3000`).

## Run the app
```bash
yarn start
```
Open iOS/Android from Expo Dev Tools, or:
```bash
yarn ios
yarn android
```

## Environment
API base URL is resolved in this order:
1. `EXPO_PUBLIC_API_URL`
2. `EXPO_PUBLIC_API_URL_PROD` or `EXPO_PUBLIC_API_URL_STAGING`
3. Defaults to local server

Start with env files:
```bash
yarn start:staging
yarn start:production
```

## API
- GET `/items`
- POST `/items`
- PATCH `/items/:id`
- DELETE `/items/:id`

Seed data: `db.json`.

## Project structure
```text
src/
  api/
  components/
  hooks/
  providers/
  screens/
  types/
```
