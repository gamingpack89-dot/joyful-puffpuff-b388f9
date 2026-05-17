import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
import React from 'react'
import '../styles.css'
import Navbar from '@/components/Navbar'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'RFC Royal Food Club — Fine Dining & Hospitality' },
      { name: 'description', content: 'RFC Royal Food Club — Luxury dining experience at its finest. Exquisite cuisine, royal ambiance.' },
    ],
    links: [
      { rel: 'icon', href: '/rfc-logo.png' },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body className="noise">
        <Navbar />
        {children}
        <Scripts />
      </body>
    </html>
  )
}
