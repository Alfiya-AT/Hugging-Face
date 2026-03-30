"use client"

import { useState } from "react"
import { AppLayout } from "@/components/app-layout"
import { MOCK_MODELS } from "@/lib/mock-data"
import { notFound, useParams } from "next/navigation"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Download, Copy, Play, Loader2, Link2, FileCode } from "lucide-react"

export default function ModelPage() {
  const params = useParams()
  const modelId = params?.id as string
  const model = MOCK_MODELS.find(m => m.id === modelId)

  const [inputStr, setInputStr] = useState("")
  const [outputStr, setOutputStr] = useState("")
  const [loading, setLoading] = useState(false)

  if (!model) return notFound()

  const handleInference = async () => {
    setLoading(true)
    setOutputStr("")
    try {
      // Mocking the inference API call
      const res = await fetch(`/api/inference/${model.id}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ inputs: inputStr })
      })
      const data = await res.json()
      setOutputStr(data.output || data.error || "Generation complete.")
    } catch (err) {
      setOutputStr("Error generating result.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <AppLayout>
      <div className="flex-1 w-full bg-background flex flex-col">
        {/* Model Header */}
        <div className="border-b border-border/50 bg-accent/20">
          <div className="max-w-7xl mx-auto p-6 md:p-10 space-y-4">
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground flex items-center gap-3">
              {model.name.split("/")[0]} <span className="opacity-40 font-light">/</span> {model.name.split("/")[1]}
            </h1>
            <div className="flex items-center gap-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              <span className="bg-primary/10 text-primary px-3 py-1 rounded-sm flex items-center gap-2">
                <FileCode className="w-4 h-4" /> {model.task}
              </span>
              <span>Updated {new Date(model.updatedAt).toLocaleDateString()}</span>
              <span>{(model.downloads / 1000000).toFixed(1)}M Downloads</span>
            </div>
          </div>
        </div>

        {/* Content Tabs */}
        <div className="flex-1 p-6 md:p-10 max-w-7xl mx-auto w-full flex gap-10">
          <div className="flex-1 min-w-0 pr-8">
            <Tabs defaultValue="model-card" className="w-full">
              <TabsList className="bg-transparent space-x-2 border-b border-border/50 rounded-none w-full justify-start h-auto pb-px mb-6 px-0 overflow-x-auto">
                <TabsTrigger value="model-card" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-4 py-2 font-medium">Model Card</TabsTrigger>
                <TabsTrigger value="files" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-4 py-2 font-medium">Files and versions</TabsTrigger>
                <TabsTrigger value="api" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-4 py-2 font-medium">Inference API</TabsTrigger>
              </TabsList>
              
              <TabsContent value="model-card" className="space-y-6 prose prose-invert max-w-none prose-a:text-primary">
                <h2>About this model</h2>
                <p>
                  This is a mock model card for <strong>{model.name}</strong>. It is designed for {model.task.toLowerCase()}. 
                  The model utilizes the {model.framework} ecosystem.
                </p>
                <h3>How to use</h3>
                <pre className="bg-card p-4 rounded-xl border border-border overflow-x-auto text-sm">
                  <code>
{`import torch
from transformers import pipeline

pipe = pipeline("${model.task.toLowerCase().replace(/ /g, '-')}", model="${model.name}")
result = pipe("Hello, world!")
print(result)`}
                  </code>
                </pre>
              </TabsContent>

              <TabsContent value="files" className="space-y-4">
                <div className="border border-border rounded-xl bg-card overflow-hidden">
                  <div className="p-4 border-b border-border font-medium flex items-center justify-between">
                    <div>Filename</div>
                    <div className="w-24 text-right">Size</div>
                  </div>
                  <div className="p-4 flex items-center justify-between hover:bg-accent/30 text-sm">
                    <div className="flex items-center gap-2"><FileCode className="w-4 h-4 text-primary" /> config.json</div>
                    <div className="text-muted-foreground w-24 text-right">4.8 KB</div>
                  </div>
                  <div className="p-4 flex items-center justify-between hover:bg-accent/30 border-t border-border text-sm">
                    <div className="flex items-center gap-2"><FileCode className="w-4 h-4 text-primary" /> pytorch_model.bin</div>
                    <div className="text-muted-foreground w-24 text-right">14.2 GB</div>
                  </div>
                  <div className="p-4 flex items-center justify-between hover:bg-accent/30 border-t border-border text-sm">
                    <div className="flex items-center gap-2"><FileCode className="w-4 h-4 text-primary" /> tokenizer.json</div>
                    <div className="text-muted-foreground w-24 text-right">240 KB</div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="api">
                <Card className="bg-accent/20 border-border">
                  <CardContent className="p-6 space-y-4">
                    <h3 className="font-semibold text-lg flex items-center justify-between">
                      REST API <div className="text-xs bg-primary/20 text-primary px-2 py-1 rounded">POST /api/inference/{model.id}</div>
                    </h3>
                    <p className="text-sm text-muted-foreground">Send HTTP requests programmatically.</p>
                    <pre className="bg-background p-4 rounded-xl text-xs overflow-x-auto text-muted-foreground border border-border">
{`curl -X POST https://hugginghub.local/api/inference/${model.id} \\
  -H "Authorization: Bearer YOUR_TOKEN" \\
  -H "Content-Type: application/json" \\
  -d '{"inputs": "Your test input here"}'`}
                    </pre>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Inference Widget Column */}
          <aside className="hidden lg:block w-80 shrink-0 space-y-6 sticky top-20 self-start">
            <div className="pt-2 text-sm font-semibold text-foreground uppercase tracking-widest flex items-center gap-2">
              <Play className="w-4 h-4 text-primary" /> Hosted Inference
            </div>
            <Card className="border-border shadow-2xl bg-card">
              <div className="p-4 space-y-4">
                <textarea 
                  className="w-full bg-accent/30 border border-border/50 rounded-lg p-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary min-h-[120px] resize-none"
                  placeholder={`Type input for ${model.task}...`}
                  value={inputStr}
                  onChange={(e) => setInputStr(e.target.value)}
                />
                <Button className="w-full font-semibold" onClick={handleInference} disabled={loading || !inputStr}>
                  {loading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : "Compute"}
                </Button>

                {outputStr && (
                  <div className="mt-4 border-t border-border/50 pt-4">
                    <div className="text-xs text-muted-foreground font-semibold uppercase mb-2">Output</div>
                    <div className="bg-accent/30 border border-border/20 p-3 rounded-md text-sm whitespace-pre-wrap">
                      {outputStr}
                    </div>
                  </div>
                )}
              </div>
            </Card>

            <div className="pt-8 space-y-4">
              <div className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Quick Actions</div>
              <Button variant="outline" className="w-full justify-start text-muted-foreground hover:text-foreground">
                <Copy className="w-4 h-4 mr-2" /> Clone Repository
              </Button>
              <Button variant="outline" className="w-full justify-start text-muted-foreground hover:text-foreground">
                <Link2 className="w-4 h-4 mr-2" /> View discussions
              </Button>
            </div>
          </aside>
        </div>
      </div>
    </AppLayout>
  )
}
