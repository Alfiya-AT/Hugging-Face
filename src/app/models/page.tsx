import Link from "next/link"
import { AppLayout } from "@/components/app-layout"
import { MOCK_MODELS } from "@/lib/mock-data"
import { Search, Filter, Download, ThumbsUp } from "lucide-react"
import { Input } from "@/components/ui/input"

export default function ModelsPage() {
  return (
    <AppLayout>
      <div className="flex-1 p-6 md:p-10 overflow-y-auto">
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="flex items-center justify-between border-b border-border/50 pb-6">
            <h1 className="text-3xl font-bold tracking-tight">Models</h1>
            <div className="text-muted-foreground text-sm font-medium">
              {MOCK_MODELS.length} models available
            </div>
          </div>
          
          <div className="flex gap-8">
            {/* Filter Sidebar (In-page) */}
            <aside className="w-64 space-y-6 hidden lg:block">
              <div className="space-y-4">
                <h3 className="font-semibold text-sm flex items-center gap-2">
                  <Filter className="w-4 h-4" /> Filters
                </h3>
                <div className="space-y-2">
                  <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Tasks</div>
                  {["Text Generation", "Text-to-Image", "Audio", "Multimodal"].map(task => (
                    <label key={task} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground cursor-pointer">
                      <input type="checkbox" className="rounded bg-accent border-border" />
                      {task}
                    </label>
                  ))}
                </div>
                <div className="space-y-2 pt-4 border-t border-border/50">
                  <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Libraries</div>
                  {["PyTorch", "TensorFlow", "JAX", "Transformers"].map(lib => (
                    <label key={lib} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground cursor-pointer">
                      <input type="checkbox" className="rounded bg-accent border-border" />
                      {lib}
                    </label>
                  ))}
                </div>
              </div>
            </aside>
            
            {/* Models Feed */}
            <div className="flex-1 space-y-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input placeholder="Filter by name..." className="pl-10 bg-accent/30" />
              </div>
              <div className="space-y-3">
                {MOCK_MODELS.map((model) => (
                  <Link href={`/models/${model.id}`} key={model.id} className="block group">
                    <div className="border border-border/50 bg-card rounded-xl p-5 hover:border-primary/50 hover:bg-accent/10 transition-all flex items-start justify-between">
                      <div className="space-y-1">
                        <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors flex items-center gap-2">
                          <span className="text-xl">¤</span> {model.name}
                        </h3>
                        <p className="text-sm text-muted-foreground">{model.task}</p>
                        <div className="flex items-center gap-4 text-xs font-medium text-muted-foreground pt-2">
                          <span className="flex items-center gap-1"><Download className="w-3 h-3" /> {(model.downloads / 1000000).toFixed(1)}M</span>
                          <span className="flex items-center gap-1"><ThumbsUp className="w-3 h-3" /> {model.likes}</span>
                          <span className="bg-accent px-2 py-0.5 rounded-sm">{model.framework}</span>
                        </div>
                      </div>
                      <div className="text-xs text-muted-foreground text-right">
                        Updated {new Date(model.updatedAt).toLocaleDateString()}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}
