import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Database Query Cost Estimator — Predict Query Costs Before Execution',
  description: 'Analyze SQL queries and estimate execution cost, resource usage, and performance impact before running them in production.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="9e56702f-790b-4a8a-b2f1-8eb831b9241f"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
