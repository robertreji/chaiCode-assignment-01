/** A single step in the LLM agent's thought process pipeline */
export interface ToolStep {
  STEP:
    | "INITIAL"
    | "THINK"
    | "TOOL_REQUEST"
    | "TOOL_OUTPUT"
    | "ANALYSE"
    | "OUTPUT";
  TEXT?: string;
  FUNCTION_NAME?: string;
  PARAMS?: Record<string, unknown>;
}

/** Response returned by the LLM server action */
export interface LLMResponse {
  text: string;
  steps: ToolStep[];
}
