# PROJECT SPEC: OMNIGUARD
**Hybrid Autonomy: AI Proposed, Human Guarded.**

## 1. Theme
**Theme 1: Agent Wallet**
*Approach: A secure Server-side Managed Wallet featuring "Trust-based Transaction Tiering" and "AI Risk Auditing" before execution.*

## 2. User
*   **Crypto Traders/Yield Farmers:** Users who want 24/7 AI-driven optimization but require a safety "fuse" to prevent catastrophic AI errors.

## 3. Problem
*   **The "All or Nothing" Risk:** Giving an AI full control of a Private Key is dangerous. Conversely, requiring manual approval for every $0.01 transaction is slow and defeats the purpose of automation.
*   **Context Blindness:** Users often receive approval requests without knowing *why* the AI wants to make that move, leading to "approval fatigue" or wrong decisions.

## 4. Special Features (The X-Factors)
### A. Smart Limits & Dynamic Autonomy
*   **Green Zone (Auto-pilot):** Transactions < 0.01 ETH with whitelisted protocols (Uniswap, Aave) are executed automatically.
*   **Yellow Zone (High Alert):** Transactions > 0.01 ETH or new protocols trigger a Telegram approval request.
*   **Red Zone (Hard Block):** Suspected "Drainer" patterns or balance changes > 50% are blocked and alerted.

### B. AI Risk Auditor
Before asking the user, a secondary AI "Auditor" scans the smart contract for rug-pull patterns or unverified code, adding a warning level to the notification.

### C. Natural Language Justification
The Agent must provide a reason: *"I want to swap 0.1 ETH to PEPE because I detected a 20% volume surge and low RSI."*

### D. Emergency Kill-Switch
A one-tap **[SHUTDOWN]** button on Telegram to instantly freeze the Agent's access to the Server-side Private Key.

## 5. Core Flow
1. **AI Proposes:** Agent proposes a transaction with reasoning.
2. **OmniGuard Engine:** 
    * Checks **Limits** (Green/Yellow/Red).
    * **AI Auditor** scans for risk.
3. **Action:** 
    * If Green: Auto-execute. 
    * If Yellow: Send Telegram alert with Reasoning + Risk Score + Approve/Reject buttons.
4. **Execution:** On approval, Server decrypts the PK (AES-256) and signs the transaction on Sepolia Testnet.

## 6. MVP Scope (3 Days)
*   **Day 1 (Secure Vault):** Backend (Node.js/Express) + Encrypted DB storage for PK. Wallet setup (ethers.js).
*   **Day 2 (Logic Engine):** Smart Limit Logic + Telegram Bot integration (Interactive Buttons).
*   **Day 3 (AI Integration):** AI Auditor integration (LLM-based reasoning/risk check) + Live Demo.

## 7. Business Logic & Innovation
*   **Lucas Approved:** Meets the CTO's requirement for Server-side PK storage and mandatory user control.
*   **Market Need:** Solves the #1 barrier to AI Agent adoption in Finance: **Trust.**
*   **Scalable:** Can be expanded to include multi-sig or hardware security module (HSM) integrations in the future.
