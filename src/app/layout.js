// src/app/layout.js
export const metadata = {
  title: "Skylark",
  description: "Ecommerce app",
}

import "./globals.css"
import Providers from "./providers"

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw]">
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}