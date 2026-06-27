import type { Metadata } from "next"
import { Cinzel, Playfair_Display, Poppins, Inter } from "next/font/google"
import "./globals.css"

const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-cinzel",
  display: "swap",
})

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
})

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
})

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Desi Vibes | Authentic Indian Fine Dining",
  description:
    "Experience India's authentic flavours with traditional recipes, royal hospitality, and unforgettable dining experiences in a village-themed luxury setting.",
  keywords: [
    "Indian restaurant",
    "fine dining",
    "Desi Vibes",
    "North Indian cuisine",
    "traditional recipes",
    "royal hospitality",
  ],
  openGraph: {
    title: "Desi Vibes | Authentic Indian Fine Dining",
    description:
      "Experience India's authentic flavours with traditional recipes, royal hospitality, and unforgettable dining experiences.",
    type: "website",
    locale: "en_IN",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${cinzel.variable} ${playfair.variable} ${poppins.variable} ${inter.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('theme');
                  if (theme === 'dark' || (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                    document.documentElement.classList.add('dark');
                  }
                } catch(e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-screen bg-[var(--background)] text-[var(--foreground)] antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  )
}
