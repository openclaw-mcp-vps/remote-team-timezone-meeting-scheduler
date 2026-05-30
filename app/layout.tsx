import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'TimeSync – Find Optimal Meeting Times Across Timezones',
  description: 'Analyzes team member timezones and availability to suggest optimal meeting times that minimize inconvenience for remote teams.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="4bdca501-e4d7-4aff-9cf2-ef0c6aae3722"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
