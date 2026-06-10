# GDrive 3.0 — Decentralized Cloud Storage

A decentralized file storage DApp built with:
- **Solidity** smart contract (Hardhat + local blockchain)
- **React** frontend with **ethers.js**
- **IPFS via Pinata** for file storage
- **MetaMask** for wallet authentication

---

## Prerequisites

Install these before starting:

| Tool | Version | Download |
|------|---------|---------|
| Node.js | >= 16 | https://nodejs.org |
| MetaMask | Latest | Chrome extension |
| Git | Any | Optional |

---

## Step-by-Step Setup

### 1. Install root dependencies (Hardhat)

```bash
cd miniproject
npm install
```

### 2. Install React client dependencies

```bash
cd client
npm install
cd ..
```

### 3. Start the local Hardhat blockchain

Open a **new terminal** and run:

```bash
cd miniproject
npx hardhat node
```

> Keep this terminal open. It runs your local Ethereum node on `http://127.0.0.1:8545`.
> Copy one of the printed **private keys** — you'll import it into MetaMask.

---

### 4. Deploy the smart contract

In a **second terminal**:

```bash
cd miniproject
npx hardhat run scripts/deploy.js --network localhost
```

You'll see output like:
```
Library deployed to: 0xYourContractAddressHere
```

**Copy this address.**

---

### 5. Update the contract address in App.js

Open `client/src/App.js` and find this line (~line 22):

```js
const contractAddress = "0x9fE46736679d2D9a65F0992F2272dE9f3c7fa6e0";
```

Replace it with the address you copied in Step 4.

---

### 6. (Optional) Update Pinata API Keys

The project uses Pinata for IPFS storage.

1. Go to https://app.pinata.cloud → API Keys → New Key
2. Enable "pinFileToIPFS" permission
3. Open `client/src/components/FileUpload.js` and replace:
   ```js
   pinata_api_key: `YOUR_API_KEY`,
   pinata_secret_api_key: `YOUR_SECRET_KEY`,
   ```

> The existing keys may still work but could be rate-limited.

---

### 7. Configure MetaMask

1. Open MetaMask → Add Network:
   - **Network Name:** Hardhat Local
   - **RPC URL:** `http://127.0.0.1:8545`
   - **Chain ID:** `1337`
   - **Currency:** ETH

2. Import Account:
   - MetaMask → Import Account → Paste a private key from Step 3

---

### 8. Start the React frontend

```bash
cd miniproject/client
npm start
```

Visit `http://localhost:3000`

---

## How to Use

| Feature | How |
|---------|-----|
| **Connect Wallet** | MetaMask popup appears on load |
| **Upload File** | Click "Choose File" → select → "Upload File" |
| **View Your Files** | Leave address blank → "Get Data" |
| **View Others' Files** | Paste their address → "Get Data" |
| **Share Access** | Click "Share" (top-right) → enter address → "Share" |
| **Revoke Access** | Click "Share" → select from dropdown → "Revoke" |

---

## Project Structure

```
miniproject/
├── contracts/
│   └── Upload.sol          # Solidity smart contract
├── scripts/
│   └── deploy.js           # Hardhat deploy script
├── hardhat.config.js       # Hardhat config (chainId 1337)
├── client/
│   ├── src/
│   │   ├── App.js          # Root component, wallet connection
│   │   ├── components/
│   │   │   ├── FileUpload.js   # Upload to Pinata + store hash on-chain
│   │   │   ├── Display.js      # Fetch & display files from chain
│   │   │   └── Modal.js        # Grant/revoke access to other wallets
│   │   └── artifacts/      # Auto-generated ABI after compile
│   └── package.json
└── README.md
```

---


