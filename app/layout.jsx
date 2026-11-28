import { Inter } from 'next/font/google'
import './globals.css'
import ClientLayout from './components/ClientLayout'
import ChunkErrorBoundary from './components/ChunkErrorBoundary'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'NexaCRM — Smart Revenue & Customer Pipeline',
  description:
    'Close deals faster with NexaCRM. The modern SaaS CRM workspace for high-velocity teams to manage contacts, track pipelines, and accelerate revenue.',
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    shortcut: '/favicon.svg',
    apple: '/favicon.svg',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ChunkErrorBoundary>
          <ClientLayout>{children}</ClientLayout>
        </ChunkErrorBoundary>
      </body>
    </html>
  )
}