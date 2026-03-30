import Link from "next/link"
import { AppLayout } from "@/components/app-layout"
import { MOCK_SPACES } from "@/lib/mock-data"
import { Search, Filter, Server, Play, Blocks } from "lucide-react"
import { Input } from "@/components/ui/input"

export default function SpacesPage() {
  return (
    <AppLayout>
      <div className="flex-1 w-full p-6 md:p-10 overflow-y-auto">
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="border-b border-border/50 pb-6">
            <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
              <Blocks className="w-8 h-8 text-primary" />
              Spaces Apps
            </h1>
            <p className="mt-2 text-muted-foreground text-sm font-medium">
              Host and share ML applications easily across {MOCK_SPACES.length} public spaces.
            </p>
          </div>
          
          <div className="flex gap-8">
            <aside className="w-64 space-y-6 hidden lg:block">
              <div className="space-y-4">
                <h3 className="font-semibold text-sm flex items-center gap-2">
                  <Filter className="w-4 h-4" /> Hardware
                </h3>
                <div className="space-y-2">
                  <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Free CPU</div>
                  {["A10G Small", "A10G Large", "A100", "L40S"].map(hardware => (
                    <label key={hardware} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground cursor-pointer">
                      <input type="checkbox" className="rounded bg-accent border-border" />
                      {hardware}
                    </label>
                  ))}
                </div>
              </div>
            </aside>
            
            <div className="flex-1 space-y-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input placeholder="Filter by Name, Author, or SDK..." className="pl-10 bg-accent/30" />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {MOCK_SPACES.map((space) => (
                  <div key={space.id} className="group flex flex-col justify-between overflow-hidden border border-border/50 bg-card rounded-2xl p-0 hover:border-primary/50 transition-all cursor-pointer h-56 shadow-sm">
                    <div className="bg-accent/40 h-24 w-full flex items-center justify-center p-4 relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent"></div>
                      <Server className="w-10 h-10 text-muted-foreground/30 relative z-10 group-hover:text-primary transition-colors" />
                    </div>
                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="text-sm font-bold text-foreground group-hover:text-primary transition-colors line-clamp-1 truncate block">
                          {space.name}
                        </h3>
                        <div className="text-xs mt-1 text-muted-foreground flex items-center gap-3">
                          <span className="flex items-center gap-1 bg-accent px-1.5 py-0.5 rounded text-[10px] font-semibold tracking-wider uppercase">
                            {space.sdk}
                          </span>
                          <span className="flex items-center gap-1 text-green-500 font-medium tracking-tight">
                            <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse mr-1"></span>
                            {space.status}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between mt-4 border-t border-border/50 pt-3">
                        <span className="text-xs font-semibold flex items-center gap-1 text-muted-foreground"><Play className="w-3 h-3 text-primary" /> App View</span>
                        <span className="text-xs text-muted-foreground">{space.likes} Likes</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}
