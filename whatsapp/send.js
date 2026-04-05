/**
 * WhatsApp Message Sender (Baileys)
 *
 * Usage:
 *   node send.js <phone_number> <message>
 *
 * Example:
 *   node send.js 905551234567 "Hello from Doktek!"
 *
 * Phone number format: country code + number, no + or spaces (e.g. 905551234567)
 *
 * On first run, scan the QR code with WhatsApp to authenticate.
 * Credentials are saved in ./auth_info for future runs.
 */

import makeWASocket, {
  useMultiFileAuthState,
  DisconnectReason,
  fetchLatestBaileysVersion,
} from '@whiskeysockets/baileys';
import qrcode from 'qrcode-terminal';
import { pino } from 'pino';

const AUTH_FOLDER = './auth_info';

const [,, phoneArg, ...messageParts] = process.argv;
const phone = phoneArg?.trim();
const message = messageParts.join(' ').trim();

if (!phone || !message) {
  console.error('Usage: node send.js <phone_number> <message>');
  console.error('Example: node send.js 905551234567 "Hello from Doktek!"');
  process.exit(1);
}

const jid = `${phone}@s.whatsapp.net`;

async function sendMessage() {
  const { state, saveCreds } = await useMultiFileAuthState(AUTH_FOLDER);
  const { version } = await fetchLatestBaileysVersion();

  const sock = makeWASocket({
    version,
    auth: state,
    logger: pino({ level: 'silent' }),
    printQRInTerminal: false,
  });

  sock.ev.on('creds.update', saveCreds);

  let messageSent = false;

  sock.ev.on('connection.update', async ({ connection, lastDisconnect, qr }) => {
    if (qr) {
      console.log('\nFirst-time setup: Scan this QR code with WhatsApp to log in:\n');
      qrcode.generate(qr, { small: true });
      console.log('\nWaiting for QR scan...');
    }

    if (connection === 'close') {
      const statusCode = lastDisconnect?.error?.output?.statusCode;
      if (statusCode === DisconnectReason.loggedOut) {
        console.error('Logged out. Delete ./auth_info folder and run again to re-authenticate.');
        process.exit(1);
      } else if (!messageSent) {
        console.log('Connection dropped, retrying...');
        await sendMessage();
      }
    } else if (connection === 'open') {
      console.log('Connected to WhatsApp.');
      try {
        await sock.sendMessage(jid, { text: message });
        messageSent = true;
        console.log(`Message sent to ${phone}: "${message}"`);
      } catch (err) {
        console.error('Failed to send message:', err.message);
      } finally {
        await sock.logout().catch(() => {});
        process.exit(messageSent ? 0 : 1);
      }
    }
  });
}

sendMessage().catch((err) => {
  console.error('Error:', err.message);
  process.exit(1);
});
