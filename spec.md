# OmniGuard — The Hybrid-Autonomy Wallet for AI Agents

## Spec v2.0 | Author: Dylan Taylor

> *"AI Proposes, Human Disposes"* — The first security layer that makes AI Agents safe for real finance.

---

## 📖 Table of Contents

- [1. Topic](#1-topic)
- [2. Target Users](#2-target-users)
- [3. What is the Problem?](#3-what-is-the-problem)
- [4. Why Agent Wallet?](#4-why-agent-wallet)
- [5. Core Flow](#5-core-flow)
- [6. MVP Scope](#6-mvp-scope)
- [7. Architecture](#7-architecture)
- [8. User Interface (Telegram)](#8-user-interface-telegram)
- [9. Demo Script](#9-demo-script-day-5-presentation)
- [10. Acceptance Criteria](#10-acceptance-criteria)
- [11. Edge Cases](#11-edge-cases)
- [12. Business Model](#12-business-model)
- [13. Roadmap](#13-roadmap)
- [14. Risk Disclosure](#14-risk-disclosure)
- [15. AI Tools Used](#15-ai-tools-used)

---

## 1. Topic

**Theme 1: Agent Wallet** — Approach: Server-side Managed Wallet with Tiered Autonomy.

---

## 2. Target Users

### 🌾 Yield Farmers & DeFi Traders
Users who want to use AI to monitor pools and execute trades 24/7 but are terrified of "fat-finger" errors, AI hallucinations, or flash-loan attacks draining their entire wallet.

### 🛡️ DAO Treasurers
Small teams or DAOs that need a "Multi-sig" style approval process where an AI proposes payroll or investment transactions, and a human admin approves them.

### 🤖 Agent Developers
Builders who want to add financial capabilities to their bots but don't want to build complex key-management infrastructure from scratch.

---

## 3. What is the Problem?

### 3.1 The "All-or-Nothing" Risk
Current crypto wallets offer binary choices:
1.  **Full Access (Hot Wallet):** You give the AI your Private Key. If the AI hallucinates or is promptly injected, it can drain 100% of funds.
2.  **No Access (Cold Wallet):** The AI can only "notify" you. You have to manually open your wallet, copy-paste addresses, and sign. This is slow and high-friction.

### 3.2 Context Blindness
When users receive an approval request (e.g., via WalletConnect), they often see raw data: `Contract Interaction: 0x123...`. They don't know **WHY** the transaction is happening. Is it a good trade? Is it a rug pull? This leads to "blind signing."

### 3.3 Security Fatigue
If a user has to manually approve every single $1 transaction, they get tired and start approving without looking. This "Rubber Stamp" behavior destroys security.

### 3.4 The Solution
**OmniGuard** acts as a "Smart Gatekeeper":
1.  **Tiered Autonomy:** Small, safe transactions (<$10) are auto-approved. Large ones require human confirmation.
2.  **Contextual Alerts:** Notifications include *Natural Language Reasoning* ("I'm buying because RSI is low") and an *AI Risk Score*.
3.  **Server-Side Security:** Private Keys are encrypted (AES-256) and never leave the secure server enclave.

---

## 4. Why Agent Wallet?

Agents need a specialized wallet infrastructure because standard wallets (Metamask/Phantom) are built for **human eyes and hands**.

### 4.1 Security Model: The "Vault & Gateway"

**The Core Trust Problem:** How do we let an AI spend money without giving it the key?

**OmniGuard Approach:**
*   **The Vault:** Private Keys are encrypted using `AES-256-CBC` with a Master Secret and stored in a secure PostgreSQL database.
*   **The Gateway:** A Node.js middleware that sits between the AI and the Blockchain.
*   **The Logic:** The Gateway *only* decrypts the key to sign a transaction IF:
    *   Condition A: It passes the "Green Zone" auto-limits.
    *   Condition B: The user explicitly clicks "APPROVE" on Telegram.

| Control | Description | Example |
|---------|-------------|---------|
| **Green Zone** | Auto-execute safe txs | < 0.01 ETH AND Whitelisted Protocol (Uniswap) |
| **Yellow Zone** | Require Human Approval | > 0.01 ETH OR New Protocol |
| **Red Zone** | Auto-Block suspicious txs | Balance drain > 50% OR Blacklisted Contract |
| **Kill Switch** | Instant Freeze | User types `/shutdown` on Telegram |

---

## 5. Core Flow

### 5.1 The Approval Loop

```mermaid
[External AI Agent]                  [OmniGuard Server]                  [User (Telegram)]
       │                                     │                                  │
       │ 1. POST /intent                     │                                  │
       │ {to: 0x.., amount: 1 ETH,           │                                  │
       │  reason: "Arbitrage opp"}           │                                  │
       │────────────────────────────────────>│                                  │
       │                                     │ 2. Check Limits (Yellow Zone)    │
       │                                     │ 3. Run AI Risk Audit             │
       │                                     │                                  │
       │                                     │ 4. Send Interactive Alert        │
       │                                     │─────────────────────────────────>│
       │                                     │                                  │
       │                                     │    [ ⚠️ High Value: 1 ETH ]      │
       │                                     │    [ Reason: Arbitrage opp ]     │
       │                                     │    [ Risk Score: 10/100 ]        │
       │                                     │    [ btn: APPROVE / REJECT ]     │
       │                                     │                                  │
       │                                     │ 5. User Clicks APPROVE           │
       │                                     │<─────────────────────────────────│
       │                                     │                                  │
       │                                     │ 6. Decrypt PK -> Sign -> Broadcast
       │                                     │                                  │
       │ 7. Return TX Hash                   │ 7. Send Receipt                  │
       │<────────────────────────────────────│─────────────────────────────────>│
```

---

## 6. MVP Scope (3 Days Implementation)

| Component | Deliverable |
|-----------|-------------|
| **Secure Vault** | Backend (Node.js) + AES-256 Encrypted DB for Private Keys |
| **Wallet Engine** | Ethers.js integration for Sepolia Testnet (ETH transfers) |
| **Telegram Bot** | Interactive Bot for notifications and Approval/Reject buttons |
| **Smart Limits** | Hardcoded logic for Green/Yellow/Red zones |
| **AI Auditor** | Simple LLM Prompt to analyze transaction data & generate "Reasoning" |
| **Demo Agent** | A script that simulates a "Trading Bot" sending intents |

### What We Cut (and Why)

To ship in 3 days, we deliberately cut:
| Cut | Reason | Future Version |
|-----|--------|------|
| **Multi-chain** | Focus on Sepolia (ETH) to prove the flow | V2 |
| **Web Dashboard** | Telegram is the perfect mobile interface for approvals | V1.5 |
| **Custom Policies** | Users can't edit limits in MVP (hardcoded) | V2 |
| **Gas Optimization** | Basic legacy transactions are sufficient for demo | V1.5 |

---

## 7. Architecture

### 7.1 System Overview

```
┌─────────────────────────────────────────────┐
│              OmniGuard Ecosystem            │
│                                             │
│  ┌───────────────────────────────────────┐  │
│  │        External AI Agents             │  │
│  │  (Trading Bots, Auto-Farmers)         │  │
│  └──────────────────┬────────────────────┘  │
│                     │ REST API (JSON)       │
│                     ▼                       │
│  ┌───────────────────────────────────────┐  │
│  │        OmniGuard Core (Node.js)       │  │
│  │  • Express API (Receiver)             │  │
│  │  • Logic Engine (Limits/Zones)        │  │
│  │  • AI Auditor (GPT-4o Wrapper)        │  │
│  │  • Encryption Service (AES-256)       │  │
│  └──────┬───────────────────────┬────────┘  │
│         │                       │           │
│         ▼                       ▼           │
│  ┌──────────────┐       ┌───────────────┐   │
│  │ Telegram API │       │ Sepolia Chain │   │
│  └──────────────┘       └───────────────┘   │
└─────────────────────────────────────────────┘
```

### 7.2 Tech Stack

| Layer | Technology | Rationale |
|-------|-----------|-----------|
| **Backend** | Node.js + Express | Fast, lightweight, easy JSON handling |
| **Language** | TypeScript | Type safety for financial data |
| **Encryption** | Node `crypto` (AES-256) | Standard, robust symmetric encryption |
| **Database** | PostgreSQL (or JSON file for MVP) | Relational data for transaction history |
| **Interface** | Telegraf (Telegram Bot) | Best UX for mobile "Push" notifications |
| **Blockchain** | Ethers.js v6 | Standard library for EVM interaction |
| **AI Logic** | OpenAI API (GPT-4o) | For "Risk Auditing" and reasoning generation |

---

## 8. User Interface (Telegram)

The UI is entirely chat-based (`@OmniGuardBot`).

*   **Setup:** `/start` -> System generates a new wallet -> Returns address.
*   **Notification:**
    > 🚨 **APPROVAL REQUEST** 🚨
    >
    > **Action:** Send 0.5 ETH
    > **To:** 0xAb5...9e21 (Unknown Contract)
    >
    > 🤖 **Agent Reason:** "Detecting a breakout on PEPE chart."
    > 🛡️ **Risk Audit:** ⚠️ MEDIUM - Contract unverified on Etherscan.
    >
    > [ ✅ **APPROVE** ]   [ ❌ **REJECT** ]
*   **Success:**
    > ✅ **Transaction Sent!**
    > Hash: `0x7d2...` (Click to View)

---

## 9. Demo Script (Day 5 Presentation)

### Setup
- Terminal 1: OmniGuard Server running (listening for Intents).
- Terminal 2: "Mock Trading Bot" script ready to fire.
- Mobile Phone: Telegram app open.

### Demo Flow (5 minutes)

1.  **Intro:** "Meet OmniGuard, the security layer that lets AI trade for you, but lets you sleep at night."
2.  **The "Green Zone" (Auto):**
    *   Trigger Mock Bot: Send 0.005 ETH to a known address.
    *   Result: Telegram notifies "✅ Auto-executed small transaction." (No approval needed).
3.  **The "Yellow Zone" (Manual):**
    *   Trigger Mock Bot: Send 1.0 ETH to a random address.
    *   Result: Phone buzzes. Show the "Reasoning" and "Risk Score".
    *   Action: Click **[APPROVE]**.
    *   Result: Transaction hash appears instantly.
4.  **The "Red Zone" (Block):**
    *   Trigger Mock Bot: "Drain All Funds" command.
    *   Result: System Auto-Blocks and sends "🚨 SECURITY ALERT: Suspicious Drain Attempt."
5.  **Closing:** "Hybrid Autonomy is the only way to scale AI Agents safely."

---

## 10. Acceptance Criteria

### Must Have (MVP)
- [ ] Backend receives POST request with Intent data.
- [ ] Private Keys are encrypted at rest.
- [ ] Logic correctly routes Green (Auto) vs Yellow (Ask).
- [ ] Telegram Bot sends message with actionable buttons.
- [ ] Clicking "Approve" successfully signs and broadcasts tx.
- [ ] Clicking "Reject" cancels the Intent.
- [ ] Basic "AI Auditor" adds a text summary to the message.

### Nice to Have
- [ ] User can customize thresholds (change $10 limit to $50).
- [ ] "White-list" feature to add friends' addresses.

---

## 11. Edge Cases

| Case | Handling |
|------|----------|
| **User doesn't reply** | Request expires after 10 minutes. Agent notified "Timeout". |
| **Insufficient Funds** | Server checks balance *before* asking User. Auto-rejects if low balance. |
| **Telegram API Down** | Fallback to email/log (Out of scope for Day 1). |
| **Spam Intents** | Rate limiter: Max 1 request per 10 seconds per Agent. |

---

## 12. Business Model

| Revenue Stream | Description |
|----------------|-------------|
| **Freemium** | Free for manual approvals. $10/mo for "Green Zone" auto-pilot features. |
| **Enterprise API** | Custom deployment for Crypto Hedge Funds managing AI traders. |
| **Insurance** | "Safety Net" premium: If OmniGuard fails, we cover losses (Future). |

---

## 13. Roadmap

### V1 — MVP (Current)
*   Single User, Single Wallet, Sepolia Testnet.
*   Basic Telegram Integration.

### V2 — The Platform (Month 1)
*   Multi-wallet support (Import your own Metamask).
*   Web Dashboard for configuring Limits/Policies.
*   Mainnet Launch (Base/Arbitrum).

### V3 — The Network (Month 3)
*   "Delegated Signing" for Team/DAO wallets.
*   Hardware Wallet (Ledger) integration (Approve on Ledger, not just Telegram).

---

## 14. Risk Disclosure

OmniGuard MVP stores encrypted keys on a centralized server. While `AES-256` is industry standard, a server compromise could theoretically expose keys if the Master Secret is also stolen.
*   **Mitigation:** In Production V2, we will use **AWS KMS** or **HashiCorp Vault** so the Master Secret never exists in plain text RAM.

---

## 15. AI Tools Used

| Tool | Purpose |
|------|---------|
| **Gemini CLI** | System Architecture, Spec Generation, Boilerplate Code |
| **GPT-4o** | Risk Auditing Logic (Simulated), Natural Language Reasoning |

---
*Spec generated with AI assistance. Reviewed and refined by Dylan Taylor.*
