import Link from "next/link"
import { AppLayout } from "@/components/app-layout"
import { ChevronRight } from "lucide-react"
import { MOCK_MODELS } from "@/lib/mock-data"

export default function Home() {
  return (
    <AppLayout>
      <div className="flex-1 p-6 md:p-10 lg:p-12 overflow-y-auto">
        <div className="max-w-4xl mx-auto space-y-12">
          <section className="space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">
              The AI community building the future.
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
              Discover, deploy, and collaborate on the latest machine learning models, datasets, and applications.
            </p>
          </section>

          <section>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-semibold">Trending Models</h2>
              <Link href="/models" className="text-sm text-primary hover:underline flex items-center">
                View all <ChevronRight className="w-4 h-4 ml-1" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {MOCK_MODELS.slice(0, 3).map((model) => (
                <Link href={`/models/${model.id}`} key={model.id} className="group border border-border/50 bg-card rounded-xl p-5 hover:border-primary/50 hover:shadow-[0_0_20px_rgba(255,210,30,0.05)] transition-all cursor-pointer flex flex-col justify-between">
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <h3 className="font-semibold group-hover:text-primary transition-colors">{model.name.split("/")[1]}</h3>
                      <p className="text-xs text-muted-foreground">{model.task} • {(model.downloads / 1000000).toFixed(1)}M Downloads</p>
                    </div>
                    <div className="bg-accent text-accent-foreground text-[10px] px-2 py-1 rounded-sm uppercase tracking-wide font-medium">Model</div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </div>
      <aside className="sticky top-0 h-[calc(100vh-4rem)] w-64 border-l border-border/50 bg-background/50 hidden xl:block p-6 mt-16">
        <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4">On this page</h3>
        <ul className="space-y-3 text-sm">
          <li><a href="#" className="text-primary hover:underline">Overview</a></li>
          <li><a href="#" className="text-muted-foreground hover:text-foreground transition-colors">Trending Models</a></li>
          <li><a href="#" className="text-muted-foreground hover:text-foreground transition-colors">Latest Datasets</a></li>
        </ul>
      </aside>
    </AppLayout>
  )
}
