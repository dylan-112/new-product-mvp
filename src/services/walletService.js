const { ethers } = require('ethers');
const encryption = require('./encryptionService');
require('dotenv').config();

const provider = new ethers.JsonRpcProvider(process.env.SEPOLIA_RPC_URL);

class WalletService {
    /**
     * Create a new wallet and return encrypted PK
     * In a real MVP, you'd store this in a database
     */
    async createSecureWallet() {
        const wallet = ethers.Wallet.createRandom();
        const encryptedPK = encryption.encrypt(wallet.privateKey);
        
        return {
            address: wallet.address,
            encryptedPK: encryptedPK
        };
    }

    /**
     * Sign and send a transaction (ONLY after human approval)
     */
    async executeTransaction(encryptedPK, to, amountInEth) {
        try {
            const privateKey = encryption.decrypt(encryptedPK);
            const wallet = new ethers.Wallet(privateKey, provider);
            
            const tx = {
                to: to,
                value: ethers.parseEther(amountInEth.toString())
            };

            console.log(`[OmniGuard] Executing approved transaction to ${to}...`);
            const response = await wallet.sendTransaction(tx);
            await response.wait();
            
            return {
                success: true,
                hash: response.hash
            };
        } catch (error) {
            console.error('Execution Error:', error);
            throw error;
        }
    }

    /**
     * Prepare a transaction for auditing (Day 3 task)
     */
    async prepareTransaction(to, amountInEth) {
        // This is where the AI Auditor will look at the data before asking the user
        return {
            to,
            amount: amountInEth,
            timestamp: new Date().toISOString()
        };
    }
}

module.exports = new WalletService();
