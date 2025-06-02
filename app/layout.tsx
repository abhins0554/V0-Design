import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Navigation } from "@/components/navigation"
import { SidebarLeft } from "@/components/sidebar-left"
import { SidebarRight } from "@/components/sidebar-right"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "SocialConnect",
  description: "A modern social media platform",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange={false}>
          <div className="min-h-screen bg-background">
            <Navigation />
            <div className="container mx-auto px-4 py-6 max-w-7xl">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Left Sidebar - Hidden on mobile */}
                <aside className="hidden lg:block lg:col-span-3">
                  <div className="sticky top-20">
                    <SidebarLeft />
                  </div>
                </aside>

                {/* Main Content */}
                <main className="lg:col-span-6">{children}</main>

                {/* Right Sidebar - Hidden on mobile */}
                <aside className="hidden lg:block lg:col-span-3">
                  <div className="sticky top-20">
                    <SidebarRight />
                  </div>
                </aside>
              </div>
            </div>
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
