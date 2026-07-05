import type { PersonalityKey } from "@/src/features/personality";

/** Suggested prompts per personality, shown in empty state and footer */
export const suggestedPrompts: Record<PersonalityKey, string[]> = {
  hitesh_sir: [
    "Can I do DSA in HTML?",
    "Do you have any videos on React Native?",
    "Tell me about your hobby projects.",
    "What are the details of Chai aur Code channel?",
  ],
  piyush_sir: [
    "Suggest some Next.js projects for beginners.",
    "What is your channel about?",
    "Explain Node.js streams style.",
    "Do you have videos on Docker?",
  ],
};
