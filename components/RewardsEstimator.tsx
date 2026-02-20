'use client'

import { useAppStore } from '@/lib/store'
import { AIRDROPS } from '@/lib/data'
import { TrendingUp } from 'lucide-react'
import Image from 'next/image'

export default function RewardsEstimator() {
  const prices = useAppStore((s) => s.prices)

  const getEstimatedValue = (airdrop: typeof AIRDROPS[0]) => {
    const priceKey = airdrop.tokenSymbol.toUpperCase()
    const price = prices[priceKey] || 0
    return airdrop.estimatedTokens * price
  }

  const getPrice = (airdrop: typeof AIRDROPS[0]) => {
    const priceKey = airdrop.tokenSymbol.toUpperCase()
    return prices[priceKey] || 0
  }

  const sortedAirdrops = [...AIRDROPS].sort(
    (a, b) => getEstimatedValue(b) - getEstimatedValue(a)
  )

  const topAirdrops = sortedAirdrops.slice(0, 6)

  return (
    <div className="card">
      <div className="mb-6">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-brand-400" />
          Rewards Estimator
        </h2>
        <p className="text-sm text-gray-400 mt-1">
          Potential tokens × current prices from CoinGecko
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {topAirdrops.map((airdrop) => {
          const price = getPrice(airdrop)
          const value = getEstimatedValue(airdrop)

          return (
            <div
              key={airdrop.id}
              className="bg-dark-hover border border-dark-border rounded-lg p-4 hover:border-brand-600/50 transition-all group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="relative w-10 h-10 rounded-lg bg-dark-surface flex-shrink-0">
                  <Image
                    src={airdrop.logoUrl}
                    alt={airdrop.project}
                    fill
                    className="rounded-lg object-cover"
                    onError={(e) => {
                      e.currentTarget.style.opacity = '0'
                    }}
                  />
                </div>
                <span className="text-xs font-semibold px-2 py-1 rounded-full bg-brand-600/20 text-brand-400">
                  {airdrop.tokenSymbol}
                </span>
              </div>

              <h3 className="font-semibold text-sm mb-3 group-hover:text-brand-400 transition-colors">
                {airdrop.project}
              </h3>

              <div className="space-y-2 mb-4 p-3 bg-dark-surface rounded-lg">
                <div className="flex justify-between items-center">
                  <span className="text-xs text-gray-500">Tokens</span>
                  <span className="text-sm font-mono text-green-400">
                    {airdrop.estimatedTokens.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-gray-500">Price</span>
                  <span className="text-sm font-mono text-blue-400">
                    ${price.toFixed(2)}
                  </span>
                </div>
              </div>

              <div className="pt-4 border-t border-dark-border">
                <p className="text-xs text-gray-500 mb-1">Est. Value</p>
                <p className="text-xl font-bold text-brand-400">
                  ${value.toLocaleString('en-US', { maximumFractionDigits: 0 })}
                </p>
              </div>
            </div>
          )
        })}
      </div>

      <div className="mt-6 p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
        <p className="text-sm text-blue-400">
          <strong>Note:</strong> Prices updated from CoinGecko API. Estimates based on average airdrop distributions.
        </p>
      </div>
    </div>
  )
}