import './globals.css'

export const metadata = {
  title: 'Gabriella Arruda - Nutricionista em Recife',
  description: 'Nutricionista especializada em Nutrição Clínica e Saúde da Mulher. Acompanhamento nutricional personalizado em Recife.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  )
}
