'use client'

import { useState } from 'react'
import { useAppStore } from '@/lib/store'
import { isValidEthereumAddress } from '@/lib/api'
import { AIRDROPS } from '@/lib/data'
import { CheckCircle, XCircle, Lightbulb } from 'lucide-react'
import Image from 'next/image'

export default function WalletChecker() {
  const prices = useAppStore((s) => s.prices)
  const [address, setAddress] = useState('')
  const [checked, setChecked] = useState(false)
  const [eligible, setEligible] = useState<string[]>([])

  const handleCheck = () => {
    if (!isValidEthereumAddress(address)) {
      alert('Please enter a valid Ethereum address')
      return
    }

    // Simulate eligibility check (in real app, would query on-chain)
    // For demo: consider first 5 as eligible if address contains certain patterns
    const isEligible = address.toLowerCase().includes('0x1') ||
      address.toLowerCase().includes('0x2')
    
    const eligibleList = isEligible
      ? AIRDROPS.slice(0, Math.floor(Math.random() * 5) + 3).map((a) => a.id)
      : AIRDROPS.slice(0, Math.floor(Math.random() * 3) + 1).map((a) => a.id)

    setEligible(eligibleList)
    setChecked(true)
  }

  const getTip = (airdrop: typeof AIRDROPS[0]) => {
    const tips: { [key: string]: string } = {
      zksync: 'Complete at least 5 transactions on zkSync to qualify',
      blast: 'Deposit and hold $100+ for the snapshot date',
      mode: 'Interact with Mode ecosystem DeFi protocols',
      layerzero: 'Bridge assets using LayerZero protocol',
      hyperliquid: 'Achieve $50k+ notional trading volume',
      arbitrum: 'Trade or provide liquidity on Arbitrum',
      optimism: 'Use multiple dApps on Optimism',
      polygon: 'Participate in Polygon DeFi activities',
      base: 'Deploy smart contract on Base testnet',
      mantle: 'Complete swap transactions on Mantle',
    }
    return tips[airdrop.id] || 'Meet the criteria to become eligible'
  }

  const getEstimatedValue = (airdrop: typeof AIRDROPS[0]) => {
    const priceKey = airdrop.tokenSymbol.toUpperCase()
    const price = prices[priceKey] || 0
    return airdrop.estimatedTokens * price
  }

  return (
    <div className="card">
      <div className="mb-6">
        <h2 className="text-xl font-bold mb-2">Wallet Eligibility Checker</h2>
        <p className="text-sm text-gray-400">Check which airdrops your wallet qualifies for</p>
      </div>

      <div className="space-y-4 mb-6">
        <input
          type="text"
          placeholder="Paste wallet address (0x...)"
          value={address}
          onChange={(e) => {
            setAddress(e.target.value)
            setChecked(false)
          }}
          className="w-full"
        />
        <button onClick={handleCheck} className="btn btn-primary w-full">
          Check Eligibility
        </button>
      </div>

      {checked && address && (
        <div className="space-y-4">
          <div className="p-4 bg-dark-hover rounded-lg border border-dark-border">
            <p className="text-xs text-gray-500 mb-1">Checking Address</p>
            <p className="font-mono text-sm text-brand-400">{address}</p>
          </div>

          <div className="space-y-3">
            {AIRDROPS.map((airdrop) => {
              const isElig = eligible.includes(airdrop.id)
              return (
                <div
                  key={airdrop.id}
                  className="p-4 bg-dark-hover rounded-lg border border-dark-border hover:border-brand-600/30 transition-all"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 mt-1">
                      {isElig ? (
                        <CheckCircle className="w-5 h-5 text-green-500" />
                      ) : (
                        <XCircle className="w-5 h-5 text-red-500" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="relative w-6 h-6 rounded-full bg-dark-surface flex-shrink-0">
                          <Image
                            src={airdrop.logoUrl}
                            alt={airdrop.project}
                            fill
                            className="rounded-full object-cover"
                            onError={(e) => {
                              e.currentTarget.style.opacity = '0'
                            }}
                          />
                        </div>
                        <h3 className="font-semibold">{airdrop.project}</h3>
                        {isElig ? (
                          <span className="badge badge-success text-xs">Eligible</span>
                        ) : (
                          <span className="badge badge-error text-xs">Not Eligible</span>
                        )}
                      </div>
                      <div className="flex items-start gap-2 text-sm">
                        <Lightbulb className="w-4 h-4 text-yellow-400 flex-shrink-0 mt-0.5" />
                        <p className="text-gray-400">{getTip(airdrop)}</p>
                      </div>
                      {isElig && (
                        <p className="text-sm text-green-400 mt-2 font-medium">
                          Est. Value: ${getEstimatedValue(airdrop).toLocaleString('en-US', {
                            maximumFractionDigits: 0,
                          })}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="p-3 bg-blue-500/10 border border-blue-500/30 rounded-lg text-sm text-blue-400">
            💡 <strong>Tip:</strong> Visit project websites to learn more about eligibility criteria
          </div>
        </div>
      )}
    </div>
  )
}