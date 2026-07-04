"use server";
import {set_systemPrompt} from "@/src/features/llm/systemPrompt"
import OpenAI from "openai";
import {getPlaylistBYChannelName, getVideoby} from "@/src/features/llm/tools"

const client = new OpenAI(
    {
        apiKey:process.env.OPENAI_API_KEY
    }
); 

const LLM = async (userinput,personality)=>{
    let MESSAGE=[]
    MESSAGE.push(
        {
        role: "system",
        content:set_systemPrompt(personality="hitesh_sir")
        }
    )
    MESSAGE.push(
        {
            role: "user",
            content:userinput
        }
    )
    let i=0;
    let response;
    while(i<100){

        response = await client.responses.create({
        model: "gpt-4.1",
        input:MESSAGE
        });
        MESSAGE.push({
            role:"assistant",
            content:response.output_text
        })
        i++;
        const parsed =JSON.parse(response.output_text)
        console.log("\n",response.output_text,"\n")
        if(parsed.STEP==="TOOL_REQUEST"){
            if(parsed.FUNCTION_NAME==="getPlaylistBYChannelName"){
                const tooloutput = await getPlaylistBYChannelName(parsed.PARAMS.channelName);
                MESSAGE.push({
                    role: "assistant",
                    content: JSON.stringify({
                        STEP: "TOOL_OUTPUT",
                        TEXT: JSON.stringify(tooloutput)
                    })
                });
            } else if(parsed.FUNCTION_NAME==="getVideoby"){
                const channelName = parsed.PARAMS.CHANNELNAME || parsed.PARAMS.channelName;
                const tooloutput = await getVideoby(channelName);
                MESSAGE.push({
                    role: "assistant",
                    content: JSON.stringify({
                        STEP: "TOOL_OUTPUT",
                        TEXT: JSON.stringify(tooloutput)
                    })
                });
            }
        }
        if(parsed.STEP==="OUTPUT"){
            return response.output_text
        }
        i++;
    }
    ;
} 

export {LLM}