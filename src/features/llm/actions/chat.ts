"use server";

import { set_systemPrompt } from "@/src/features/llm/utils/systemPrompt";
import OpenAI from "openai";
import {
  getPlaylistBYChannelName,
  getVideoby,
} from "@/src/features/llm/services/youtubeApi";
import type { PersonalityKey } from "@/src/features/personality";
import type { LLMResponse, ToolStep } from "@/src/features/llm/types";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

interface ChatMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

const LLM = async (
  userinput: string,
  personality: PersonalityKey = "hitesh_sir"
): Promise<LLMResponse> => {
  const MESSAGE: ChatMessage[] = [];
  MESSAGE.push({
    role: "system",
    content: set_systemPrompt(personality),
  });
  MESSAGE.push({
    role: "user",
    content: userinput,
  });

  let i = 0;
  let response;
  const steps: ToolStep[] = [];

  while (i < 100) {
    response = await client.responses.create({
      model: "gpt-4.1",
      input: MESSAGE,
    });

    MESSAGE.push({
      role: "assistant",
      content: response.output_text,
    });
    i++;

    console.log("\n", response.output_text, "\n");

    let parsed: ToolStep;
    try {
      parsed = JSON.parse(response.output_text);
    } catch {
      console.error("Failed to parse LLM response JSON");
      parsed = {
        STEP: "OUTPUT",
        TEXT: response.output_text,
      };
    }

    steps.push(parsed);

    if (parsed.STEP === "TOOL_REQUEST") {
      if (parsed.FUNCTION_NAME === "getPlaylistBYChannelName") {
        try {
          const params = parsed.PARAMS as { channelName?: string };
          const tooloutput = await getPlaylistBYChannelName(
            params.channelName || ""
          );
          const toolMsg: ToolStep = {
            STEP: "TOOL_OUTPUT",
            TEXT: JSON.stringify(tooloutput),
          };
          steps.push(toolMsg);
          MESSAGE.push({
            role: "assistant",
            content: JSON.stringify(toolMsg),
          });
        } catch (toolErr) {
          console.error("Tool execution error:", toolErr);
          const toolMsg: ToolStep = {
            STEP: "TOOL_OUTPUT",
            TEXT: JSON.stringify({
              error: toolErr instanceof Error ? toolErr.message : String(toolErr),
            }),
          };
          steps.push(toolMsg);
          MESSAGE.push({
            role: "assistant",
            content: JSON.stringify(toolMsg),
          });
        }
      } else if (parsed.FUNCTION_NAME === "getVideoby") {
        try {
          const params = parsed.PARAMS as {
            CHANNELNAME?: string;
            channelName?: string;
          };
          const channelName = params.CHANNELNAME || params.channelName || "";
          const tooloutput = await getVideoby(channelName);
          const toolMsg: ToolStep = {
            STEP: "TOOL_OUTPUT",
            TEXT: JSON.stringify(tooloutput),
          };
          steps.push(toolMsg);
          MESSAGE.push({
            role: "assistant",
            content: JSON.stringify(toolMsg),
          });
        } catch (toolErr) {
          console.error("Tool execution error:", toolErr);
          const toolMsg: ToolStep = {
            STEP: "TOOL_OUTPUT",
            TEXT: JSON.stringify({
              error: toolErr instanceof Error ? toolErr.message : String(toolErr),
            }),
          };
          steps.push(toolMsg);
          MESSAGE.push({
            role: "assistant",
            content: JSON.stringify(toolMsg),
          });
        }
      }
    }

    if (parsed.STEP === "OUTPUT") {
      return {
        text: parsed.TEXT || "",
        steps: steps,
      };
    }
    i++;
  }

  return {
    text: "Error: Run limit exceeded without output.",
    steps: steps,
  };
};

export { LLM };
