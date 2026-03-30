"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Search, Compass, Box, Layers, Settings, User } from "lucide-react"

export function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  const links = [
    { href: "/models", label: "Models", icon: Box },
    { href: "/datasets", label: "Datasets", icon: Layers },
    { href: "/spaces", label: "Spaces", icon: Compass },
    { href: "/inference", label: "Inference API", icon: Settings },
  ]

  return (
    <div className="flex min-h-screen w-full bg-background text-foreground">
      <aside className="sticky top-0 h-screen w-64 border-r border-border/50 bg-background/95 backdrop-blur hidden md:flex flex-col">
        <div className="p-6">
          <Link href="/" className="flex items-center gap-2 text-xl font-bold tracking-tight">
            <span className="text-primary text-2xl">🤗</span>
            HuggingHub
          </Link>
        </div>
        <nav className="flex-1 px-4 space-y-2">
          {links.map(({ href, label, icon: Icon }) => {
            const isActive = pathname.startsWith(href)
            return (
              <Link 
                key={href} 
                href={href} 
                className={`flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors group ${
                  isActive ? "bg-accent text-accent-foreground" : "hover:bg-accent/50 hover:text-foreground text-muted-foreground"
                }`}
              >
                <Icon className={`w-4 h-4 transition-colors ${isActive ? "text-primary" : "group-hover:text-primary"}`} />
                {label}
              </Link>
            )
          })}
        </nav>
      </aside>
      
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-10 w-full border-b border-border/50 bg-background/80 backdrop-blur">
          <div className="flex h-16 items-center justify-between px-4 md:px-8 gap-4">
            <div className="flex-1 max-w-2xl relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input 
                type="text" 
                placeholder="Search models, datasets, spaces..." 
                className="w-full pl-10 pr-4 py-2 bg-accent/50 border border-border rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
              />
            </div>
            <div className="flex items-center gap-4">
              <Link href="/login" className="flex items-center justify-center w-8 h-8 rounded-full bg-accent hover:bg-accent/80 transition-colors">
                <User className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </header>

        <main className="flex-1 flex overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  )
}
