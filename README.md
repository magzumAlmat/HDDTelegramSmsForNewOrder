# HDD Telegram SMS for New Order

This repository contains the logic used to send Telegram notifications for new orders on the HDD Marketplace.

## Features
- Sends HTML-formatted messages to a Telegram group.
- Handles UTF-8 characters (emojis, Cyrillic) correctly using `Buffer.byteLength`.
- Zero external dependencies (uses native Node.js `https` module).

## Usage

1. Copy the `index.js` file into your project.
2. Require the function:
   ```javascript
   const { sendTelegramNotification } = require('./index');
   ```
3. Call the function when an order is created:
   ```javascript
   const token = 'YOUR_BOT_TOKEN';
   const chatId = '-1003838123411'; // Your Group ID
   sendTelegramNotification(token, chatId, "📦 New Order!");
   ```

## Configuration
- **Bot Token**: `5521527504:AAEFqn8TfD5TCSC6r_qwCBybtvwx8TBx_rg`
- **Group ID**: `-1003838123411` (Public Supergroup)
