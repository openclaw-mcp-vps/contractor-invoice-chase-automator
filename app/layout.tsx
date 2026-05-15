import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "InvoiceChase — Automate Your Invoice Follow-Ups",
  description: "Automatically follow up on overdue contractor invoices with escalating reminders. Built for freelancers and small agencies."
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="a1fa7119-d600-4287-a6f0-bb74332406b5"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
