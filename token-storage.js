const fs = require('node:fs');
const path = require('node:path');

// Load environment variables from .env file
require('dotenv').config();

/**
 * Token Storage Service
 * Manages sync tokens for Google Calendar API
 */
class TokenStorage {
  constructor() {
    // Define the path to the token.json file 
    this.tokenPath = process.env.TOKEN_PATH ? 
      path.join(__dirname, process.env.TOKEN_PATH) : 
      path.join(__dirname, "token.json");
    
    // Initialize token file if it doesn't exist
    this.initializeTokenFile();
  }

  /**
   * Initialize the token file if it doesn't exist
   */
  initializeTokenFile() {
    if (!fs.existsSync(this.tokenPath)) {
      fs.writeFileSync(this.tokenPath, JSON.stringify({}));
    }
  }

  /**
   * Save a sync token for a calendar
   * @param {string} calendarId - The calendar ID
   * @param {string} token - The sync token
   */
  saveToken(calendarId, token) {
    const tokens = JSON.parse(fs.readFileSync(this.tokenPath, 'utf8'));
    tokens[calendarId] = {
      "token": token,
      'lastUpdated': new Date().toISOString()
    };
    fs.writeFileSync(this.tokenPath, JSON.stringify(tokens, null, 2));
  }

  /**
   * Get a sync token for a calendar
   * @param {string} calendarId - The calendar ID
   * @returns {string|null} The sync token or null if not found
   */
  getToken(calendarId) {
    if (this.hasToken(calendarId)) {
      const tokens = JSON.parse(fs.readFileSync(this.tokenPath, 'utf8'));
      return tokens[calendarId]['token'];
    }
    return null;
  }

  /**
   * Check if a sync token exists for a calendar
   * @param {string} calendarId - The calendar ID
   * @returns {boolean} True if token exists
   */
  hasToken(calendarId) {
    if (fs.existsSync(this.tokenPath)) {
      const tokens = JSON.parse(fs.readFileSync(this.tokenPath, 'utf8'));
      return tokens && tokens[calendarId] && tokens[calendarId].token;
    }
    return false;
  }

  /**
   * Clear a sync token for a calendar
   * @param {string} calendarId - The calendar ID
   */
  clearToken(calendarId) {
    if (this.hasToken(calendarId)) {
      const tokens = JSON.parse(fs.readFileSync(this.tokenPath, 'utf8'));
      delete tokens[calendarId];
      fs.writeFileSync(this.tokenPath, JSON.stringify(tokens, null, 2));
    }
  }

  /**
   * Get sync token information for a calendar
   * @param {string} calendarId - The calendar ID (defaults to 'primary')
   * @returns {Object} Token information object
   */
  getSyncTokenInfo(calendarId = 'primary') {
    if (this.hasToken(calendarId)) {
      const tokens = JSON.parse(fs.readFileSync(this.tokenPath, 'utf8'));
      return {
        hasToken: true,
        calendarId: calendarId,
        token: tokens[calendarId].token,
        lastUpdated: tokens[calendarId].lastUpdated
      };
    }
    return {
      hasToken: false,
      calendarId: calendarId,
      token: null,
      lastUpdated: null
    };
  }
}

module.exports = TokenStorage;


    
