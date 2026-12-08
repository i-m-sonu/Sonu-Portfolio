import type { Metadata, Viewport } from 'next'
import { Noto_Sans_JP, Geist_Mono } from 'next/font/google'
import './globals.css'

const geist = Noto_Sans_JP({ subsets: ['latin'], variable: '--font-geist' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })

export const metadata: Metadata = {
  title: 'Sonu Kumar | Software Engineer',
  description: 'Portfolio of Sonu Kumar, a software engineer exploring software, AI, and systems.',
}
export const viewport: Viewport = { colorScheme: 'dark', themeColor: '#111111' }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className="bg-background"><body className={`${geist.variable} ${geistMono.variable} font-sans antialiased`}>{children}</body></html>
}
