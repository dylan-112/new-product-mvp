const express = require('express');
const walletService = require('./src/services/walletService');
require('dotenv').config();

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;

// Health Check
app.get('/', (req, res) => {
    res.json({ status: 'OmniGuard Server Running', version: '1.0.0' });
});

/**
 * [TEST ONLY] Create a secure wallet
 * In Day 2, this will be handled via Telegram registration
 */
app.post('/test/create-wallet', async (req, res) => {
    try {
        const wallet = await walletService.createSecureWallet();
        res.json({
            message: 'Secure wallet created on Server',
            address: wallet.address,
            encryptedPK: wallet.encryptedPK,
            note: 'In the real app, encryptedPK is stored in the DB, never sent to the UI.'
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.listen(PORT, () => {
    console.log(`
🛡️  OmniGuard Server Started
🚀 Port: ${PORT}
🔗 Network: Sepolia Testnet
    `);
});
