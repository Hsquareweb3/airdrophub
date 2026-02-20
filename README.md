# AirDropHub - Web3 Airdrop Farming Dashboard

A modern, production-ready Web3 dashboard for tracking, farming, and maximizing cryptocurrency airdrops.

## Features

- **Dashboard Overview**: Real-time estimated value across all tracked airdrops
- **Active Airdrops Table**: Browse 10+ real Web3 airdrops (zkSync, Blast, Mode, LayerZero, etc.)
- **Wallet Eligibility Checker**: Check wallet eligibility for each airdrop with actionable tips
- **Rewards Estimator**: View potential token rewards with live prices from CoinGecko API
- **Farming Tasks**: Create and track farming checklist with localStorage persistence
- **Live Price Integration**: Real-time token prices from CoinGecko API
- **Dark Mode UI**: Professional Web3 dark theme with purple accents
- **Fully Responsive**: Mobile, tablet, and desktop optimized

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS 3.4
- **Icons**: Lucide React
- **State Management**: Zustand
- **API**: CoinGecko (live prices), Next.js API routes
- **Storage**: localStorage for tasks

## Pages

- `/` - Dashboard with hero, active airdrops, wallet checker, rewards, and tasks
- `/airdrops` - Full airdrop table and details
- `/checker` - Dedicated wallet eligibility checker
- `/tasks` - My farming tasks page
- `/rewards` - Rewards estimator page

## Project Structure

```
├── app/
│   ├── layout.tsx           # Root layout
│   ├── globals.css          # Global styles
│   ├── page.tsx             # Dashboard page
│   ├── airdrops/page.tsx    # Airdrops page
│   ├── checker/page.tsx     # Checker page
│   ├── tasks/page.tsx       # Tasks page
│   └── rewards/page.tsx     # Rewards page
├── components/
│   ├── Sidebar.tsx          # Navigation sidebar
│   ├── Header.tsx           # Top header with wallet info
│   ├── HeroSection.tsx      # Hero with estimated value
│   ├── AirdropTable.tsx     # Active airdrops table
│   ├── WalletChecker.tsx    # Eligibility checker
│   ├── RewardsEstimator.tsx # Rewards with prices
│   └── FarmingTasks.tsx     # Task checklist
├── lib/
│   ├── types.ts             # TypeScript types
│   ├── data.ts              # 10 real airdrops + price IDs
│   ├── store.ts             # Zustand store
│   └── api.ts               # CoinGecko API + utilities
├── tailwind.config.ts       # Tailwind configuration
├── tsconfig.json            # TypeScript config
├── next.config.js           # Next.js config
└── package.json             # Dependencies
```

## Hardcoded Airdrops

1. **zkSync (ZK)** - Bridge $100+ on zkSync Era
2. **Blast (BLAST)** - Hold $50+ BLAST for 30 days
3. **Mode Network (MODE)** - Complete 5 transactions on Mode
4. **LayerZero (ZRO)** - Bridge $500+ across chains
5. **Hyperliquid (HYPE)** - Trade $10k+ notional on Hyperliquid
6. **Arbitrum (ARB)** - Stake ETH on Arbitrum
7. **Optimism (OP)** - Use dApps on Optimism
8. **Polygon (POL)** - Provide liquidity on Polygon DEX
9. **Base (BASE)** - Deploy contract on Base
10. **Mantle (MNT)** - Swap on Mantle DEX

## Features Breakdown

### Hero Section
- Displays total estimated airdrop value
- Shows price loading status
- Quick stats: Total airdrops, average tokens, active status

### Active Airdrops Table
- Columns: Project, Network, Deadline (countdown), Criteria, Status, Est. Value, Action
- Real-time value calculations using CoinGecko prices
- Status badges (Eligible, Not Eligible, Check Required)
- Responsive design

### Wallet Eligibility Checker
- Paste any Ethereum address (0x...)
- Shows green/red badges for each airdrop
- Personalized tips for improving eligibility
- Estimated values for eligible airdrops
- Real address validation

### Rewards Estimator
- Top 6 airdrops by estimated value
- Cards showing: tokens × current price
- Live CoinGecko price data
- Visual priority by potential value

### My Farming Tasks
- Add tasks with optional airdrop linking
- Mark complete / incomplete
- Delete tasks
- Completion progress bar
- localStorage persistence (survives page refreshes)

## Design System

**Color Palette:**
- Background: `#0f0f1e` (dark-bg)
- Surface: `#1a1a2e` (dark-surface)
- Border: `#2d2d44` (dark-border)
- Brand: Purple gradient (#a855f7 → #9333ea)
- Success: Green (#22c55e)
- Warning: Yellow (#eab308)
- Error: Red (#ef4444)

**Components:**
- Rounded cards with soft shadows
- Smooth hover states
- Gradient buttons
- Badge system (success, warning, error, info)
- Responsive grid layouts

## Performance

- Server-side rendering for fast initial loads
- Image optimization with Next.js Image component
- Tailwind CSS purging for minimal CSS bundle
- API response caching
- localStorage for instant task access

## Environment Variables

No environment variables required. The app works out of the box with:
- CoinGecko free API (no auth required)
- localStorage for tasks

Optional configuration in `.env.local`:
```
NEXT_PUBLIC_API_URL=http://localhost:3000
```

## Deployment

This app is deploy-ready for:
- Vercel (recommended)
- Netlify
- Any Node.js host (Docker)

## Future Enhancements

- Web3 wallet integration (MetaMask, RainbowKit)
- On-chain eligibility verification
- Airdrop notifications
- Portfolio tracking
- Advanced analytics
- Export CSV/PDF reports

---

Built with ❤️ for Web3 farmers. Farm smart. 🚀