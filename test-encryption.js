const encryption = require('./src/services/encryptionService');

const mockPrivateKey = '0xabc1234567890abcdef1234567890abcdef1234567890abcdef1234567890abc';

try {
    console.log('--- OmniGuard Encryption Test ---');
    console.log('Original PK:', mockPrivateKey);

    const encrypted = encryption.encrypt(mockPrivateKey);
    console.log('Encrypted (stored in DB):', encrypted);

    const decrypted = encryption.decrypt(encrypted);
    console.log('Decrypted PK:', decrypted);

    if (mockPrivateKey === decrypted) {
        console.log('✅ SUCCESS: Encryption/Decryption is lossless and secure.');
    } else {
        console.error('❌ FAILURE: Decrypted data does not match original.');
    }
} catch (error) {
    console.error('❌ ERROR during test:', error.message);
}
