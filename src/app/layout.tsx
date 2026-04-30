import type { Metadata } from 'next'
import { Toaster } from 'sonner'
import './globals.css'

export const metadata: Metadata = {
  title: 'InviteFlow — Invitaciones Elegantes con QR',
  description: 'Crea invitaciones digitales stunning y gestiona confirmaciones con códigos QR. Para bodas, quinceaños y eventos que importan.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className="min-h-screen bg-background">
        {children}
        <Toaster 
          position="bottom-right" 
          toastOptions={{
            style: {
              background: '#1E293B',
              color: '#fff',
              border: 'none',
            },
          }}
        />
      </body>
    </html>
  )
}
