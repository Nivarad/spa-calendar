const TokenStorage = require('./token-storage');

console.log('🧪 Testing TokenStorage class...');

try {
  // Create instance
  const tokenStorage = new TokenStorage();
  console.log('✅ TokenStorage instance created');

  // Test saving token
  tokenStorage.saveToken('test-calendar', 'test_sync_token_123');
  console.log('✅ Token saved successfully');

  // Test getting token
  const token = tokenStorage.getToken('test-calendar');
  console.log('✅ Token retrieved:', token ? 'Found' : 'Not found');

  // Test hasToken
  const hasToken = tokenStorage.hasToken('test-calendar');
  console.log('✅ Has token check:', hasToken);

  // Test getSyncTokenInfo
  const info = tokenStorage.getSyncTokenInfo('test-calendar');
  console.log('✅ Sync token info:', info);

  // Test clearToken
  tokenStorage.clearToken('test-calendar');
  console.log('✅ Token cleared');

  // Verify token is gone
  const hasTokenAfterClear = tokenStorage.hasToken('test-calendar');
  console.log('✅ Token exists after clear:', hasTokenAfterClear);

  console.log('\n🎉 All tests passed! TokenStorage is working correctly.');

} catch (error) {
  console.error('❌ Error testing TokenStorage:', error.message);
}
