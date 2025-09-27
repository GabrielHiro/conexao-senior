import './globals.css'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Conexão Sênior - Tecnologia com Calma',
  description: 'Plataforma de inclusão digital para a terceira idade. Conectando idosos a mentores de tecnologia.',
  keywords: 'inclusão digital, terceira idade, tecnologia, mentores, aprendizado',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body className={inter.className}>
        <a href="#main-content" className="skip-link">
          Pular para o conteúdo principal
        </a>
        {children}
      </body>
    </html>
  )
}
