# Smart Auto Apology Messenger (Scaffold)

An early scaffold of a React Native app that chooses an apology message to send after a missed call. It contains a time-based rule engine with Node-based unit tests, basic screens, and service stubs for call detection, storage and WhatsApp links. The app code lives in the `smart-apology-app/` folder.

## Features

- **Rule engine** (`services/ruleEngine.js`):
  - rules with a start and end time (`HH:MM`), optional days of the week, a priority and a message template;
  - time ranges that wrap past midnight;
  - per-contact override rules (keyed by phone number) checked before global rules, then a default message as fallback;
  - template placeholders in the form `{contact_name}` and `{time}`.
- **Missed call simulation** through a stub call detector (an event emitter) and the `useRules` hook, which records the last 50 events.
- **File-based demo storage** (`data/storage.json`, created automatically) for the default message, auto-send flag, rules and contact overrides.
- **WhatsApp link builders** for the `whatsapp://send` deep link and the `https://wa.me/` web fallback.
- **Screens**: Home (simulate a missed call, list recent events), Rules (list rules), Add Rule (start time, end time, message) and Settings (auto-send switch and default message).
- Unit tests for the rule engine, runnable with plain Node.js.

## Current Limitations

- This is a scaffold, not a complete mobile app: the storage service and the `useRules` hook use Node modules (`fs`, `path`, CommonJS `require`), so they must be replaced with React Native compatible code (for example AsyncStorage) before the app can run on a device.
- Native call detection is not implemented; missed calls are simulated.
- Messages are previewed and logged, not sent.
- `package.json` only lists `react` and `react-native`; navigation (`@react-navigation/*`), Expo and `uuid` still need to be installed to run the screens.

## Tech Stack

- JavaScript
- React Native (screens), React Navigation (native stack)
- Node.js (tests, demo storage and simulation)

## Project Structure

```
smart-apology-app/
├── App.js                    # Navigation stack: Home, Settings, Rules, AddRule
├── screens/                  # HomeScreen, RulesScreen, AddRuleScreen, SettingsScreen
├── components/               # RuleItem, TimeRangePicker, MessagePreviewModal
├── services/
│   ├── ruleEngine.js         # Rule matching and placeholder rendering
│   ├── storageService.js     # JSON file storage (demo)
│   ├── callDetector.js       # Missed-call event emitter (stub)
│   └── whatsappService.js    # WhatsApp URL builders
├── hooks/useRules.js         # Glue between storage, rule engine and call detector
├── tests/                    # Rule engine tests and runner
└── README.md                 # Detailed developer notes
```

## Getting Started

### Prerequisites

- Node.js

### Run the tests

```bash
cd smart-apology-app
npm test
```

or directly:

```bash
node tests/run-tests.js
```

### Simulate a missed call

From the `smart-apology-app` folder:

```bash
node -e "const u=require('./hooks/useRules'); console.log(u.useRules().simulateRuleNow('+15551234567'));"
```

This reads and writes `data/storage.json`, picks the matching rule (or the default message) and logs the resulting event. Edit `data/storage.json` to change the default message, rules or contact overrides; delete it to reset.

## Next Steps

- Move the app into an Expo (or bare React Native) project and replace the file storage with AsyncStorage.
- Open WhatsApp with `Linking.openURL` after checking `Linking.canOpenURL`, with a confirm-before-send step.
- Add native call detection on Android and the required permissions.
- Normalize phone numbers to E.164 before building WhatsApp links.
