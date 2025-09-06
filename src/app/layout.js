import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Question Tracker - Master Your Practice',
  description: 'Intelligent question tracking system with notes, favorites, and progress analytics',
  keywords: 'question tracker, study app, practice questions, learning management',
  authors: [{ name: 'Question Tracker Team' }],
  viewport: 'width=device-width, initial-scale=1',
  themeColor: '#1e293b',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <head>
        {/* ✅ Use your custom favicon */}
        <link rel="icon" href="/logo-dsa.jpeg" type="image/jpeg" />
        <meta name="theme-color" content="#1e293b" />
      </head>
      <body className={`${inter.className} antialiased`}>
        <div className="min-h-screen bg-dark-900">
          {children}
        </div>
      </body>
    </html>
  )
}
