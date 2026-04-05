# Doktek WhatsApp Messaging

Send WhatsApp messages using [Baileys](https://github.com/WhiskeySockets/Baileys) (unofficial WhatsApp Web API).

## Setup

```bash
cd whatsapp
npm install
```

## Send a Message

```bash
node send.js <phone_number> "<message>"
```

**Phone number format:** country code + number, no `+` or spaces.

Examples:
```bash
node send.js 905551234567 "Hello from Doktek!"
node send.js 12125551234 "Your video is ready!"
```

## First-Time Authentication

On first run, a QR code will appear in the terminal. Scan it with WhatsApp on your phone:

1. Open WhatsApp → Settings → Linked Devices
2. Tap "Link a Device"
3. Scan the QR code

Credentials are saved to `./auth_info/` for future runs. You won't need to scan again unless you log out.

## Notes

- Uses `@whiskeysockets/baileys` (unofficial, reverse-engineered WhatsApp Web)
- No WhatsApp Business account required
- Do not use for spam — respect WhatsApp's Terms of Service
