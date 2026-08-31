import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Ghost Content Studio',
  description: 'Criação e publicação de vídeos verticais para TikTok e Kwai.'
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  )
}
