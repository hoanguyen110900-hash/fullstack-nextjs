import './globals.css'
import AuthSessionProvider from './components/SessionProvider'
import Navbar from './components/Navbar'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang='en'>
      <body>
        <AuthSessionProvider>
          <Navbar />
        </AuthSessionProvider>
        {children}
      </body>
    </html>
  )
}
