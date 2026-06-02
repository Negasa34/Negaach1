import './globals.css'
import { Poppins } from 'next/font/google'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300','400','500','600','700','800'],
  display: 'swap',
})

export const metadata = {
  title: 'Negasa Chala | Full-Stack Developer',
  description: 'Premium developer portfolio showcasing modern React, Next.js, Tailwind, and Framer Motion work.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={poppins.className}>{children}</body>
    </html>
  )
}
