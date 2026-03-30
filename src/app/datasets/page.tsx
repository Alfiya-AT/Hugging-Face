import Link from "next/link"
import { AppLayout } from "@/components/app-layout"
import { MOCK_DATASETS } from "@/lib/mock-data"
import { Search, Filter, Download, Database } from "lucide-react"
import { Input } from "@/components/ui/input"

export default function DatasetsPage() {
  return (
    <AppLayout>
      <div className="flex-1 p-6 md:p-10 overflow-y-auto">
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="flex flex-col gap-2 border-b border-border/50 pb-6">
            <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
              <Database className="w-8 h-8 text-primary" />
              Datasets Directory
            </h1>
            <p className="text-muted-foreground text-sm font-medium">
              Browse {MOCK_DATASETS.length} curated community datasets ready for massive-scale training.
            </p>
          </div>
          
          <div className="flex gap-8">
            <aside className="w-64 space-y-6 hidden lg:block">
              <div className="space-y-4">
                <h3 className="font-semibold text-sm flex items-center gap-2">
                  <Filter className="w-4 h-4" /> Filters
                </h3>
                <div className="space-y-2">
                  <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Format</div>
                  {["CSV", "JSON Lines", "Parquet", "Image Folder"].map(fmt => (
                    <label key={fmt} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground cursor-pointer">
                      <input type="checkbox" className="rounded bg-accent border-border" />
                      {fmt}
                    </label>
                  ))}
                </div>
              </div>
            </aside>
            
            <div className="flex-1 space-y-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input placeholder="Filter datasets..." className="pl-10 bg-accent/30" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {MOCK_DATASETS.map((dataset) => (
                  <div key={dataset.id} className="group border border-border/50 bg-card rounded-xl p-5 hover:border-primary/50 hover:shadow-lg transition-all cursor-pointer flex flex-col justify-between h-40">
                    <div>
                      <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-1">
                        {dataset.name}
                      </h3>
                      <div className="flex flex-wrap gap-2 mt-3">
                        {dataset.taskCategories.map(cat => (
                          <span key={cat} className="bg-accent px-2 py-1 rounded text-xs font-medium text-muted-foreground">{cat}</span>
                        ))}
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-xs font-medium text-muted-foreground pt-4 border-t border-border/50">
                      <span className="flex items-center gap-1"><Download className="w-3 h-3" /> {(dataset.downloads / 1000).toFixed(0)}k</span>
                      <span>{dataset.size}</span>
                      <span>Update: {new Date(dataset.updatedAt).toLocaleDateString()}</span>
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
