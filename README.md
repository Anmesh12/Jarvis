# JARVIS — Local AI Assistant

A browser-based personal assistant hosted on GitHub Pages. AI inference uses WebLLM/WebGPU on the visitor's device; no model API key or app backend is used.

## Features
- Local chat with Qwen2.5 0.5B Instruct (WebLLM).
- Allowlisted sandbox tools: arithmetic, local notes, local tasks.
- Browser localStorage for notes/tasks.
- Responsive JARVIS-inspired UI.
- GitHub Actions deployment.

## Limits and privacy
GitHub Pages serves static files only; it does not run a server or background agent. The model downloads in the browser on first use and requires a supported WebGPU browser/device. Small models are less capable than larger models; low-memory phones may fail to load it. The sandbox cannot run arbitrary code, access device files, control the OS, or browse the web. Chat history is held in page memory; notes/tasks persist in this browser's localStorage. Model assets are downloaded from the WebLLM model host. Do not enter sensitive information into a public website.

## Run locally
Requires Node.js 20+ (22 recommended):
```bash
npm install
npm run dev
```
Open the local URL printed by Vite.

## Deploy
1. Create or use a GitHub repository named `Jarvis`.
2. Upload this project to its `main` branch.
3. Open repository **Settings → Pages** and choose **GitHub Actions** as the source.
4. Open **Actions** and wait for the deployment workflow.
5. The site URL appears in the deployment summary and Settings → Pages.

The workflow configures the Vite base path from the repository name.

## Sandbox commands
- `help`
- `calculate (12 + 8) * 3`
- `save note Review Japanese vocabulary`
- `show notes`
- `add task Finish science homework`
- `show tasks`

## Troubleshooting
- WebGPU unavailable: try a recent supported desktop Chrome/Edge and compatible GPU.
- Model fails: check browser/device compatibility, available memory and storage.
- Blank deployment: verify Pages uses GitHub Actions and inspect the Actions run.

MIT licensed.
