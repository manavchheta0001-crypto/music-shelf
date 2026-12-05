# Roadmap

## Phase 1 — Interactive UI prototype ✅
This repository. Browser-based, sample data, simulated playback.

## Phase 2 — Production mobile app
- Recommended stack: **React Native (Expo, dev build) + Reanimated 3 + React Native Skia** for 60–120 fps animation, with native modules where needed
- Navigation: React Navigation (bottom tabs + modal sheets)
- State: Zustand; local database: SQLite (expo-sqlite) for collections, walls and cached metadata
- Secure storage for tokens: Keychain (iOS) / Keystore (Android) via expo-secure-store
- Image caching: expo-image
- No backend unless needed (token exchange is handled on-device with PKCE)

## Phase 3 — Native widgets
- iOS: WidgetKit (SwiftUI), shared App Group storage for the last synced song
- Android: Jetpack Glance App Widget, WorkManager for refresh
- Deep link from widget → app → in-app opening sequence (home screens can't run custom 3D animation)
- Refresh follows each platform's timeline/budget limits

## Phase 4 — Real music integration
- Spotify Web API, Authorization Code flow with PKCE
- Scopes for recently played, playback state, saved albums, playlists, library
- Playback control where the account and API allow it (some controls need Premium)
- Token refresh, rate-limit handling (429 + Retry-After), graceful reconnection
- Disconnect account and clear cached data
- Licensed song recognition SDK and licensed chart data for regional discovery
- Check Spotify's current developer terms, quota mode and branding rules before launch

## Phase 5 — Testing and optimisation
- Multiple screen sizes, high-refresh displays, reduced motion, screen readers
- Widget refresh, offline behaviour, auth and playback sync
- Battery and memory profiling
