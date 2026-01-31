const https = require('https');

/**
 * Sends a notification to the specified Telegram chat.
 * 
 * @param {string} token - The Telegram Bot Token.
 * @param {string} chatId - The Chat ID (e.g., -1003838123411).
 * @param {string} message - The message text (can include HTML).
 */
function sendTelegramNotification(token, chatId, message) {
  const postData = JSON.stringify({
    chat_id: chatId,
    text: message,
    parse_mode: 'HTML',
  });

  const options = {
    hostname: 'api.telegram.org',
    port: 443,
    path: `/bot${token}/sendMessage`,
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Content-Length': Buffer.byteLength(postData), // Critical fix for UTF-8
    },
  };

  const req = https.request(options, (res) => {
    let data = '';
    res.on('data', (chunk) => {
      data += chunk;
    });
    res.on('end', () => {
      console.log('Telegram API Response:', data);
    });
  });

  req.on('error', (e) => {
    console.error('Error sending to Telegram:', e);
  });

  req.write(postData);
  req.end();
}

// Example usage:
// const token = '5521527504:AAEFqn8TfD5TCSC6r_qwCBybtvwx8TBx_rg';
// const chatId = '-1003838123411';
// const message = '📦 <b>New Order Received!</b>\n\nCheck the admin panel.';
// sendTelegramNotification(token, chatId, message);

module.exports = { sendTelegramNotification };
