export const MOCK_MODELS = [
  {
    id: "meta-llama-3-8b",
    name: "meta-llama/Meta-Llama-3-8B",
    task: "Text Generation",
    framework: "PyTorch",
    downloads: 12500000,
    likes: 45000,
    updatedAt: "2024-04-18T10:00:00Z",
  },
  {
    id: "stabilityai-sdxl",
    name: "stabilityai/stable-diffusion-xl-base-1.0",
    task: "Text-to-Image",
    framework: "PyTorch",
    downloads: 8300000,
    likes: 38000,
    updatedAt: "2023-07-26T10:00:00Z",
  },
  {
    id: "openai-whisper-large-v3",
    name: "openai/whisper-large-v3",
    task: "Automatic Speech Recognition",
    framework: "PyTorch",
    downloads: 5100000,
    likes: 21000,
    updatedAt: "2023-11-06T10:00:00Z",
  },
  {
    id: "mistralai-mixtral-8x7b",
    name: "mistralai/Mixtral-8x7B-v0.1",
    task: "Text Generation",
    framework: "PyTorch",
    downloads: 4200000,
    likes: 29000,
    updatedAt: "2023-12-11T10:00:00Z",
  },
]

export const MOCK_DATASETS = [
  {
    id: "ds-1",
    name: "HuggingFaceHQ/wikitext-103",
    taskCategories: ["Text Classification", "Language Modeling"],
    downloads: 2400000,
    size: "1.2 GB",
    updatedAt: "2022-09-01T10:00:00Z",
  },
  {
    id: "ds-2",
    name: "laion/laion-5b",
    taskCategories: ["Image Classification"],
    downloads: 880000,
    size: "240 TB",
    updatedAt: "2023-01-15T10:00:00Z",
  },
]

export const MOCK_SPACES = [
  {
    id: "sp-1",
    name: "black-forest-labs/FLUX.1-schnell",
    sdk: "Gradio",
    status: "Running",
    likes: 15400,
  },
  {
    id: "sp-2",
    name: "multimodalart/stable-audio-open",
    sdk: "Streamlit",
    status: "Building",
    likes: 8200,
  },
]
