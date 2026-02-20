export interface Airdrop {
  id: string
  project: string
  network: string
  deadline: string
  criteria: string
  status: 'eligible' | 'not_eligible' | 'unknown'
  tokenSymbol: string
  estimatedTokens: number
  logoUrl: string
  contract?: string
}

export interface PriceData {
  [key: string]: {
    usd: number
  }
}

export interface WalletCheckResult {
  address: string
  eligibleAirdrops: Airdrop[]
  notEligibleAirdrops: Airdrop[]
  estimatedValue: number
}

export interface FarmingTask {
  id: string
  title: string
  completed: boolean
  airdropId?: string
  createdAt: number
}

export interface RewardCard {
  id: string
  project: string
  tokenSymbol: string
  estimatedTokens: number
  currentPrice: number
  estimatedValue: number
  logoUrl: string
}