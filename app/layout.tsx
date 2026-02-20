import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'AirDropHub - Web3 Airdrop Farming Dashboard',
  description: 'Track, farm, and maximize your Web3 airdrops with AirDropHub',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-dark-bg text-white antialiased">
        <div className="flex h-screen overflow-hidden">
          {children}
        </div>
      </body>
    </html>
  )
}