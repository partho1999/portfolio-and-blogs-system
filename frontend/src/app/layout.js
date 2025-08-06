import './globals.css'

export const metadata = {
  title: 'Partho Portfolio',
  description: 'Software Engineer Portfolio - Partho Protim Sarkar',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white dark:bg-gray-900 dark:text-white">
        {children}
      </body>
    </html>
  )
} 