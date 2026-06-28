# Arc Earn

Static, wallet-native USDC bounty marketplace for Arc. The app has no backend server: bounty state lives in `ArcEarn.sol`, rich metadata lives on IPFS, and the frontend reads/writes through Wagmi, Viem, RainbowKit, and TanStack Query.

## Stack

- Vite + React
- Solidity + Hardhat 3
- OpenZeppelin `SafeERC20`, `ReentrancyGuard`, `Ownable`
- Wagmi, Viem, RainbowKit
- TanStack Query
- IPFS JSON metadata uploads

## Environment

Copy `.env.example` to `.env.local` and fill the network values:

```env
NEXT_PUBLIC_CHAIN_ID=5042002
NEXT_PUBLIC_RPC_URL=https://rpc.testnet.arc.network
NEXT_PUBLIC_BOUNTY_CONTRACT=
NEXT_PUBLIC_USDC=0x3600000000000000000000000000000000000000
NEXT_PUBLIC_IPFS_GATEWAY=https://ipfs.io/ipfs/
NEXT_PUBLIC_IPFS_UPLOAD_URL=
NEXT_PUBLIC_IPFS_UPLOAD_TOKEN=
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=
PRIVATE_KEY=
```

`NEXT_PUBLIC_IPFS_UPLOAD_URL` should point at a pinning API endpoint that accepts JSON and returns a CID in one of `cid`, `Hash`, `IpfsHash`, or `value.cid`. If omitted, the app uses inline `data:` JSON for local demos only.

## Local Development

```bash
npm install
npm run lint
npm run compile
npm run test
npm run dev
```

The dev server runs on `http://localhost:3000`.

## Contracts

Main contract:

- `contracts/ArcEarn.sol`

Local test token:

- `contracts/MockUSDC.sol`

The contract escrows USDC at bounty creation, stores bounty/application/submission URIs, supports creator cancellation before winner selection, and updates on-chain reputation after reward release.

`apply(uint256,string)` is exposed through fallback selector dispatch because `apply` is a Solidity reserved keyword. Frontends still call the required `apply()` ABI.

## Deploy

Set `PRIVATE_KEY`, `NEXT_PUBLIC_RPC_URL`, and `NEXT_PUBLIC_USDC`. For Arc Testnet, USDC is `0x3600000000000000000000000000000000000000`. If `NEXT_PUBLIC_USDC` is blank, the deploy script deploys `MockUSDC` for local demos only.

```bash
npm run deploy -- --network arc
```

Deployment writes:

- `deploy/<network>.json`
- `.env.local` with `NEXT_PUBLIC_BOUNTY_CONTRACT` and `NEXT_PUBLIC_USDC`

## Frontend Flow

Create bounty:

1. Upload bounty JSON to IPFS.
2. Approve USDC allowance.
3. Call `createBounty`.

Apply:

1. Upload application JSON to IPFS.
2. Call `apply`.

Lifecycle:

1. Creator selects an applicant.
2. Winner submits deliverable metadata.
3. Creator releases escrowed USDC.
4. Contract updates reputation.

## Vercel

Use the default static Vite deployment:

- Build command: `npm run build`
- Output directory: `dist`
- Add all `NEXT_PUBLIC_*` variables in Vercel project settings.

No server, API routes, database, or background workers are required.

## Verification

Current passing checks:

```bash
npm run lint
npm run build
npm run compile
npm run test
```
