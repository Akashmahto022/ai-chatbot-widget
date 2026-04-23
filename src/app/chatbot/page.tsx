"use client";

import { useChat } from "@ai-sdk/react";

export default function ChatbotPage() {
    const { messages, sendMessage, status } = useChat();

    console.log("getting message : ", messages)

    return (
        <div className="max-w-md mx-auto h-screen flex flex-col border">

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-3 space-y-3">
                {messages.map((m) => (
                    <div
                        key={m.id}
                        className={`p-2 rounded ${m.role === "user"
                            ? "bg-blue-500 text-white text-right"
                            : "bg-gray-200 text-black"
                            }`}
                    >
                        {/* NEW SDK FORMAT */}
                        {m.parts?.map((part, i) => {
                            if (part.type === "text") {
                                return <span key={i}>{part.text}</span>;
                            }
                            return null;
                        })}
                    </div>
                ))}

                {status === "streaming" && (
                    <div className="text-gray-400 text-sm">Typing...</div>
                )}
            </div>

            {/* Input */}
            <form
                onSubmit={(e) => {
                    e.preventDefault();
                    const formData = new FormData(e.currentTarget);
                    const message = formData.get("message") as string;

                    if (!message) return;

                    sendMessage({
                        role: "user",
                        parts: [{ type: "text", text: message }],
                    });
                    e.currentTarget.reset();
                }}
                className="p-3 border-t flex gap-2"
            >
                <input
                    name="message"
                    placeholder="Ask something..."
                    className="flex-1 border rounded px-3 py-2"
                    autoFocus
                />
                <button
                    type="submit"
                    className="bg-black text-white px-4 py-2 rounded"
                >
                    Send
                </button>
            </form>
        </div >
    );
}