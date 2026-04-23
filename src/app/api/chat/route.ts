import { openai } from "@/lib/openai";
import { streamText } from "ai";

export async function POST(req: Request) {
    try {
        const { messages } = await req.json();

        console.log("getting meesage : ", messages)

        if (!messages) {
            return new Response("Messages are required", { status: 400 });
        }

        const result = await streamText({
            model: openai("gpt-4o-mini"), // ✅ correct usage
            messages,
        });

        return result.toTextStreamResponse();
    } catch (error) {
        console.error("Chat API Error:", error);
        return new Response("Something went wrong", { status: 500 });
    }
}