'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  Zap,
  CheckCircle,
  ClipboardList,
  Gift,
  Sparkles,
} from 'lucide-react'

const navigation = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'Airdrops', href: '/airdrops', icon: Zap },
  { name: 'Checker', href: '/checker', icon: CheckCircle },
  { name: 'Tasks', href: '/tasks', icon: ClipboardList },
  { name: 'Rewards', href: '/rewards', icon: Gift },
]

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-64 bg-dark-surface border-r border-dark-border flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-dark-border">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-lg bg-gradient-brand flex items-center justify-center">
            <Sparkles className="w-6 h-6" />
          </div>
          <h1 className="text-xl font-bold bg-gradient-brand bg-clip-text text-transparent">
            AirDropHub
          </h1>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
        {navigation.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                isActive
                  ? 'bg-brand-600/20 text-brand-400 border border-brand-600/30'
                  : 'text-gray-400 hover:text-white hover:bg-dark-hover'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{item.name}</span>
            </Link>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-dark-border text-xs text-gray-500">
        <p>v1.0.0</p>
        <p>Web3 Airdrop Farming</p>
      </div>
    </aside>
  )
}