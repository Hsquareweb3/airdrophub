import Sidebar from '@/components/Sidebar'
import Header from '@/components/Header'
import AirdropTable from '@/components/AirdropTable'

export default function AirdropsPage() {
  return (
    <>
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto">
          <div className="px-8 py-6 space-y-6">
            <div>
              <h1 className="text-3xl font-bold mb-2">All Airdrops</h1>
              <p className="text-gray-400">Browse and manage all active airdrop opportunities</p>
            </div>

            <AirdropTable />

            <div className="py-6 text-center text-xs text-gray-600">
              <p>AirDropHub © 2024 • Web3 Airdrop Farming Dashboard</p>
            </div>
          </div>
        </main>
      </div>
    </>
  )
}