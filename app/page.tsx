import Sidebar from '@/components/Sidebar'
import Header from '@/components/Header'
import HeroSection from '@/components/HeroSection'
import AirdropTable from '@/components/AirdropTable'
import WalletChecker from '@/components/WalletChecker'
import RewardsEstimator from '@/components/RewardsEstimator'
import FarmingTasks from '@/components/FarmingTasks'

export default function Dashboard() {
  return (
    <>
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto">
          <div className="px-8 py-6 space-y-6">
            {/* Hero */}
            <HeroSection />

            {/* Active Airdrops Table */}
            <AirdropTable />

            {/* Two Column Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <WalletChecker />
              </div>
              <div className="lg:col-span-1">
                <FarmingTasks />
              </div>
            </div>

            {/* Rewards Estimator */}
            <RewardsEstimator />

            {/* Footer */}
            <div className="py-6 text-center text-xs text-gray-600">
              <p>AirDropHub © 2024 • Web3 Airdrop Farming Dashboard</p>
            </div>
          </div>
        </main>
      </div>
    </>
  )
}