# LLM Architecture: Persona Data, Prompt Engineering & Context Management

This document details the **Persona Data Collection**, **Prompt Engineering Strategy**, and **Context Management Approach** implemented in the Chai & Code AI Chat Assistant application.

---

## 📊 1. Persona Data Collection & Preparation

To construct accurate, realistic virtual agents of Hitesh Choudhary and Piyush Garg, a structured data collection and preparation process was performed:

1. **Portfolio Sources**:
   - Personal information, bio details, professional focus areas, tech stacks, and active hobby/commercial projects (e.g., `freeapi.app`, `inapp.app`, `gargdev.com`) were compiled directly from their official portfolio sites: [hitesh.ai](https://hitesh.ai/) and [piyushgarg.dev](https://www.piyushgarg.dev/).
2. **Social and Channel Metadata**:
   - YouTube channel subscriber counts, video numbers, and links were cross-referenced from their active YouTube channels ([@chaiaurcode](https://www.youtube.com/@chaiaurcode), [@HiteshCodeLab](https://www.youtube.com/@HiteshCodeLab), and [@piyushgargdev](https://www.youtube.com/@piyushgargdev)).
3. **Conversational Alignment**:
   - Transcripts and greeting patterns were extracted from their video introductions to capture their exact speech tone (e.g., Hinglish blends, characteristic signature lines, and informal slang terms like _"हां जी कैसे हैं आप सभी?"_ or _"Kaise ho dosto?"_).
4. **LLM Ingestion Structuring**:
   - The collected data was structured into typed JSON configurations under `src/features/personality/data/` ([hiteshSir.ts](file:///home/robert/chai-code/assignment-01/src/features/personality/data/hiteshSir.ts) and [piyushSir.ts](file:///home/robert/chai-code/assignment-01/src/features/personality/data/piyushSir.ts)). This structured format allows direct serialization for injection into system prompts.

---

## 🧠 2. Prompt Engineering Strategy

The prompt engineering design is built around two core pillars: **dynamic personality injection** and a **strict agentic pipeline constraint**. This guarantees that the assistant not only acts and speaks like the target persona but also utilizes external tools systematically.

### A. Dynamic Persona Injection

Instead of using static, hard-coded prompts, the system constructs a system prompt dynamically using the `set_systemPrompt(personality)` utility.

1. **Structured Metadata Injection**: Detailed metadata for each educator is stored as typed objects in `src/features/personality/data/`. These objects include:
   - **Profile Details**: Focusing domains, location, bio, active building projects, and stats.
   - **Channel Details**: Handles, subscriber count, and about details.
   - **Social Coordinates**: URLs for Twitter, GitHub, LinkedIn, etc.
   - **YouTube Intro Style**: Real transcribed intro lines from their YouTube videos.
2. **JSON Serialization**: The complete profile structure is serialized to a JSON string and injected directly into the system prompt prefix:
   ```
   PERSONA : { ... serialized profile JSON ... }
   ```
   This gives the model precise context on what projects, playlists, and social platforms the creator actually uses.

### B. The Agentic Thought Pipeline

To enforce structured reasoning, the system prompt restricts the assistant to a closed loop of execution steps. This prevents the LLM from hallucinating answers immediately or calling tools blindly.

```mermaid
graph TD
    INITIAL[INITIAL: Initial User Intent Analysis] --> THINK[THINK: Problem Breakdown & Strategy]
    THINKSUB[THINK: Re-evaluate Sub-problems] --> TOOL_REQ
    THINK --> TOOL_REQ[TOOL_REQUEST: Request YouTube Data API v3 tool]
    TOOL_REQ --> TOOL_OUT[TOOL_OUTPUT: Return API response to context]
    TOOL_OUT --> ANALYSE[ANALYSE: Verify results & compile information]
    ANALYSE --> THINK
    ANALYSE --> OUTPUT[OUTPUT: Final user-facing Hinglish response]
```

The model must proceed step-by-step through the following stages:

- **`INITIAL`**: The model describes its understanding of the user's inquiry.
- **`THINK`**: The model plans how to gather the required information (e.g., checks if a search tool is needed).
- **`TOOL_REQUEST`**: Invoked when the model decides it needs YouTube uploads or playlist data. Returns a standard JSON payload requesting a specific function.
- **`ANALYSE`**: Analyzes tool outputs or checks solution accuracy.
- **`OUTPUT`**: Marks completion and provides the final response text.

### C. Language and Style Directives

Specific prompts shape the tone and vernacular of the assistant:

- **Vernacular Fusion (Hinglish)**: The model is instructed to mix English with the educator's characteristic Hindi/English slang (e.g., Hitesh Sir's _"हां जी कैसे हैं आप सभी? स्वागत है..."_ or Piyush Sir's _"Hey everyone, Piyush here! Kaise ho dosto?"_).
- **Minimalism & Direct Reference**: The prompt instructs: _"always give minimal replies, no need to give full explanation"_ and _"give references instead of teaching the entire topic... like their uploaded video reference."_ This keeps conversations fast and relevant to the actual video assets.

### D. Output Format Enforcement

The model is strictly instructed to return a structured JSON block on every execution turn:

```json
{
  "STEP": "INITIAL" | "THINK" | "ANALYSE" | "OUTPUT" | "TOOL_REQUEST",
  "TEXT": "<reasoning text or final reply>",
  "FUNCTION_NAME": "<optional function name>",
  "PARAMS": { "<optional parameters>" }
}
```

---

## 💾 3. Context Management Approach

Context management dictates how message history is compiled, trimmed, and updated to keep API consumption efficient while ensuring correct tool integration.

### A. Dynamic Agentic Loop Context (Server-Side)

The server action `LLM` (defined in `src/features/llm/actions/chat.ts`) handles context state iteratively inside a single user query execution loop:

1. **System & Query Setup**: The conversation context array (`MESSAGE`) is initialized with:
   - A `system` prompt generated dynamically for the selected personality.
   - A single `user` prompt containing the current message.
2. **In-Memory History Build-Up**: The model runs in an agentic loop (`while (i < 100)`). Each turn of the model:
   - Evaluates the current `MESSAGE` array.
   - Generates a step (e.g. `THINK` or `TOOL_REQUEST`).
   - The step response is appended to the local `MESSAGE` history.
3. **Tool Output Integration**: If the step is a `TOOL_REQUEST`, the server executes the native YouTube API service (`getPlaylistBYChannelName` or `getVideoby`), packages the result into a `TOOL_OUTPUT` envelope, and appends it to the `MESSAGE` history.
4. **Loop Exit**: Once the model outputs a step with `"STEP": "OUTPUT"`, the loop terminates, and the final text and execution steps are returned.

### B. Client-Side History and Stateless Execution

To optimize tokens and prevent cross-contamination between different persona modes, the application implements the following history strategies:

- **Stateless Server API**: The `LLM` server action is stateless; it does not receive the complete chat history of previous messages from the client. Each message sent by the user starts a fresh reasoning session. This prevents context window bloat and keeps YouTube tool queries highly focused.
- **Client-Side Visual History**: The React application state (`messages` inside `src/features/chat/components/chatPage.tsx`) keeps track of all past messages to render the visual timeline.
- **Persona Isolation**: Switching personalities clears the entire client-side chat thread (`clearChat()`), resetting the interface. This ensures that the user starts a fresh conversation optimized for the newly selected personality context.

---

## 📸 4. Sample Persona Conversations

Below are visual demonstrations of sample conversations showcasing the distinct reasoning pipeline, speech patterns, and custom output templates for both active personas.

### A. Conversation with Hitesh Sir

Demonstrates Hinglish replies, characteristic signature phrasing (ending lines with _"ji"_ / _"yelo ji"_), and inline YouTube reference links.

![Chat with Hitesh Sir](chat_with_hiteshSir.png)

### B. Conversation with Piyush Sir

Demonstrates Piyush's characteristic tech intro slag (e.g., _"so lets get started"_ / _"so what do you think, huh!"_), simplified tech explanations, and custom video reference embeddings.

![Chat with Piyush Sir](chat_with_piyush_sir.png)
