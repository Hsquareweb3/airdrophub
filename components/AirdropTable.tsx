'use client'

import { useAppStore } from '@/lib/store'
import { AIRDROPS } from '@/lib/data'
import { ExternalLink, ArrowRight } from 'lucide-react'
import Image from 'next/image'

export default function AirdropTable() {
  const prices = useAppStore((s) => s.prices)

  const getEstimatedValue = (airdrop: typeof AIRDROPS[0]) => {
    const priceKey = airdrop.tokenSymbol.toUpperCase()
    const price = prices[priceKey] || 0
    return airdrop.estimatedTokens * price
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'eligible':
        return 'badge-success'
      case 'not_eligible':
        return 'badge-error'
      default:
        return 'badge-info'
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case 'eligible':
        return 'Eligible ✓'
      case 'not_eligible':
        return 'Not Eligible'
      default:
        return 'Check Required'
    }
  }

  const daysUntilDeadline = (deadline: string) => {
    const end = new Date(deadline).getTime()
    const now = new Date().getTime()
    const days = Math.ceil((end - now) / (1000 * 60 * 60 * 24))
    return days > 0 ? `${days}d` : 'Ended'
  }

  return (
    <div className="card">
      <h2 className="text-xl font-bold mb-6">Active Airdrops</h2>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-dark-border">
              <th className="table-head table-cell text-left">Project</th>
              <th className="table-head table-cell text-left">Network</th>
              <th className="table-head table-cell text-center">Deadline</th>
              <th className="table-head table-cell text-left">Criteria</th>
              <th className="table-head table-cell text-center">Status</th>
              <th className="table-head table-cell text-right">Est. Value</th>
              <th className="table-head table-cell text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            {AIRDROPS.map((airdrop) => (
              <tr key={airdrop.id} className="table-row">
                <td className="table-cell">
                  <div className="flex items-center gap-3">
                    <div className="relative w-8 h-8 rounded-full bg-dark-hover flex-shrink-0">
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
                    <div>
                      <p className="font-semibold">{airdrop.project}</p>
                      <p className="text-xs text-gray-500">{airdrop.tokenSymbol}</p>
                    </div>
                  </div>
                </td>
                <td className="table-cell text-sm text-gray-400">{airdrop.network}</td>
                <td className="table-cell text-sm text-center">
                  <span className="text-yellow-400 font-medium">
                    {daysUntilDeadline(airdrop.deadline)}
                  </span>
                </td>
                <td className="table-cell text-sm text-gray-400">{airdrop.criteria}</td>
                <td className="table-cell">
                  <div className="flex justify-center">
                    <span className={`badge ${getStatusColor(airdrop.status)}`}>
                      {getStatusText(airdrop.status)}
                    </span>
                  </div>
                </td>
                <td className="table-cell text-right font-semibold text-brand-400">
                  ${getEstimatedValue(airdrop).toLocaleString('en-US', { maximumFractionDigits: 0 })}
                </td>
                <td className="table-cell">
                  <div className="flex justify-center">
                    <button className="p-2 hover:bg-dark-hover rounded-lg transition-colors">
                      <ArrowRight className="w-4 h-4 text-gray-400 hover:text-brand-400" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}