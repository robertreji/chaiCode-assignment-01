# Chai & Code AI Chat Assistant

A premium, responsive, dual-personality AI chat assistant powered by Next.js (App Router), OpenAI, and the YouTube Data API. Interact with virtual agents modeled after two prominent Indian tech educators: **Hitesh Choudhary (Hitesh Sir)** and **Piyush Garg (Piyush Sir)**.

The assistant utilizes a custom Agentic Thought Process Pipeline (`INITIAL` → `THINK` → `TOOL_REQUEST` → `TOOL_OUTPUT` → `ANALYSE` → `OUTPUT`) to search YouTube content and playlists, returning rich video cards and references directly in the chat thread.

---

## 🌟 Key Features

- **Dual-Personality Agent Mode**: Toggle between **Hitesh Sir (@chaiaurcode)** and **Piyush Sir (@piyushgargdev)**. The prompt instructions, tone, Hindi/English slang, and context adapt dynamically.
- **Center Personality Switcher**: Swap active profiles easily by clicking the avatar badge in the center of the welcome screen.
- **YouTube Tool Integration**: The LLM autonomously requests tools to search uploads and fetch playlists using the YouTube Data API v3, resolving channel handles dynamically.
- **Rich Media Embeds**: Interactive video and playlist cards render directly in bubbles with custom covers and quick links.
- **Thought Process Visualizer**: Step-by-step trace dropdown mapping the internal reasoning stages, tool calls, parameters, and analysis.
- **Premium Chat UI**: Sleep, minimalist dark-mode design with responsive layout fits, micro-animations, glassmorphic panels, and zero viewport height scrolling container overflow.

---

## 🛠️ Architecture Overview

The codebase is organized following a strict **Feature-Based Architecture (Feature-Sliced Design)**:

```
src/
├── app/                      # Routing wrapper layer (App Router pages)
│   ├── globals.css           # Viewport heights, reset, and Tailwind v4 themes
│   └── page.tsx              # Thin page component wrapping the chat feature
│
└── features/                 # Self-contained business logic modules
    ├── chat/                 # Main chat UI logic and components
    │   ├── components/       # Decoupled UI components (Sidebar, MessageBubble, etc.)
    │   ├── utils/            # Text parsers (e.g. YouTube card detectors)
    │   └── index.ts          # public API barrel
    │
    ├── personality/          # Custom persona data structures and typed assets
    │   ├── data/             # Persona profiles (Hitesh Sir, Piyush Sir)
    │   └── index.ts          # public API barrel
    │
    └── llm/                  # Server-side OpenAI and YouTube agent integrations
        ├── actions/          # 'use server' Server Actions (OpenAI pipeline loop)
        ├── services/         # Client-side / third-party API fetchers (YouTube v3)
        └── index.ts          # public API barrel
```

---

## 🚀 Getting Started

### 1. Prerequisites

Make sure you have the following installed on your system:
- **Node.js**: `v20.x` or later
- **npm** or another modern package manager

### 2. Environment Configuration

Create a `.env` file in the root directory (or edit the existing one) and configure your API keys:

```env
# OpenAI API Key for Chat Completions (requires access to modern GPT-4 models)
OPENAI_API_KEY="your-openai-api-key"

# YouTube Data API v3 Key for content search capabilities
YOUTUBE_API_KEY="your-youtube-data-api-key"
```

### 3. Install Dependencies

Execute the following command to download and install all required modules:

```bash
npm install
```

### 4. Running the Development Server

Start the local development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your web browser to access the assistant.

### 5. Production Build & Verification

To verify that the code compiles cleanly and output a production bundle:

```bash
# Verify TypeScript types compiles successfully
npx tsc --noEmit

# Compile Next.js production code
npm run build
```
