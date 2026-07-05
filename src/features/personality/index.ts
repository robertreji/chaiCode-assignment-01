import { hiteshSirData, hiteshSirPersonality } from "./data/hiteshSir";
import { piyushSirData, piyushSirPersonality } from "./data/piyushSir";
import type { PersonalityKey, PersonaData } from "./types";

/** Get the parsed persona data object for a given personality */
function getPersonaData(key: PersonalityKey): PersonaData {
  return key === "hitesh_sir" ? hiteshSirData : piyushSirData;
}

/** Get the JSON-stringified persona string for LLM prompt injection */
function getPersonaString(key: PersonalityKey): string {
  return key === "hitesh_sir" ? hiteshSirPersonality : piyushSirPersonality;
}

export {
  getPersonaData,
  getPersonaString,
  hiteshSirData,
  hiteshSirPersonality,
  piyushSirData,
  piyushSirPersonality,
};

export type { PersonalityKey, PersonaData };
