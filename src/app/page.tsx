"use client";

import { LLM } from "@/src/features/llm/OpenAi";
// import {getTranscript}from "@/src/features/y_transcripts/hitesh"
export default function Home() {
 async  function hiLLm() {
     console.log("clicked...")
    const output = await LLM("Do you have any videos on  app development react native.");
    console.log("final output",output)
//     const transcrpit =  await getTranscript(
//   "https://www.youtube.com/watch?v=B5LZnYYoLtY",
//   1
// );

    // console.log(transcrpit)   
 
  }
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
   
      <button
      onClick={hiLLm}
      >
        hitesh
      </button>
    </div>
  );
}
