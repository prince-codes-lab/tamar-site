import React from 'react'
import './globals.css'

export const metadata = {
  description: 'Dear Tamar supports survivors of sexual violence, whoever you are, toward healing and wholeness.',
  title: 'Dear Tamar',
}

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props

  return (
    <html lang="en">
      <body>
        <main>{children}</main>
      </body>
    </html>
  )
}
