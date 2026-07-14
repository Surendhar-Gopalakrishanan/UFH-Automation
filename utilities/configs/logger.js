// logger.js
const fs = require('fs');

// Function to log messages to a file
function logToFile(message) {
  const timestamp = new Date().toISOString();
  const logMessage = `[${timestamp}] ${message}\n`;

  // Append the log message to the central log file (logs.txt)
  fs.appendFileSync('logs.txt', logMessage, 'utf8');
}

module.exports = { logToFile };
