# Smart Auto Apology Messenger — HELP & Quickstart

This repository is a demo scaffold for the Smart Auto Apology Messenger. It contains a tested rule engine, demo UI placeholders and service stubs so you can iterate quickly. This document explains how to run tests, simulate events, inspect storage, and next steps to convert the scaffold into a real React Native app.

Important: This scaffold is not yet a complete mobile app. Native call detection, mobile storage (AsyncStorage/SQLite), and real WhatsApp deep-link opening via React Native are not fully wired. The sections below explain how to work with what exists now and next steps to make it mobile-ready.

Table of contents
- Quick checklist
- Run unit tests
- Simulate a missed call (Node / demo)
- Inspect and reset storage
- How to run as a React Native / Expo app (next steps)
- WhatsApp deep link examples
- Developer notes: permissions, native modules, E.164 normalization, rate limiting
- Next recommended tasks

Quick checklist (what you need locally)
- Node.js installed (v16+ recommended). You're already running Node v22 which works for the demo scripts.
- PowerShell (you already have it). Commands below are PowerShell-compatible.

Run unit tests (rule engine)
1. Open PowerShell and change to the project folder:

```powershell
cd "C:\Users\H.ZIOUANE\Documents\react nativr project\smart-apology-app"
```

2. Run the rule engine tests:

```powershell
node .\tests\run-tests.js
```

Expected output:

All ruleEngine tests passed

This confirms the core time-based rule matching logic is functioning.

Simulate a missed call (Node demo)
You can simulate a missed call event using the demo `callDetector` and `useRules` hook. This is useful for testing what message the rule engine would choose.

Example — run from the project root in PowerShell:

```powershell
node -e "const u=require('./hooks/useRules'); const res = u.useRules().simulateRuleNow('+15551234567'); console.log('SIMULATED:', res);"
```

Notes:
- The command runs the demo hook which reads/writes the demo storage JSON and logs the chosen message and event.
- If you prefer a tiny script file create `scripts/simulate.js` with:

```js
const { useRules } = require('../hooks/useRules');
const r = useRules().simulateRuleNow(process.argv[2] || '+15551234567');
console.log(r);
```

and run:

```powershell
node .\scripts\simulate.js +15551234567
```

Where storage lives (demo)
- Demo storage file used by `services/storageService.js`:

	C:\Users\H.ZIOUANE\Documents\react nativr project\smart-apology-app\data\storage.json

- You can open and edit this JSON file directly if you want to change default message, rules, or contact overrides for testing.
- To reset storage, delete `data\storage.json` and re-run a simulation; the storage service will recreate it with defaults.

WhatsApp link builders (how the app composes links)
- The demo `services/whatsappService.js` exports helpers to build the deep link or web fallback:

	- Intent/URI: `whatsapp://send?phone=<E164>&text=<urlencoded text>`
	- Web fallback: `https://wa.me/<E164>?text=<urlencoded text>`

Example (manual test):

```powershell
# Encoded message example
$text = [uri]::EscapeDataString("Sorry I missed your call")
$url = "whatsapp://send?phone=+15551234567&text=$text"
start $url
```

In a React Native app you should use `Linking.openURL(url)` and first check `Linking.canOpenURL(url)` to determine if WhatsApp is installed.

How to run this project as a real mobile app (recommended path: Expo)
This scaffold is set up as plain JS files for logic and Node-based testing. To run on a phone/emulator you need to convert it to an Expo or bare React Native project.

Minimal steps for Expo conversion (high level):
1. Install Expo CLI (if not already):

```powershell
npm install -g expo-cli
```

2. From the parent folder, create a new Expo app and copy the scaffold files in, or initialize Expo in this folder (be careful to back up files):

```powershell
expo init smart-apology-app-expo
# choose blank (managed) template
cd smart-apology-app-expo
```

3. Copy `screens`, `services`, `components`, `hooks`, `tests`, `assets` from this repository into the Expo project.
4. Install RN dependencies you plan to use (example):

```powershell
npm install @react-navigation/native @react-navigation/native-stack react-native-paper react-native-reanimated @react-native-async-storage/async-storage
```

5. Replace the demo `storageService.js` file with an AsyncStorage implementation (I can do that for you). Ensure you use ES imports and React Native-compatible APIs.
6. Replace Node `require`/fs usages with RN-compatible code and confirm App.js imports from `screens` using ES imports.

Call detection (Android) and native modules
- For real automatic detection of outgoing/missed calls on Android you will need a native module. Options:
	- Use a prebuilt package like `react-native-call-detection` (may require a bare RN project or config plugin)
	- Implement a custom native module that listens for Telephony call states

- Note: Expo managed workflow does not allow arbitrary native modules — you may need to use EAS build with config plugin or eject to bare RN.

Permissions & privacy
- Android will require permissions for phone state and contacts (to identify recipient and phone numbers). You must show clear consent and explain why the permission is needed.
- Default app behavior should be opt-in for Auto-send. The app should default to Confirm-before-send.

Phone numbers and E.164 normalization
- The WhatsApp URL requires E.164 format (country code + number). Use a library such as `libphonenumber-js` to normalize numbers. Do not rely on naive string manipulations for international numbers.

Rate limiting and safety
- Implement rate limiting to prevent accidental spamming (e.g., max 3 automated messages per hour per account or device). Log events and provide a visible history in the UI.

Developer tips & useful commands (PowerShell)
- Run tests:

```powershell
node .\tests\run-tests.js
```

- Simulate a missed call quickly:

```powershell
node -e "const u=require('./hooks/useRules'); u.useRules().simulateRuleNow('+15551234567');"
```

- Open the storage.json for inspection (PowerShell):

```powershell
notepad.exe .\data\storage.json
```

Frequently asked questions
- Q: Can this send messages automatically without user interaction?
	- A: On Android, you can open WhatsApp with a pre-filled message using the deep link; actual sending behavior is controlled by WhatsApp and often requires user interaction. Fully automatic sends would require WhatsApp Business API or other server-side integration (and WhatsApp approval / fees).

- Q: Can I test this without an Android device?
	- A: Yes — you can run the Node-based tests and simulations. For end-to-end behavior (Linking to WhatsApp, native call detection) you need device/emulator testing.

Next recommended tasks (pick one and I will implement it for you):
1. Convert `storageService.js` to AsyncStorage and update the code so it runs in Expo (low-risk, high-value).
2. Implement RN `Linking`-based WhatsApp flow with copy-to-clipboard fallback and a small UI for Confirm-before-send.
3. Add phone number normalization helper and unit tests.

If you tell me which one you want first I will implement it, run the tests, and provide the exact PowerShell commands to run the app/tests locally.

Contact / notes
- File locations of interest:
	- `services/ruleEngine.js` — rule matching logic and placeholders
	- `services/storageService.js` — demo file-based persistence (replace for RN)
	- `services/whatsappService.js` — URL builders
	- `services/callDetector.js` — stub event emitter (simulateMissedCall)
	- `hooks/useRules.js` — glue between storage, rules and call detector

Thanks — tell me which follow-up to do next (1, 2, or 3 from "Next recommended tasks") and I will implement it and run validations for you.
