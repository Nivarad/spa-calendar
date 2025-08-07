require('dotenv').config();

// Load environment variables from .env file and console.log them
const envVariables = {
  GOOGLE_CREDENTIALS_PATH: process.env.GOOGLE_CREDENTIALS_PATH,
  MONGODB_URL: process.env.MONGODB_URL,
  MONGODB_DATABASE: process.env.MONGODB_DATABASE,
  TZ: process.env.TZ
};
console.log('🔧 Testing environment configuration...');
console.log('Environment variables loaded:');
console.log('- GOOGLE_CREDENTIALS_PATH:', envVariables.GOOGLE_CREDENTIALS_PATH ? '✅ Set' : '❌ Not set');
console.log('- MONGODB_URL:', envVariables.MONGODB_URL ? '✅ Set' : '❌ Not set');
console.log('- MONGODB_DATABASE:', envVariables.MONGODB_DATABASE ? '✅ Set' : '❌ Not set');
console.log('- TZ:', envVariables.TZ ? '✅ Set' : '❌ Not set');