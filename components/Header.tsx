'use client'

import { useState } from 'react'
import { useAppStore } from '@/lib/store'
import { isValidEthereumAddress, shortenAddress } from '@/lib/api'
import { CheckCircle, AlertCircle, Wallet } from 'lucide-react'

export default function Header() {
  const connectedWallet = useAppStore((s) => s.connectedWallet)
  const [inputAddress, setInputAddress] = useState('')
  const [isValid, setIsValid] = useState<boolean | null>(null)

  const handleCheck = () => {
    const valid = isValidEthereumAddress(inputAddress)
    setIsValid(valid)
  }

  return (
    <header className="bg-dark-surface border-b border-dark-border">
      <div className="px-8 py-4">
        <div className="flex items-center justify-between gap-4">
          {/* Left: Connected Status */}
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-sm text-gray-400">
              Connected as{' '}
              <span className="text-brand-400 font-semibold">{connectedWallet}</span>
            </span>
          </div>

          {/* Center: Wallet Checker */}
          <div className="flex-1 max-w-md">
            <div className="flex gap-2">
              <div className="flex-1 relative">
                <input
                  type="text"
                  placeholder="Paste wallet address (0x...)"
                  value={inputAddress}
                  onChange={(e) => {
                    setInputAddress(e.target.value)
                    setIsValid(null)
                  }}
                  className="w-full !bg-dark-surface !border-dark-border text-sm"
                />
                {isValid !== null && (
                  <div className="absolute right-3 top-1/2 -translate-y-1/2">
                    {isValid ? (
                      <CheckCircle className="w-4 h-4 text-green-500" />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-red-500" />
                    )}
                  </div>
                )}
              </div>
              <button
                onClick={handleCheck}
                className="btn btn-primary text-sm flex items-center gap-2 whitespace-nowrap"
              >
                <Wallet className="w-4 h-4" />
                Check Eligibility
              </button>
            </div>
            {inputAddress && isValid === false && (
              <p className="text-xs text-red-400 mt-1">Invalid Ethereum address format</p>
            )}
          </div>

          {/* Right: Status */}
          <div className="text-right">
            <p className="text-xs text-gray-500">Status</p>
            <p className="text-sm font-semibold text-green-400">Active</p>
          </div>
        </div>
      </div>
    </header>
  )
}