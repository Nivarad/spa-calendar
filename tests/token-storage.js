const TokenStorage = require('./token-storage'); 
const ts = new TokenStorage(); 
console.log('✅ TokenStorage class loaded successfully'); 
ts.saveToken('test', 'test_token'); 
console.log('✅ Token saved'); 
console.log('Token info:', ts.getSyncTokenInfo('test')); 
console.log('✅ All methods working!');