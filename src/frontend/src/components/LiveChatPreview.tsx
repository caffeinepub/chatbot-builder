import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Bot, Send, User } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Chatbot } from "../backend";
import { useSendChatMessage } from "../hooks/useQueries";

interface Message {
  id: string;
  role: "user" | "bot";
  text: string;
}

interface Props {
  chatbot: Chatbot | null;
}

export default function LiveChatPreview({ chatbot }: Props) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);
  const sendMessage = useSendChatMessage();
  const chatbotId = chatbot?.id;
  const initialGreeting = chatbot?.initialGreeting ?? "";
  const fallbackMessage = chatbot?.fallbackMessage ?? "";

  // biome-ignore lint/correctness/useExhaustiveDependencies: only reset on chatbot id change
  useEffect(() => {
    if (chatbotId !== undefined) {
      setMessages([{ id: "greeting", role: "bot", text: initialGreeting }]);
    } else {
      setMessages([]);
    }
  }, [chatbotId]);

  // biome-ignore lint/correctness/useExhaustiveDependencies: scroll on messages change
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = () => {
    if (!input.trim() || !chatbot) return;
    const userMsg = input.trim();
    const msgId = `user-${Date.now()}`;
    setInput("");
    setMessages((prev) => [
      ...prev,
      { id: msgId, role: "user", text: userMsg },
    ]);
    sendMessage.mutate(
      { chatbotId: chatbot.id, message: userMsg },
      {
        onSuccess: (reply) => {
          setMessages((prev) => [
            ...prev,
            { id: `bot-${Date.now()}`, role: "bot", text: reply },
          ]);
        },
        onError: () => {
          setMessages((prev) => [
            ...prev,
            { id: `fb-${Date.now()}`, role: "bot", text: fallbackMessage },
          ]);
        },
      },
    );
  };

  return (
    <div className="card-glow bg-card rounded-xl overflow-hidden flex flex-col h-full">
      <div
        className="px-4 py-3 flex items-center gap-2.5"
        style={{ background: "oklch(0.45 0.18 250)" }}
      >
        <div className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center">
          <Bot className="w-4 h-4 text-white" />
        </div>
        <div>
          <p className="text-xs font-semibold text-white">
            {chatbot ? chatbot.name : "Live Chat Preview"}
          </p>
          <p className="text-[10px] text-white/70">Online</p>
        </div>
      </div>

      <ScrollArea className="flex-1 p-4" style={{ height: 220 }}>
        {!chatbot ? (
          <p className="text-xs text-muted-foreground text-center mt-8">
            Select a chatbot to preview
          </p>
        ) : (
          <div className="space-y-3">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex items-end gap-2 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
              >
                <div
                  className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${msg.role === "user" ? "bg-primary" : "bg-muted"}`}
                >
                  {msg.role === "user" ? (
                    <User className="w-3 h-3 text-primary-foreground" />
                  ) : (
                    <Bot className="w-3 h-3 text-muted-foreground" />
                  )}
                </div>
                <div
                  className={`max-w-[75%] px-3 py-2 rounded-2xl text-xs leading-relaxed ${
                    msg.role === "user"
                      ? "rounded-br-sm text-white"
                      : "rounded-bl-sm bg-muted text-foreground"
                  }`}
                  style={
                    msg.role === "user"
                      ? { background: "oklch(0.55 0.19 250)" }
                      : {}
                  }
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {sendMessage.isPending && (
              <div className="flex items-end gap-2">
                <div className="w-5 h-5 rounded-full bg-muted flex items-center justify-center">
                  <Bot className="w-3 h-3 text-muted-foreground" />
                </div>
                <div className="bg-muted px-3 py-2 rounded-2xl rounded-bl-sm">
                  <div className="flex gap-1">
                    {["d1", "d2", "d3"].map((id, i) => (
                      <div
                        key={id}
                        className="w-1.5 h-1.5 rounded-full bg-muted-foreground animate-bounce"
                        style={{ animationDelay: `${i * 0.15}s` }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>
        )}
      </ScrollArea>

      <div className="px-3 py-3 border-t border-border flex gap-2">
        <Input
          data-ocid="chat_preview.input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          placeholder={chatbot ? "Type a message..." : "Select a chatbot"}
          disabled={!chatbot || sendMessage.isPending}
          className="bg-input border-border text-foreground text-xs h-8 flex-1 placeholder:text-muted-foreground"
        />
        <Button
          data-ocid="chat_preview.primary_button"
          size="icon"
          className="h-8 w-8 bg-primary text-primary-foreground hover:opacity-90 flex-shrink-0"
          onClick={handleSend}
          disabled={!chatbot || !input.trim() || sendMessage.isPending}
        >
          <Send className="w-3.5 h-3.5" />
        </Button>
      </div>
    </div>
  );
}
