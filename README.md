# Ancient FC Manager

An offline football management game set in the ancient world. You manage clubs like the Sparta Hoplites, Babylon Lions or Carthage Elephants: build a squad, set formations and training, handle transfers and finances, and play through league seasons.

**▶ Play in your browser:** https://nadesho3er.github.io/ancient-fc-manager/

## Features
- Clubs and player names generated from ancient cultures across many countries
- Match simulation, formations, player attributes, skills and training
- Transfers, auctions, finances and ticket income
- Multiple local profiles, with progress saved in your browser
- Works offline, and the whole game is one HTML file

## Tech
- Plain HTML, CSS and JavaScript in a single file (`index.html`), with no framework
- Packaged for Android with [Capacitor](https://capacitorjs.com/), including AdMob ads and Google Play in-app purchases (Android build only)

## Run locally
Open `index.html` in a browser.

## Build the Android APK
```bash
npm install
npm run android:apk   # outputs AncientFC-Manager-test.apk
```
This needs the Android SDK. See `scripts/android-env.sh`.
