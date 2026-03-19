import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import type { Chatbot } from "../backend";
import { useUpdateChatbot } from "../hooks/useQueries";

const PERSONALITIES = ["Friendly", "Professional", "Concise", "Witty"];

interface Props {
  chatbot: Chatbot | null;
}

export default function ChatbotConfig({ chatbot }: Props) {
  const [name, setName] = useState("");
  const [personality, setPersonality] = useState("Friendly");
  const [greeting, setGreeting] = useState("");
  const [fallback, setFallback] = useState("");
  const update = useUpdateChatbot();

  useEffect(() => {
    if (chatbot) {
      setName(chatbot.name);
      setPersonality(chatbot.personality);
      setGreeting(chatbot.initialGreeting);
      setFallback(chatbot.fallbackMessage);
    }
  }, [chatbot]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatbot) return;
    update.mutate(
      {
        id: chatbot.id,
        name,
        personality,
        initialGreeting: greeting,
        fallbackMessage: fallback,
      },
      {
        onSuccess: () => toast.success("Configuration saved!"),
        onError: () => toast.error("Failed to save"),
      },
    );
  };

  return (
    <div className="card-glow bg-card rounded-xl overflow-hidden h-full">
      <div className="px-5 py-4 border-b border-border">
        <h3 className="text-sm font-semibold text-foreground">
          Chatbot Configuration
        </h3>
        {chatbot && (
          <p className="text-xs text-muted-foreground mt-0.5 truncate">
            {chatbot.name}
          </p>
        )}
      </div>
      <div className="p-5">
        {!chatbot ? (
          <p className="text-sm text-muted-foreground text-center py-8">
            Select a chatbot to configure
          </p>
        ) : (
          <form onSubmit={handleSave} className="space-y-4">
            <div>
              <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">
                Name
              </Label>
              <Input
                data-ocid="config.input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="bg-input border-border text-foreground text-sm h-9"
              />
            </div>
            <div>
              <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">
                Personality
              </Label>
              <Select value={personality} onValueChange={setPersonality}>
                <SelectTrigger
                  data-ocid="config.select"
                  className="bg-input border-border text-foreground h-9 text-sm"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-popover border-border">
                  {PERSONALITIES.map((p) => (
                    <SelectItem key={p} value={p} className="text-foreground">
                      {p}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">
                Initial Greeting
              </Label>
              <Textarea
                data-ocid="config.textarea"
                value={greeting}
                onChange={(e) => setGreeting(e.target.value)}
                rows={2}
                className="bg-input border-border text-foreground text-sm resize-none"
              />
            </div>
            <div>
              <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">
                Fallback Message
              </Label>
              <Textarea
                value={fallback}
                onChange={(e) => setFallback(e.target.value)}
                rows={2}
                className="bg-input border-border text-foreground text-sm resize-none"
              />
            </div>
            <Button
              data-ocid="config.save_button"
              type="submit"
              className="w-full bg-primary text-primary-foreground hover:opacity-90 h-9 text-sm"
              disabled={update.isPending}
            >
              {update.isPending ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 mr-2 animate-spin" />{" "}
                  Saving...
                </>
              ) : (
                "Save Configuration"
              )}
            </Button>
          </form>
        )}
      </div>
    </div>
  );
}
