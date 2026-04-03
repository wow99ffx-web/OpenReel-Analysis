import { useState } from "react";

const slides = [
  { id: "cover", label: "🎬 Cover" },
  { id: "overview", label: "🗺️ Overview" },
  { id: "architecture", label: "🏗️ Architecture" },
  { id: "tech-stack", label: "🧰 Tech Stack" },
  { id: "backend", label: "⚙️ Backend" },
  { id: "export-system", label: "📤 Export System" },
  { id: "export-flow", label: "🔄 Export Flow" },
  { id: "export-formats", label: "🎞️ Export Formats" },
  { id: "export-integration", label: "🔗 Integration" },
  { id: "packages", label: "📦 Packages" },
  { id: "summary", label: "✅ Summary" },
];

export default function App() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => Math.max(0, c - 1));
  const next = () => setCurrent((c) => Math.min(slides.length - 1, c + 1));

  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col" style={{ fontFamily: "'Segoe UI', sans-serif" }}>
      {/* Top Nav */}
      <nav className="bg-gray-900 border-b border-gray-800 px-4 py-3 flex items-center gap-2 overflow-x-auto">
        <span className="text-purple-400 font-bold text-sm mr-3 whitespace-nowrap">🔬 RE Analysis</span>
        {slides.map((s, i) => (
          <button
            key={s.id}
            onClick={() => setCurrent(i)}
            className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
              i === current
                ? "bg-purple-600 text-white"
                : "bg-gray-800 text-gray-400 hover:bg-gray-700"
            }`}
          >
            {s.label}
          </button>
        ))}
      </nav>

      {/* Slide Area */}
      <main className="flex-1 overflow-y-auto">
        {current === 0 && <SlideCover />}
        {current === 1 && <SlideOverview />}
        {current === 2 && <SlideArchitecture />}
        {current === 3 && <SlideTechStack />}
        {current === 4 && <SlideBackend />}
        {current === 5 && <SlideExportSystem />}
        {current === 6 && <SlideExportFlow />}
        {current === 7 && <SlideExportFormats />}
        {current === 8 && <SlideExportIntegration />}
        {current === 9 && <SlidePackages />}
        {current === 10 && <SlideSummary />}
      </main>

      {/* Bottom Nav */}
      <footer className="bg-gray-900 border-t border-gray-800 px-6 py-3 flex items-center justify-between">
        <button
          onClick={prev}
          disabled={current === 0}
          className="px-5 py-2 bg-gray-800 hover:bg-gray-700 disabled:opacity-30 rounded-lg text-sm font-medium transition-all"
        >
          ← Prev
        </button>
        <span className="text-gray-500 text-sm">
          {current + 1} / {slides.length}
        </span>
        <button
          onClick={next}
          disabled={current === slides.length - 1}
          className="px-5 py-2 bg-purple-700 hover:bg-purple-600 disabled:opacity-30 rounded-lg text-sm font-medium transition-all"
        >
          Next →
        </button>
      </footer>
    </div>
  );
}

/* ─── Slide Components ─────────────────────────────────────── */

function SlideCover() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] px-6 text-center gap-6">
      <div className="text-7xl">🎬</div>
      <h1 className="text-5xl font-extrabold bg-gradient-to-r from-purple-400 via-pink-400 to-red-400 bg-clip-text text-transparent leading-tight">
        OpenReel Video Editor
      </h1>
      <p className="text-2xl text-gray-300 font-semibold">100% Reverse Engineering Analysis</p>
      <div className="bg-gray-800 border border-gray-700 rounded-2xl px-8 py-5 max-w-2xl text-left mt-4">
        <p className="text-gray-300 text-lg leading-relaxed">
          <span className="text-purple-400 font-bold">Repo:</span>{" "}
          <code className="text-pink-400">github.com/sibuextra/online-editor-tool</code>
        </p>
        <p className="text-gray-300 text-lg mt-2 leading-relaxed">
          <span className="text-purple-400 font-bold">Real Name:</span> OpenReel Video — Open Source CapCut Alternative
        </p>
        <p className="text-gray-300 text-lg mt-2 leading-relaxed">
          <span className="text-purple-400 font-bold">Type:</span> 100% Client-Side Browser Video Editor
        </p>
        <p className="text-gray-300 text-lg mt-2 leading-relaxed">
          <span className="text-purple-400 font-bold">Lines of Code:</span> ~130,000+ (66k frontend + 59k core)
        </p>
      </div>
      <div className="flex gap-4 flex-wrap justify-center mt-2">
        {["React 18","TypeScript","WebCodecs","WebGPU","Zustand","MediaBunny","FFmpeg","IndexedDB"].map(t => (
          <Badge key={t} color="purple">{t}</Badge>
        ))}
      </div>
      <p className="text-gray-500 text-sm mt-4">👉 Navigate slides using the buttons above or below</p>
    </div>
  );
}

function SlideOverview() {
  return (
    <SlideLayout title="🗺️ Project Overview" subtitle="Kya hai ye tool aur kaise kaam karta hai?">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card color="purple" title="🎯 Kya Hai Ye?">
          <ul className="space-y-2 text-gray-300">
            <Li>Browser-based <b>Professional Video Editor</b></Li>
            <Li>CapCut ka Open Source alternative</Li>
            <Li><b>No server needed</b> — 100% client-side processing</Li>
            <Li>Koi video upload nahi hoti — data device pe hi rehta hai</Li>
            <Li>Chrome/Edge/Firefox/Safari support</Li>
          </ul>
        </Card>
        <Card color="blue" title="🏠 Kahan Chalta Hai?">
          <ul className="space-y-2 text-gray-300">
            <Li><b>Frontend Only:</b> React + Vite app</Li>
            <Li><b>No Backend Server</b> — Zero cloud calls for editing</Li>
            <Li>Cloudflare Pages pe deploy hota hai</Li>
            <Li>IndexedDB mein project local save hota hai</Li>
            <Li>PostHog se analytics track hoti hai (optional)</Li>
          </ul>
        </Card>
        <Card color="green" title="📁 Monorepo Structure">
          <div className="font-mono text-sm text-gray-300 space-y-1">
            <p className="text-yellow-400">openreel/</p>
            <p className="pl-4 text-blue-400">├── apps/web/ <span className="text-gray-500">(~66k lines)</span></p>
            <p className="pl-8 text-gray-400">└── src/ (React UI)</p>
            <p className="pl-4 text-pink-400">└── packages/core/ <span className="text-gray-500">(~59k lines)</span></p>
            <p className="pl-8 text-gray-400">└── src/ (Engines)</p>
          </div>
        </Card>
        <Card color="red" title="⚡ Features">
          <ul className="space-y-2 text-gray-300 text-sm">
            <Li>Multi-track Timeline (Unlimited tracks)</Li>
            <Li>Real-time GPU preview (WebGPU)</Li>
            <Li>20+ Text Animations</Li>
            <Li>Audio Effects (EQ, Reverb, Compressor)</Li>
            <Li>Color Grading + LUT Support</Li>
            <Li>Export: MP4, WebM, ProRes, Audio, Images</Li>
            <Li>4K @ 60fps editing & export</Li>
            <Li>Unlimited Undo/Redo (Immer-based)</Li>
          </ul>
        </Card>
      </div>
    </SlideLayout>
  );
}

function SlideArchitecture() {
  return (
    <SlideLayout title="🏗️ Architecture" subtitle="Poora system kaise bana hai — Layer by Layer">
      <div className="space-y-6">
        {/* Layer diagram */}
        <div className="bg-gray-900 rounded-2xl border border-gray-700 p-6">
          <h3 className="text-center text-gray-400 text-sm mb-4 font-semibold uppercase tracking-widest">System Layers (Top → Bottom)</h3>
          <div className="space-y-2 max-w-2xl mx-auto">
            {[
              { label: "🖥️ UI Layer (React 18)", desc: "Components, Timeline, Preview Panel, Inspector", color: "from-purple-900 to-purple-800", border: "border-purple-600" },
              { label: "🧠 State Layer (Zustand)", desc: "Project State, Editor State, Export State — immutable + Immer", color: "from-blue-900 to-blue-800", border: "border-blue-600" },
              { label: "🌉 Bridge Layer", desc: "Engine coordination — connects UI to core engines", color: "from-indigo-900 to-indigo-800", border: "border-indigo-600" },
              { label: "⚙️ Core Engines", desc: "VideoEngine, AudioEngine, TitleEngine, GraphicsEngine, ExportEngine", color: "from-green-900 to-green-800", border: "border-green-600" },
              { label: "🔧 Web APIs", desc: "WebCodecs, WebGPU, Web Audio API, IndexedDB, FileSystem API", color: "from-yellow-900 to-yellow-800", border: "border-yellow-600" },
              { label: "💻 Hardware", desc: "GPU (WebGPU rendering), CPU (WASM/Workers), RAM (LRU Cache)", color: "from-red-900 to-red-800", border: "border-red-600" },
            ].map((l) => (
              <div key={l.label} className={`bg-gradient-to-r ${l.color} border ${l.border} rounded-xl px-5 py-3 flex items-center gap-4`}>
                <span className="font-bold text-white text-sm w-56 shrink-0">{l.label}</span>
                <span className="text-gray-300 text-sm">{l.desc}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Design Principles */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { title: "Action-Based Editing", icon: "↩️", desc: "Har edit ek undoable action hai — history system complete" },
            { title: "Immutable State", icon: "🔒", desc: "Zustand + Immer se predictable state updates" },
            { title: "Engine Separation", icon: "🧩", desc: "Video, Audio, Graphics engines independent aur modular" },
            { title: "Progressive Enhancement", icon: "📈", desc: "WebGPU → Canvas2D graceful fallback system" },
          ].map((p) => (
            <div key={p.title} className="bg-gray-800 border border-gray-700 rounded-xl p-4 text-center">
              <div className="text-3xl mb-2">{p.icon}</div>
              <div className="font-bold text-white text-sm mb-1">{p.title}</div>
              <div className="text-gray-400 text-xs">{p.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </SlideLayout>
  );
}

function SlideTechStack() {
  return (
    <SlideLayout title="🧰 Tech Stack" subtitle="Kya kya technologies use ki gayi hain?">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {[
          {
            category: "🖼️ Frontend UI",
            color: "purple",
            items: [
              { name: "React 18", role: "Main UI framework — component-based editor panels" },
              { name: "TypeScript 5", role: "Type safety across 130k lines of code" },
              { name: "Vite", role: "Ultra-fast dev/build tool" },
              { name: "TailwindCSS", role: "Utility-first styling" },
              { name: "Framer Motion", role: "Smooth UI animations" },
              { name: "GSAP", role: "Professional timeline animations" },
            ],
          },
          {
            category: "🧠 State Management",
            color: "blue",
            items: [
              { name: "Zustand", role: "Lightweight global state — project, editor, export states" },
              { name: "Immer", role: "Immutable state updates with mutable syntax" },
            ],
          },
          {
            category: "🎨 UI Components",
            color: "pink",
            items: [
              { name: "Radix UI", role: "Dialog, Dropdown, Popover, Slider, Tabs, Select, Tooltip" },
              { name: "Lucide React", role: "Icon library (555+ icons)" },
              { name: "React Syntax Highlighter", role: "Code display in UI" },
            ],
          },
          {
            category: "🎥 Video Processing",
            color: "green",
            items: [
              { name: "WebCodecs API", role: "Hardware-accelerated video encode/decode in browser" },
              { name: "MediaBunny", role: "High-level media processing library built on WebCodecs" },
              { name: "THREE.js", role: "3D transforms, 3D perspective effects" },
              { name: "WebGPU", role: "GPU-accelerated frame compositing & rendering" },
            ],
          },
          {
            category: "🔊 Audio Processing",
            color: "yellow",
            items: [
              { name: "Web Audio API", role: "Real-time audio effects, mixing, effects chain" },
              { name: "AssemblyScript (WASM)", role: "FFT, WAV encoding, Beat detection — compiled to WebAssembly" },
              { name: "idb-keyval", role: "IndexedDB wrapper for project auto-save" },
            ],
          },
          {
            category: "🛠️ Dev & Build",
            color: "red",
            items: [
              { name: "pnpm workspaces", role: "Monorepo package management" },
              { name: "Vitest", role: "Unit testing framework" },
              { name: "ESLint", role: "Code quality linting" },
              { name: "Wrangler", role: "Cloudflare Pages deployment" },
              { name: "UUID", role: "Unique IDs for clips/tracks/projects" },
              { name: "PostHog", role: "Privacy-friendly analytics" },
            ],
          },
        ].map((cat) => (
          <div key={cat.category} className={`bg-gray-900 border rounded-2xl p-5 border-gray-700`}>
            <h3 className="font-bold text-white mb-3">{cat.category}</h3>
            <div className="space-y-2">
              {cat.items.map((item) => (
                <div key={item.name} className="flex flex-col">
                  <span className={`text-sm font-semibold ${colorText(cat.color)}`}>{item.name}</span>
                  <span className="text-xs text-gray-400">{item.role}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </SlideLayout>
  );
}

function SlideBackend() {
  return (
    <SlideLayout title="⚙️ Backend — Kaise Kaam Karta Hai?" subtitle="No server! Sab kuch browser ke andar hota hai">
      <div className="space-y-5">

        <div className="bg-gradient-to-r from-red-950 to-orange-950 border border-red-700 rounded-2xl p-5 text-center">
          <p className="text-2xl font-bold text-red-400">⚠️ Is tool ka KOI Traditional Backend Nahi Hai!</p>
          <p className="text-gray-300 mt-2">Koi Node.js/Python server nahi, koi database nahi, koi cloud API nahi (editing ke liye)</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Card color="blue" title="🧠 VideoEngine — Kaam Kya Karta Hai?">
            <ul className="space-y-2 text-gray-300 text-sm">
              <Li><b>MediaBunny</b> use karke video frames decode karta hai</Li>
              <Li><b>WebCodecs VideoDecoder</b> — hardware se frames extract</Li>
              <Li>Fallback: <b>HTMLVideoElement</b> seek karke frame draw</Li>
              <Li><b>OffscreenCanvas</b> pe frames composite karta hai</Li>
              <Li><b>LRU Frame Cache</b> — 500MB tak frames cache</Li>
              <Li><b>Parallel Frame Decoder</b> — multiple frames simultaneously</Li>
              <Li><b>GPUCompositor</b> — WebGPU se layers blend karta hai</Li>
              <Li><b>VideoEffectsEngine</b> — brightness/blur/chroma key apply</Li>
            </ul>
          </Card>

          <Card color="green" title="🔊 AudioEngine — Kaam Kya Karta Hai?">
            <ul className="space-y-2 text-gray-300 text-sm">
              <Li><b>Web Audio API</b> — complete audio processing graph</Li>
              <Li>EQ, Compressor, Reverb, Delay, Chorus effects</Li>
              <Li><b>Beat Detection</b> — WASM module (AssemblyScript compiled)</Li>
              <Li><b>Waveform visualization</b> — audio data analysis</Li>
              <Li>Audio Ducking, Noise Reduction</Li>
              <Li>Multi-track mixing with pan/volume per clip</Li>
              <Li><b>WAV Encoder</b> — WASM se fast WAV generation</Li>
              <Li>FFT analysis — WASM accelerated</Li>
            </ul>
          </Card>

          <Card color="purple" title="💾 Storage Backend (IndexedDB)">
            <ul className="space-y-2 text-gray-300 text-sm">
              <Li><b>idb-keyval</b> library use hoti hai</Li>
              <Li>Project auto-save browser ke IndexedDB mein</Li>
              <Li>Media files (videos, images, audio) blobs ke form mein store</Li>
              <Li>Koi cloud upload nahi — sab local</Li>
              <Li>Project export/import JSON format mein</Li>
            </ul>
          </Card>

          <Card color="yellow" title="🔧 Web Workers & WASM">
            <ul className="space-y-2 text-gray-300 text-sm">
              <Li><b>Web Workers</b> — background processing (non-blocking UI)</Li>
              <Li><b>AssemblyScript</b> se WASM compile kiya gaya:</Li>
              <Li className="pl-4">• <code className="text-pink-400">fft.wasm</code> — Fast Fourier Transform</Li>
              <Li className="pl-4">• <code className="text-pink-400">wav.wasm</code> — WAV audio encoding</Li>
              <Li className="pl-4">• <code className="text-pink-400">beat.wasm</code> — Beat detection</Li>
              <Li><b>OffscreenCanvas</b> — background frame rendering</Li>
            </ul>
          </Card>
        </div>

        <div className="bg-gray-900 border border-gray-700 rounded-2xl p-5">
          <h3 className="text-white font-bold mb-3">🔄 Rendering Pipeline (Kaise Frame Banta Hai?)</h3>
          <div className="flex flex-wrap gap-2 items-center justify-center">
            {[
              "Timeline Scrub", "→", "VideoEngine.renderFrame()",
              "→", "MediaBunny Decode", "→", "OffscreenCanvas Composite",
              "→", "Effects Apply (GPU)", "→", "Text/Graphics Overlay",
              "→", "Subtitles Render", "→", "ImageBitmap Output", "→", "Preview Canvas"
            ].map((s, i) => (
              <span key={i} className={s === "→" ? "text-gray-500 text-lg" : "bg-gray-800 border border-gray-600 px-3 py-1 rounded-lg text-sm text-white"}>
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>
    </SlideLayout>
  );
}

function SlideExportSystem() {
  return (
    <SlideLayout title="📤 Export System — Deep Dive" subtitle="ExportEngine ka poora anatomy">
      <div className="space-y-5">
        <div className="bg-gray-900 border border-gray-700 rounded-2xl p-5">
          <h3 className="text-white font-bold mb-4">📁 File Location</h3>
          <div className="font-mono text-sm bg-gray-800 rounded-xl p-4">
            <p className="text-yellow-400">packages/core/src/export/</p>
            <p className="pl-4 text-blue-400">├── index.ts <span className="text-gray-500">— Public exports</span></p>
            <p className="pl-4 text-pink-400">├── export-engine.ts <span className="text-gray-500">— Main ExportEngine class (~1000+ lines)</span></p>
            <p className="pl-4 text-green-400">└── types.ts <span className="text-gray-500">— All export types, presets, defaults</span></p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Card color="purple" title="🏭 ExportEngine Class">
            <ul className="space-y-2 text-gray-300 text-sm">
              <Li><b>Singleton pattern</b> — <code className="text-pink-400">getExportEngine()</code></Li>
              <Li>4 main export methods:</Li>
              <Li className="pl-4">• <code className="text-green-400">exportVideo()</code> — AsyncGenerator based</Li>
              <Li className="pl-4">• <code className="text-green-400">exportAudio()</code> — AsyncGenerator based</Li>
              <Li className="pl-4">• <code className="text-green-400">exportFrame()</code> — Single image</Li>
              <Li className="pl-4">• <code className="text-green-400">exportImageSequence()</code> — Frame sequence</Li>
              <Li><b>AbortController</b> se cancel support</Li>
              <Li>Real-time <b>progress tracking</b> via yield</Li>
            </ul>
          </Card>

          <Card color="blue" title="🔗 Engine Dependencies">
            <ul className="space-y-2 text-gray-300 text-sm">
              <Li><code className="text-pink-400">VideoEngine</code> — frame render karta hai</Li>
              <Li><code className="text-pink-400">AudioEngine</code> — audio mix karta hai</Li>
              <Li><code className="text-pink-400">TitleEngine</code> — text clips duration</Li>
              <Li><code className="text-pink-400">GraphicsEngine</code> — shapes/SVG/stickers</Li>
              <Li><code className="text-pink-400">UpscalingEngine</code> — AI resolution upscale</Li>
              <Li><code className="text-pink-400">MediaBunny</code> — muxing/encoding</Li>
              <Li><code className="text-pink-400">WAV Encoder (WASM)</code> — WAV audio</Li>
            </ul>
          </Card>
        </div>

        <Card color="green" title="⚡ Export Phases (Kaise Progress Hoti Hai?)">
          <div className="flex flex-wrap gap-3 items-center">
            {[
              { phase: "preparing", desc: "Settings validate, GPU init, encoders setup", color: "bg-yellow-900 border-yellow-600" },
              { phase: "rendering", desc: "Frame by frame render — VideoEngine call", color: "bg-blue-900 border-blue-600" },
              { phase: "encoding", desc: "VideoSampleSource mein frames push", color: "bg-purple-900 border-purple-600" },
              { phase: "muxing", desc: "MediaBunny output.finalize() — container write", color: "bg-green-900 border-green-600" },
              { phase: "complete", desc: "File download ya stream close", color: "bg-gray-700 border-gray-500" },
            ].map((p, i) => (
              <div key={p.phase} className="flex items-start gap-2">
                {i > 0 && <span className="text-gray-500 mt-3">→</span>}
                <div className={`${p.color} border rounded-xl p-3 text-center min-w-[120px]`}>
                  <div className="text-white font-bold text-sm capitalize">{p.phase}</div>
                  <div className="text-gray-300 text-xs mt-1">{p.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </SlideLayout>
  );
}

function SlideExportFlow() {
  return (
    <SlideLayout title="🔄 Export Flow — Step by Step" subtitle="User ne Export click kiya... ab kya hota hai?">
      <div className="space-y-4">
        {[
          {
            step: "1",
            title: "User: Export Button Click",
            detail: "UI mein Export dialog open hota hai — format, resolution, codec select",
            color: "bg-purple-900 border-purple-600",
          },
          {
            step: "2",
            title: "FileSystem API — Save Dialog",
            detail: "window.showSaveFilePicker() call → user choose karta hai kahan save karna hai → FileSystemWritableFileStream milta hai",
            color: "bg-blue-900 border-blue-600",
            code: "const handle = await window.showSaveFilePicker(opts)\nconst writableStream = await handle.createWritable()"
          },
          {
            step: "3",
            title: "ExportEngine.initialize()",
            detail: "MediaBunny import, VideoEngine + AudioEngine initialize, GPU compositor setup (WebGPU/Canvas2D)",
            color: "bg-indigo-900 border-indigo-600",
          },
          {
            step: "4",
            title: "Audio Rendering (FIRST)",
            detail: "AudioEngine.renderTimeline() call → Web Audio API se poori timeline ka audio mix → AudioBuffer create hota hai → AudioSampleSource mein chunks mein feed",
            color: "bg-green-900 border-green-600",
            code: "await this.encodeTimelineAudioToSource(project, audioSource)"
          },
          {
            step: "5",
            title: "MediaBunny Output Setup",
            detail: "Format (MP4/WebM/MOV) decide → OutputFormat create → StreamTarget → VideoSampleSource + AudioBufferSource → output.start()",
            color: "bg-yellow-900 border-yellow-600",
            code: "new Mp4OutputFormat() / new WebMOutputFormat()\nnew StreamTarget(chunkWriter, { chunked: true })\noutput.addVideoTrack(videoSource)\noutput.addAudioTrack(audioSource)"
          },
          {
            step: "6",
            title: "Frame-by-Frame Video Render Loop",
            detail: "Total frames calculate → har frame ke liye VideoEngine.renderFrame() call → ImageBitmap milta hai → VideoSampleSource.add() se encode",
            color: "bg-orange-900 border-orange-600",
            code: "for (frame = 0; frame < totalFrames; frame++) {\n  const bitmap = await videoEngine.renderFrame(project, time)\n  await videoSource.add(new VideoSample(bitmap, timestamp))\n  yield progress(phase: 'rendering', ...)\n}"
          },
          {
            step: "7",
            title: "StreamTarget → Disk Write",
            detail: "MediaBunny chunks data → chunkWriter → FileSystemWritableFileStream.write() → disk pe directly write hota hai (memory efficient)",
            color: "bg-red-900 border-red-600",
          },
          {
            step: "8",
            title: "Finalize + Download",
            detail: "output.finalize() → muxing complete → writableStream.close() → File save! Fallback: Blob → URL.createObjectURL → <a> click",
            color: "bg-gray-800 border-gray-600",
          },
        ].map((s) => (
          <div key={s.step} className={`${s.color} border rounded-xl p-4`}>
            <div className="flex items-start gap-3">
              <div className="bg-white text-gray-900 font-bold text-sm rounded-full w-7 h-7 flex items-center justify-center shrink-0">{s.step}</div>
              <div className="flex-1">
                <div className="font-bold text-white">{s.title}</div>
                <div className="text-gray-300 text-sm mt-1">{s.detail}</div>
                {s.code && (
                  <pre className="mt-2 bg-black/40 rounded-lg p-3 text-xs text-green-300 font-mono overflow-x-auto">{s.code}</pre>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </SlideLayout>
  );
}

function SlideExportFormats() {
  return (
    <SlideLayout title="🎞️ Export Formats & Presets" subtitle="Kya kya export kar sakte hain?">
      <div className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <Card color="blue" title="🎬 Video Formats">
            <div className="space-y-3 text-sm">
              {[
                { fmt: "MP4 (.mp4)", codecs: "H.264 / H.265", use: "Universal — YouTube, social media" },
                { fmt: "WebM (.webm)", codecs: "VP8 / VP9 / AV1", use: "Web-optimized format" },
                { fmt: "MOV (.mov)", codecs: "H.264 / ProRes", use: "Professional editing" },
              ].map(f => (
                <div key={f.fmt} className="bg-gray-800 rounded-xl p-3">
                  <div className="text-blue-400 font-bold">{f.fmt}</div>
                  <div className="text-gray-400">Codecs: {f.codecs}</div>
                  <div className="text-gray-500 text-xs">{f.use}</div>
                </div>
              ))}
            </div>
          </Card>

          <Card color="green" title="🎵 Audio Formats">
            <div className="space-y-3 text-sm">
              {[
                { fmt: "MP3", how: "MediaBunny Mp3OutputFormat" },
                { fmt: "WAV", how: "WASM WAV encoder (16/24/32 bit)" },
                { fmt: "AAC", how: "MediaBunny (fallback)" },
                { fmt: "OGG / FLAC", how: "WAV fallback" },
              ].map(f => (
                <div key={f.fmt} className="bg-gray-800 rounded-xl p-3">
                  <div className="text-green-400 font-bold">{f.fmt}</div>
                  <div className="text-gray-400 text-xs">{f.how}</div>
                </div>
              ))}
            </div>
          </Card>

          <Card color="purple" title="🖼️ Image Formats">
            <div className="space-y-3 text-sm">
              {[
                { fmt: "JPEG (.jpg)", how: "canvas.convertToBlob() — quality adjust" },
                { fmt: "PNG (.png)", how: "Lossless — transparency support" },
                { fmt: "WebP (.webp)", how: "Modern format — best compression" },
                { fmt: "Image Sequence", how: "Frame-by-frame export (ZIP)" },
              ].map(f => (
                <div key={f.fmt} className="bg-gray-800 rounded-xl p-3">
                  <div className="text-purple-400 font-bold">{f.fmt}</div>
                  <div className="text-gray-400 text-xs">{f.how}</div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <Card color="yellow" title="🎛️ Quality Presets (Built-in — 14+ Presets)">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
            {[
              { name: "4K Master", spec: "3840×2160 H.265 80Mbps", cat: "Broadcast" },
              { name: "4K ProRes HQ", spec: "3840×2160 ProRes 880Mbps", cat: "Broadcast" },
              { name: "4K ProRes 4444", spec: "3840×2160 Alpha channel", cat: "Broadcast" },
              { name: "YouTube 4K", spec: "3840×2160 H.264 50Mbps", cat: "Social" },
              { name: "YouTube 4K 60fps", spec: "3840×2160 60fps 65Mbps", cat: "Social" },
              { name: "YouTube 1080p High", spec: "1920×1080 25Mbps", cat: "Social" },
              { name: "YouTube 1080p", spec: "1920×1080 15Mbps", cat: "Social" },
              { name: "TikTok/Reels", spec: "1080×1920 Vertical 15Mbps", cat: "Social" },
              { name: "Twitter/X", spec: "1280×720 8Mbps", cat: "Social" },
              { name: "Web VP9", spec: "1280×720 WebM", cat: "Web" },
              { name: "Archive 4K", spec: "3840×2160 H.265 80Mbps", cat: "Archive" },
              { name: "Archive ProRes", spec: "1920×1080 ProRes 220Mbps", cat: "Archive" },
              { name: "MP3 Audio", spec: "48kHz 320kbps", cat: "Audio" },
              { name: "WAV 24-bit", spec: "48kHz 24-bit uncompressed", cat: "Audio" },
            ].map(p => (
              <div key={p.name} className="bg-gray-800 border border-gray-700 rounded-lg p-2">
                <div className="text-yellow-400 font-semibold">{p.name}</div>
                <div className="text-gray-400">{p.spec}</div>
                <div className="text-gray-600">{p.cat}</div>
              </div>
            ))}
          </div>
        </Card>

        <Card color="red" title="🤖 Smart Adaptive Logic">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm text-gray-300">
            <div className="bg-gray-800 rounded-xl p-3">
              <div className="text-red-400 font-bold mb-1">Memory Protection</div>
              <p>VP9/AV1/H.265 = max 1080p (heavy codecs)</p>
              <p>Video &gt;2 min = auto max 1080p + 30fps</p>
            </div>
            <div className="bg-gray-800 rounded-xl p-3">
              <div className="text-red-400 font-bold mb-1">Codec Fallback</div>
              <p>ProRes → H.264 (browser doesn't encode ProRes)</p>
              <p>Requested audio codec → fallback chain</p>
            </div>
            <div className="bg-gray-800 rounded-xl p-3">
              <div className="text-red-400 font-bold mb-1">Dimension Safety</div>
              <p>Width/Height always divisible by 2</p>
              <p>Max scale applied if too large</p>
            </div>
          </div>
        </Card>
      </div>
    </SlideLayout>
  );
}

function SlideExportIntegration() {
  return (
    <SlideLayout title="🔗 Export System Integration" subtitle="Export system kaise poore tool se connected hai?">
      <div className="space-y-5">
        <div className="bg-gray-900 border border-gray-700 rounded-2xl p-5">
          <h3 className="text-white font-bold mb-4">🗺️ Connection Map — Export System ke saath kya kya connected hai?</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              {
                from: "UI Export Button",
                to: "ExportEngine",
                how: "Zustand export store se settings pass",
                icon: "🖱️",
                color: "purple",
              },
              {
                from: "ExportEngine",
                to: "VideoEngine",
                how: "renderFrame(project, time) per frame call",
                icon: "🎥",
                color: "blue",
              },
              {
                from: "ExportEngine",
                to: "AudioEngine",
                how: "renderTimeline() se full audio mix",
                icon: "🔊",
                color: "green",
              },
              {
                from: "ExportEngine",
                to: "TitleEngine",
                how: "getAllTextClips() — text duration calculation",
                icon: "📝",
                color: "yellow",
              },
              {
                from: "ExportEngine",
                to: "GraphicsEngine",
                how: "getAllShapeClips/SVGClips/StickerClips()",
                icon: "🎨",
                color: "pink",
              },
              {
                from: "ExportEngine",
                to: "MediaBunny",
                how: "Output, VideoSampleSource, AudioBufferSource",
                icon: "📦",
                color: "orange",
              },
              {
                from: "ExportEngine",
                to: "UpscalingEngine",
                how: "WebGPU shader se resolution enhance",
                icon: "🔬",
                color: "red",
              },
              {
                from: "ExportEngine",
                to: "MediaEngine (MediaBunny)",
                how: "createExportDecoder per video clip",
                icon: "🎞️",
                color: "indigo",
              },
              {
                from: "ExportEngine",
                to: "FileSystem API / Blob",
                how: "StreamTarget → writableStream / downloadBlob()",
                icon: "💾",
                color: "teal",
              },
            ].map((c) => (
              <div key={c.from} className="bg-gray-800 border border-gray-700 rounded-xl p-3">
                <div className="text-2xl mb-2">{c.icon}</div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-white text-sm font-semibold">{c.from}</span>
                  <span className="text-gray-500">→</span>
                  <span className={`text-sm font-semibold ${colorText(c.color)}`}>{c.to}</span>
                </div>
                <div className="text-gray-400 text-xs mt-1">{c.how}</div>
              </div>
            ))}
          </div>
        </div>

        <Card color="blue" title="📡 Data Flow: Project → Export">
          <div className="font-mono text-xs space-y-1 text-gray-300">
            <p><span className="text-yellow-400">Project</span> {"{"} timeline, mediaLibrary, settings {"}"}</p>
            <p className="pl-4">↓ <span className="text-gray-500">pass to ExportEngine</span></p>
            <p><span className="text-blue-400">Timeline</span>.tracks → clips → mediaIds</p>
            <p className="pl-4">↓ <span className="text-gray-500">mediaId se mediaLibrary.items lookup</span></p>
            <p><span className="text-green-400">MediaItem</span>.blob → VideoDecoder input</p>
            <p className="pl-4">↓ <span className="text-gray-500">decoded frame → composite → encode</span></p>
            <p><span className="text-pink-400">VideoSampleSource</span>.add(frame) → MediaBunny mux</p>
            <p className="pl-4">↓ <span className="text-gray-500">chunked write</span></p>
            <p><span className="text-red-400">FileSystem</span>.write() → Disk / Blob download</p>
          </div>
        </Card>

        <Card color="green" title="📊 Progress System — Kaise User Ko Dikhata Hai?">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-300">
            <div>
              <p className="text-green-400 font-bold mb-2">ExportProgress Interface:</p>
              <div className="font-mono text-xs bg-gray-800 rounded-lg p-3">
                <p>phase: "preparing" | "rendering" | "encoding" | "muxing" | "complete"</p>
                <p>progress: number (0-1)</p>
                <p>estimatedTimeRemaining: number</p>
                <p>currentFrame: number</p>
                <p>totalFrames: number</p>
                <p>bytesWritten: number</p>
                <p>currentBitrate: number</p>
              </div>
            </div>
            <div>
              <p className="text-green-400 font-bold mb-2">Kaise Kaam Karta Hai:</p>
              <ul className="space-y-1">
                <Li>exportVideo() ek <b>AsyncGenerator</b> hai</Li>
                <Li>Har frame ke baad <code className="text-pink-400">yield progress</code></Li>
                <Li>UI <code className="text-pink-400">for await</code> loop se receive karta hai</Li>
                <Li>Cancel: <code className="text-pink-400">AbortController.abort()</code></Li>
                <Li>File size estimate: bitrate × duration formula</Li>
              </ul>
            </div>
          </div>
        </Card>
      </div>
    </SlideLayout>
  );
}

function SlidePackages() {
  return (
    <SlideLayout title="📦 All Packages — Detailed" subtitle="Har package kyun laga hai?">
      <div className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Card color="purple" title="apps/web — Frontend Packages">
            <div className="space-y-2">
              {[
                { pkg: "react + react-dom ^18.3", why: "Core UI framework" },
                { pkg: "zustand ^4.5", why: "Global state — project/editor/export" },
                { pkg: "@radix-ui/*", why: "Accessible headless UI components (8 packages)" },
                { pkg: "lucide-react ^0.555", why: "Icons — 555+ vector icons" },
                { pkg: "framer-motion ^12", why: "UI animations" },
                { pkg: "gsap ^3.14", why: "Professional timeline animations" },
                { pkg: "three ^0.182", why: "3D transforms/effects/perspective" },
                { pkg: "tailwind-merge ^3", why: "TailwindCSS class merging utility" },
                { pkg: "clsx ^2.1", why: "Conditional class joining" },
                { pkg: "class-variance-authority ^0.7", why: "Component variant system" },
                { pkg: "uuid ^13", why: "Unique IDs for clips/tracks" },
                { pkg: "posthog-js ^1.335", why: "Analytics tracking" },
                { pkg: "@openreel/core (workspace)", why: "Internal core engines package" },
              ].map(p => (
                <div key={p.pkg} className="flex justify-between gap-2 text-sm border-b border-gray-800 pb-1">
                  <code className="text-purple-400 text-xs">{p.pkg}</code>
                  <span className="text-gray-400 text-xs text-right">{p.why}</span>
                </div>
              ))}
            </div>
          </Card>

          <Card color="blue" title="packages/core — Core Engine Packages">
            <div className="space-y-2">
              {[
                { pkg: "mediabunny ^1.25", why: "🌟 KEY: Video/audio processing — WebCodecs wrapper" },
                { pkg: "@ffmpeg/ffmpeg ^0.12", why: "FFmpeg WASM — additional format support" },
                { pkg: "@ffmpeg/util ^0.12", why: "FFmpeg utility helpers" },
                { pkg: "gsap ^3.14", why: "Keyframe animation engine" },
                { pkg: "idb-keyval ^6.2", why: "IndexedDB — project auto-save storage" },
                { pkg: "immer ^11", why: "Immutable state updates (undo/redo)" },
                { pkg: "uuid ^13", why: "Unique IDs for all entities" },
              ].map(p => (
                <div key={p.pkg} className="flex justify-between gap-2 text-sm border-b border-gray-800 pb-1">
                  <code className="text-blue-400 text-xs">{p.pkg}</code>
                  <span className="text-gray-400 text-xs text-right">{p.why}</span>
                </div>
              ))}

              <div className="mt-4 pt-2">
                <p className="text-yellow-400 font-bold text-sm mb-2">Dev Dependencies (Build Tools):</p>
                {[
                  { pkg: "assemblyscript ^0.27", why: "WASM compiler — FFT, WAV, Beat detection" },
                  { pkg: "typescript ^5.4", why: "Type checking" },
                  { pkg: "vitest ^1.6", why: "Unit testing" },
                  { pkg: "fast-check", why: "Property-based testing" },
                ].map(p => (
                  <div key={p.pkg} className="flex justify-between gap-2 text-sm border-b border-gray-800 pb-1">
                    <code className="text-yellow-400 text-xs">{p.pkg}</code>
                    <span className="text-gray-400 text-xs text-right">{p.why}</span>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>

        <Card color="green" title="🌟 Star Packages — Export System ke liye Critical">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                pkg: "mediabunny",
                icon: "🎬",
                desc: "Export system ka CORE. WebCodecs ke upar built. Yahi karta hai MP4/WebM/MOV muxing, codec selection, VideoSampleSource, AudioBufferSource, StreamTarget sab kuch.",
                color: "yellow",
              },
              {
                pkg: "assemblyscript → .wasm",
                icon: "⚡",
                desc: "FFT analysis, WAV encoding, Beat detection — ye sab TypeScript-like language se WebAssembly compile hota hai. Browser mein native speed pe run karta hai.",
                color: "blue",
              },
              {
                pkg: "WebCodecs API (Browser)",
                icon: "🔧",
                desc: "Koi npm package nahi — built-in browser API. VideoEncoder, VideoDecoder, AudioEncoder, AudioDecoder — hardware GPU/CPU acceleration milti hai.",
                color: "green",
              },
              {
                pkg: "WebGPU API (Browser)",
                icon: "🎨",
                desc: "GPU Compositor ke liye. Frame compositing, AI upscaling shaders, video effects — direct GPU access.",
                color: "purple",
              },
              {
                pkg: "FileSystem Access API",
                icon: "💾",
                desc: "showSaveFilePicker() se user choose karta hai destination. FileSystemWritableFileStream se chunks directly disk pe stream hote hain — no memory overhead.",
                color: "red",
              },
              {
                pkg: "immer + zustand",
                icon: "🔒",
                desc: "Undo/redo system ka backbone. Har edit immer draft se hota hai — immutable snapshots. Export state bhi zustand mein manage hoti hai.",
                color: "orange",
              },
            ].map(p => (
              <div key={p.pkg} className="bg-gray-800 border border-gray-700 rounded-xl p-4">
                <div className="text-2xl mb-1">{p.icon}</div>
                <div className={`font-bold text-sm mb-1 ${colorText(p.color)}`}>{p.pkg}</div>
                <div className="text-gray-400 text-xs">{p.desc}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </SlideLayout>
  );
}

function SlideSummary() {
  return (
    <SlideLayout title="✅ Summary — Poora Picture" subtitle="Ek page mein complete analysis">
      <div className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { icon: "🏗️", title: "Architecture", val: "Monorepo (pnpm workspaces)\napps/web (React UI)\npackages/core (Engines)" },
            { icon: "🔧", title: "Backend?", val: "ZERO server!\n100% client-side\nBrowser APIs = Backend" },
            { icon: "📦", title: "Total Packages", val: "13 prod deps (web)\n7 prod deps (core)\n+ Browser native APIs" },
            { icon: "📏", title: "Code Size", val: "~130,000+ lines\n66k frontend\n59k core engines" },
          ].map(s => (
            <div key={s.title} className="bg-gray-900 border border-gray-700 rounded-2xl p-5 text-center">
              <div className="text-4xl mb-2">{s.icon}</div>
              <div className="text-white font-bold mb-2">{s.title}</div>
              <div className="text-gray-400 text-sm whitespace-pre-line">{s.val}</div>
            </div>
          ))}
        </div>

        <Card color="purple" title="📤 Export System — Final Summary">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
            <div>
              <p className="text-purple-400 font-bold mb-2">Files:</p>
              <ul className="space-y-1 text-gray-300">
                <Li><code>packages/core/src/export/export-engine.ts</code> — Main logic</Li>
                <Li><code>packages/core/src/export/types.ts</code> — All types/presets</Li>
              </ul>
              <p className="text-purple-400 font-bold mt-3 mb-2">Key APIs Used:</p>
              <ul className="space-y-1 text-gray-300">
                <Li>WebCodecs (VideoEncoder, AudioEncoder)</Li>
                <Li>WebGPU (GPU compositor)</Li>
                <Li>FileSystem Access API (disk streaming)</Li>
                <Li>Web Audio API (audio mixing)</Li>
                <Li>OffscreenCanvas (background rendering)</Li>
                <Li>AbortController (cancel support)</Li>
              </ul>
            </div>
            <div>
              <p className="text-purple-400 font-bold mb-2">Export Process:</p>
              <ul className="space-y-1 text-gray-300">
                <Li>1. Settings validate + GPU init</Li>
                <Li>2. MediaBunny Output create (MP4/WebM/MOV)</Li>
                <Li>3. Audio render first (complete mix)</Li>
                <Li>4. Frame loop: render → encode</Li>
                <Li>5. Chunks stream to disk (memory safe)</Li>
                <Li>6. Mux finalize → file complete</Li>
              </ul>
              <p className="text-purple-400 font-bold mt-3 mb-2">Connected To:</p>
              <ul className="space-y-1 text-gray-300">
                <Li>VideoEngine (frame rendering)</Li>
                <Li>AudioEngine (audio mix)</Li>
                <Li>TitleEngine, GraphicsEngine (duration)</Li>
                <Li>MediaEngine (video decoding)</Li>
                <Li>UpscalingEngine (AI upscale)</Li>
              </ul>
            </div>
          </div>
        </Card>

        <Card color="blue" title="💡 Key Insights — Unique Cheezein">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="bg-blue-950 border border-blue-700 rounded-xl p-3">
              <p className="text-blue-400 font-bold mb-1">🧠 AsyncGenerator Pattern</p>
              <p className="text-gray-300">Export functions generators hain — yield se real-time progress UI ko milti hai. Cancel bhi possible hai mid-export.</p>
            </div>
            <div className="bg-green-950 border border-green-700 rounded-xl p-3">
              <p className="text-green-400 font-bold mb-1">💾 Streaming to Disk</p>
              <p className="text-gray-300">File memory mein nahi banti — directly disk pe stream hoti hai. 4MB chunks mein. 4K video export bhi memory safe.</p>
            </div>
            <div className="bg-purple-950 border border-purple-700 rounded-xl p-3">
              <p className="text-purple-400 font-bold mb-1">🤖 AI Managed Code</p>
              <p className="text-gray-300">Officially Claude AI se code likha gaya hai — issue triage, code review, documentation sab AI karta hai. Human oversight Augustus karta hai.</p>
            </div>
          </div>
        </Card>

        <div className="bg-gradient-to-r from-purple-950 to-pink-950 border border-purple-700 rounded-2xl p-6 text-center">
          <p className="text-2xl font-bold text-white mb-2">🎉 Reverse Engineering Complete!</p>
          <p className="text-gray-300">
            OpenReel ek <span className="text-purple-400 font-bold">fully client-side</span> video editor hai jisme{" "}
            <span className="text-pink-400 font-bold">WebCodecs + MediaBunny + WebGPU</span> se professional-grade export hoti hai.{" "}
            Koi backend server nahi — browser hi sab kuch karta hai! 🚀
          </p>
        </div>
      </div>
    </SlideLayout>
  );
}

/* ─── Helper Components ─────────────────────────────────────── */

function SlideLayout({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-6">
        <h2 className="text-3xl font-extrabold text-white">{title}</h2>
        <p className="text-gray-400 mt-1">{subtitle}</p>
      </div>
      {children}
    </div>
  );
}

function Card({ color, title, children }: { color: string; title: string; children: React.ReactNode }) {
  const border: Record<string, string> = {
    purple: "border-purple-800 bg-purple-950/30",
    blue: "border-blue-800 bg-blue-950/30",
    green: "border-green-800 bg-green-950/30",
    red: "border-red-800 bg-red-950/30",
    yellow: "border-yellow-800 bg-yellow-950/30",
    pink: "border-pink-800 bg-pink-950/30",
    orange: "border-orange-800 bg-orange-950/30",
    teal: "border-teal-800 bg-teal-950/30",
    indigo: "border-indigo-800 bg-indigo-950/30",
  };
  return (
    <div className={`border rounded-2xl p-5 ${border[color] ?? "border-gray-700 bg-gray-900"}`}>
      <h3 className={`font-bold mb-3 ${colorText(color)}`}>{title}</h3>
      {children}
    </div>
  );
}

function Badge({ color, children }: { color: string; children: React.ReactNode }) {
  const styles: Record<string, string> = {
    purple: "bg-purple-900 text-purple-300 border-purple-700",
    blue: "bg-blue-900 text-blue-300 border-blue-700",
    green: "bg-green-900 text-green-300 border-green-700",
  };
  return (
    <span className={`border px-3 py-1 rounded-full text-xs font-medium ${styles[color] ?? styles.purple}`}>
      {children}
    </span>
  );
}

function Li({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <li className={`flex items-start gap-2 ${className}`}><span className="text-gray-500 mt-0.5 shrink-0">•</span><span>{children}</span></li>;
}

function colorText(color: string): string {
  const map: Record<string, string> = {
    purple: "text-purple-400",
    blue: "text-blue-400",
    green: "text-green-400",
    red: "text-red-400",
    yellow: "text-yellow-400",
    pink: "text-pink-400",
    orange: "text-orange-400",
    teal: "text-teal-400",
    indigo: "text-indigo-400",
  };
  return map[color] ?? "text-gray-400";
}
