import axios from 'axios'
import { PriceData } from './types'
import { COINGECKO_IDS } from './data'

const COINGECKO_API = 'https://api.coingecko.com/api/v3'

export async function fetchPrices(): Promise<{ [key: string]: number }> {
  try {
    const ids = Object.values(COINGECKO_IDS).join(',')
    const response = await axios.get<PriceData>(
      `${COINGECKO_API}/simple/price?ids=${ids}&vs_currencies=usd`,
      {
        timeout: 10000,
      }
    )

    const prices: { [key: string]: number } = {}
    
    // Map CoinGecko IDs back to our token symbols
    const idMap: { [key: string]: string } = {}
    Object.entries(COINGECKO_IDS).forEach(([symbol, id]) => {
      idMap[id] = symbol.toUpperCase()
    })

    Object.entries(response.data).forEach(([id, data]) => {
      const symbol = idMap[id]
      if (symbol) {
        prices[symbol] = data.usd
      }
    })

    return prices
  } catch (error) {
    console.error('Error fetching prices:', error)
    return {
      ETH: 2500,
      ZK: 0.45,
      BLAST: 0.25,
      MODE: 0.18,
      ZRO: 8.5,
      HYPE: 21.5,
      ARB: 0.95,
      OP: 2.15,
      POL: 0.85,
      BASE: 0.45,
      MNT: 1.25,
    }
  }
}

export function shortenAddress(address: string): string {
  if (!address) return ''
  if (address.startsWith('0x')) {
    return `${address.slice(0, 6)}...${address.slice(-4)}`
  }
  return address
}

export function isValidEthereumAddress(address: string): boolean {
  return /^0x[a-fA-F0-9]{40}$/.test(address)
}

export function calculateEstimatedValue(
  tokens: number,
  price: number
): number {
  return tokens * price
}