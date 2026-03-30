import { AppLayout } from "@/components/app-layout"
import { Key, Activity, CreditCard, Terminal } from "lucide-react"

export default function InferenceApiPage() {
  return (
    <AppLayout>
      <div className="flex-1 w-full p-6 md:p-10 overflow-y-auto bg-background">
        <div className="max-w-4xl mx-auto space-y-10">
          <div className="border-b border-border/50 pb-6">
            <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
              <Terminal className="w-8 h-8 text-primary" />
              Serverless Inference API
            </h1>
            <p className="mt-2 text-muted-foreground text-sm font-medium">
              Run over 100,000 public models instantly without provisioning any infrastructure.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="border border-border/50 bg-card rounded-2xl p-6">
              <Key className="w-8 h-8 text-primary mb-4" />
              <h3 className="font-bold text-lg">Access Tokens</h3>
              <p className="text-xs text-muted-foreground mt-2 mb-4">You have 1 active API token.</p>
              <button className="text-xs bg-accent hover:bg-accent/80 transition-colors w-full py-2 rounded-lg font-semibold border border-border">Manage Tokens</button>
            </div>
            
            <div className="border border-border/50 bg-card rounded-2xl p-6 md:col-span-2">
              <Activity className="w-8 h-8 text-primary mb-4" />
              <h3 className="font-bold text-lg flex items-center justify-between">
                Usage Dashboard
                <span className="text-[10px] bg-green-500/10 text-green-500 px-2 py-1 rounded uppercase tracking-wider font-bold">Operational</span>
              </h3>
              <p className="text-xs text-muted-foreground mt-2 mb-4">Requests made in the last 30 days: 4,021 / 30,000</p>
              <div className="w-full bg-accent/30 rounded-full h-2 mb-2 border border-border/50 overflow-hidden">
                <div className="bg-primary h-2 rounded-full" style={{ width: "13%" }}></div>
              </div>
            </div>
          </div>
          
          <div className="space-y-4">
            <h3 className="font-semibold text-lg border-b border-border pb-2">Code Snippet Quickstart</h3>
            <pre className="bg-accent/20 p-6 rounded-2xl border border-border/50 text-sm overflow-x-auto text-muted-foreground">
              <code className="text-foreground">
<span className="text-primary font-semibold">import</span> requests<br/><br/>
API_URL = <span className="text-green-400">"https://hugginghub.local/api/inference/meta-llama-3-8b"</span><br/>
headers = {"{"}<span className="text-green-400">"Authorization"</span>: <span className="text-green-400">"Bearer hf_xxxxxxxxxxxxxxxxxx"</span>{"}"}<br/><br/>

<span className="text-primary font-semibold">def</span> query(payload):<br/>
&nbsp;&nbsp;&nbsp;&nbsp;response = requests.post(API_URL, headers=headers, json=payload)<br/>
&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-primary font-semibold">return</span> response.json()<br/><br/>
              </code>
            </pre>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}
