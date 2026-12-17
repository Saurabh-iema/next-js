import Link from 'next/link'
import './globals.css'

export const metadata = { title: 'Server dashboard' }

export default function Layout({ children }) {
  return (
    <html lang="en">
      <body>
        <nav><Link href="/">Dashboard</Link> <Link href="/about">About</Link> <a href="/api/stats">API</a></nav>
        {children}
      </body>
    </html>
  )
}
