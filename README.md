# THE ABANDONED ASYLUM: DAY 1

Mobile-first low-poly 3D stealth-horror prototype built with Three.js and Capacitor.

## Build APK
Push this repository to GitHub, then open **Actions → Build Android APK**. The workflow builds a debug APK and uploads it as `abandoned-asylum-debug-apk`. Download the artifact from the completed workflow run.

## Controls
- Touch: left virtual joystick to move; drag the right side to look.
- Tap **INTERACT** to collect items, enter hiding places, disable nearby traps, or test the exit.
- **CROUCH** reduces movement speed and noise; **DROP** drops the selected inventory item; **180°** looks behind.
- Keyboard fallback: WASD/arrows, mouse drag, E interact, C crouch, Q look behind, Space drop.

## Notes
The world, props, enemy and item visuals are generated from primitive geometry; no external assets or API keys are required. This is a playable first implementation, not a finished commercial release. The five exit barriers are represented by five required inventory checks. Sound propagation is implemented as an enemy investigation stimulus; generated spatial audio, true binaural mixing, advanced pathfinding, and production-grade animation/lighting are not included yet.
