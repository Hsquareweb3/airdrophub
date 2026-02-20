import Sidebar from '@/components/Sidebar'
import Header from '@/components/Header'
import WalletChecker from '@/components/WalletChecker'

export default function CheckerPage() {
  return (
    <>
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto">
          <div className="px-8 py-6 space-y-6">
            <div>
              <h1 className="text-3xl font-bold mb-2">Wallet Eligibility Checker</h1>
              <p className="text-gray-400">Check which airdrops your wallet qualifies for</p>
            </div>

            <WalletChecker />

            <div className="py-6 text-center text-xs text-gray-600">
              <p>AirDropHub © 2024 • Web3 Airdrop Farming Dashboard</p>
            </div>
          </div>
        </main>
      </div>
    </>
  )
}