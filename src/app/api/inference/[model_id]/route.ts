import { NextResponse } from "next/server"
import { MOCK_MODELS } from "@/lib/mock-data"

export async function POST(
  req: Request,
  { params }: { params: Promise<{ model_id: string }> }
) {
  try {
    const { inputs } = await req.json()
    const { model_id: modelId } = await params
    
    // Validate model
    const model = MOCK_MODELS.find(m => m.id === modelId)
    if (!model) {
      return NextResponse.json({ error: "Model not found on HuggingHub" }, { status: 404 })
    }

    if (!inputs) {
      return NextResponse.json({ error: "No inputs provided for inference" }, { status: 400 })
    }

    // Await artificial latency to simulate GPU compute time (1s - 3s)
    await new Promise(resolve => setTimeout(resolve, Math.random() * 2000 + 1000))

    let output = ""

    // Simple mocked logic based on model task
    if (model.task.includes("Text Generation")) {
      output = `[Mock Generated Output] Continuing from "${inputs}":\n\nThis is a computationally synthesized sequence modeling what a ${model.name} prediction looks like.`
    } else if (model.task.includes("Automatic Speech Recognition")) {
      output = `[MOCK TRANSCRIPT]: "The input audio string was processed successfully."`
    } else if (model.task.includes("Text-to-Image")) {
      output = `[IMAGE ARTIFACT]: (Pretend this is a beautiful generated image based on: "${inputs}")`
    } else {
      output = `Processed input: [${inputs}] via ${model.name}`
    }

    return NextResponse.json({ output }, { status: 200 })

  } catch (error) {
    console.error("Inference Error:", error)
    return NextResponse.json(
      { error: "Internal Server Error during model inference" },
      { status: 500 }
    )
  }
}
