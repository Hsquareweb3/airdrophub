'use client'

import { useEffect, useState } from 'react'
import { useAppStore } from '@/lib/store'
import { fetchPrices } from '@/lib/api'
import { AIRDROPS } from '@/lib/data'
import { TrendingUp } from 'lucide-react'

export default function HeroSection() {
  const prices = useAppStore((s) => s.prices)
  const setPrices = useAppStore((s) => s.setPrices)
  const [estimatedValue, setEstimatedValue] = useState(0)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadPrices = async () => {
      try {
        const fetchedPrices = await fetchPrices()
        setPrices(fetchedPrices)
      } catch (error) {
        console.error('Failed to load prices:', error)
      } finally {
        setLoading(false)
      }
    }

    loadPrices()
  }, [setPrices])

  useEffect(() => {
    let total = 0
    AIRDROPS.forEach((airdrop) => {
      const priceKey = airdrop.tokenSymbol.toUpperCase()
      const price = prices[priceKey] || 0
      total += airdrop.estimatedTokens * price
    })
    setEstimatedValue(total)
  }, [prices])

  return (
    <div className="bg-gradient-dark rounded-xl p-8 border border-dark-border glow">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-gray-400 text-sm mb-2">Your Airdrop Overview</p>
          <div className="flex items-baseline gap-2">
            <h1 className="text-4xl font-bold">
              ${estimatedValue.toLocaleString('en-US', { maximumFractionDigits: 0 })}
            </h1>
            <span className="text-gray-400 text-lg">possible</span>
          </div>
          <p className="text-gray-500 text-sm mt-2">
            Across {AIRDROPS.length} active airdrops • {loading ? 'Loading prices...' : 'Live prices'}
          </p>
        </div>
        <div className="flex items-center justify-center w-16 h-16 rounded-xl bg-brand-600/10 border border-brand-600/30">
          <TrendingUp className="w-8 h-8 text-brand-400" />
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-dark-border">
        <div>
          <p className="text-gray-500 text-sm">Total Airdrops</p>
          <p className="text-2xl font-bold text-brand-400">{AIRDROPS.length}</p>
        </div>
        <div>
          <p className="text-gray-500 text-sm">Avg Tokens</p>
          <p className="text-2xl font-bold text-green-400">
            {Math.round(
              AIRDROPS.reduce((sum, a) => sum + a.estimatedTokens, 0) / AIRDROPS.length
            )}
          </p>
        </div>
        <div>
          <p className="text-gray-500 text-sm">Status</p>
          <p className="text-2xl font-bold text-yellow-400">Active</p>
        </div>
      </div>
    </div>
  )
}