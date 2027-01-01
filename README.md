# Last Hope: The Lost City

An original low-poly exploration and survival game built with Three.js. The same Vite web build runs in a browser, a Capacitor Android/iOS app, and an Electron Windows/Linux desktop app. Three.js is bundled with the game, so the 3D renderer does not depend on a CDN connection. Devices that cannot create a WebGL context use the built-in lightweight map renderer.

The browser version can be installed from its browser menu as a Progressive Web App (PWA). It also includes an offline cache for its local game files.

## Run the game

Install Node.js 24 or newer, then run:

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. Build the production web assets with `npm run build`; the finished site is in `dist/`. `npm test` checks the playable roster and campaign data.

## Desktop apps

Run the Electron development app with `npm run desktop:dev`. On Linux, package an AppImage and Debian package with `npm run desktop:linux`; on Windows, package an installer with `npm run desktop:windows`. Build Windows packages on Windows (or use a configured Windows CI runner); build Linux packages on Linux.

The **Build application packages** GitHub Actions workflow runs for pushes and pull requests. Download the generated Linux/Windows desktop packages and Android debug APK from a completed workflow's artifacts.

## Android and iOS apps

The Android and iOS native app projects are included. Capacitor packages the shared web game into native WebView shells, exposes the app lifecycle/back button, and shows native touch controls. Install Android Studio and its Android SDK for Android, or Xcode on macOS for iOS. After changing the game, refresh the native projects with:

```sh
npm run cap:sync
npm run android:open
```

For iOS, run on macOS with Xcode installed:

```sh
npm run cap:sync
npm run ios:open
```

The iOS project can be inspected on any platform, but compiling, signing, and App Store submission require macOS and Xcode. Android builds require the Android SDK and a supported JDK; follow the version requirements shown by Android Studio/Gradle. Use Android Studio's Run button or Xcode's Run button to install on a connected device or simulator.

## Controls

Keyboard: **WASD** move, **Shift** sprint, **Space** jump, **E** interact/drive, **C** switch survivor, **F** use survivor ability, **I** inventory, **M** region map, **Esc** pause. Touch devices get an on-screen joystick and action buttons. Mouse drag rotates the follow camera.

Progress is saved locally on the device. The game contains five switchable survivors, five vehicle types, NPC dialogue, collectible supplies, dynamic day/night and weather, and a 15-mission campaign.
