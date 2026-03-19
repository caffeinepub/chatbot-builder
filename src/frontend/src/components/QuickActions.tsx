import { Button } from "@/components/ui/button";
import { BookOpen, Code2, ExternalLink, Power } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { ChatbotStatus } from "../backend";
import type { Chatbot } from "../backend";
import { useToggleChatbotStatus } from "../hooks/useQueries";
import EmbedCodeModal from "./EmbedCodeModal";

interface Props {
  chatbot: Chatbot | null;
  onOpenKnowledge: () => void;
}

export default function QuickActions({ chatbot, onOpenKnowledge }: Props) {
  const [embedOpen, setEmbedOpen] = useState(false);
  const toggle = useToggleChatbotStatus();

  const handleToggle = () => {
    if (!chatbot) return;
    toggle.mutate(chatbot.id, {
      onSuccess: (updated) =>
        toast.success(
          `Chatbot ${updated.status === ChatbotStatus.active ? "published" : "unpublished"}`,
        ),
      onError: () => toast.error("Failed to toggle status"),
    });
  };

  const isActive = chatbot?.status === ChatbotStatus.active;

  return (
    <>
      <div className="card-glow bg-card rounded-xl overflow-hidden h-full">
        <div className="px-5 py-4 border-b border-border">
          <h3 className="text-sm font-semibold text-foreground">
            Quick Actions
          </h3>
        </div>
        <div className="p-4 space-y-2">
          <button
            type="button"
            data-ocid="quick_actions.toggle"
            disabled={!chatbot || toggle.isPending}
            onClick={handleToggle}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg border border-border bg-accent/30 hover:bg-accent/60 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-left"
          >
            <Power
              className={`w-4 h-4 flex-shrink-0 ${isActive ? "text-destructive" : "text-primary"}`}
            />
            <div>
              <p className="text-sm font-medium text-foreground">
                {isActive ? "Unpublish" : "Publish"}
              </p>
              <p className="text-xs text-muted-foreground">
                {isActive ? "Take chatbot offline" : "Make chatbot live"}
              </p>
            </div>
          </button>

          <button
            type="button"
            data-ocid="quick_actions.open_modal_button"
            disabled={!chatbot}
            onClick={() => setEmbedOpen(true)}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg border border-border bg-accent/30 hover:bg-accent/60 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-left"
          >
            <Code2 className="w-4 h-4 text-primary flex-shrink-0" />
            <div>
              <p className="text-sm font-medium text-foreground">
                Get Embed Code
              </p>
              <p className="text-xs text-muted-foreground">
                Add to any website
              </p>
            </div>
          </button>

          <button
            type="button"
            data-ocid="quick_actions.secondary_button"
            disabled={!chatbot}
            onClick={onOpenKnowledge}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg border border-border bg-accent/30 hover:bg-accent/60 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-left"
          >
            <BookOpen className="w-4 h-4 text-primary flex-shrink-0" />
            <div>
              <p className="text-sm font-medium text-foreground">
                Knowledge Base
              </p>
              <p className="text-xs text-muted-foreground">Manage Q&A pairs</p>
            </div>
          </button>

          <a
            data-ocid="quick_actions.link"
            href="https://docs.chatbotbuilder.ai"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg border border-border bg-accent/30 hover:bg-accent/60 transition-colors text-left"
          >
            <ExternalLink className="w-4 h-4 text-primary flex-shrink-0" />
            <div>
              <p className="text-sm font-medium text-foreground">
                API Documentation
              </p>
              <p className="text-xs text-muted-foreground">
                Integration guides
              </p>
            </div>
          </a>
        </div>
      </div>

      <EmbedCodeModal
        open={embedOpen}
        onClose={() => setEmbedOpen(false)}
        chatbot={chatbot}
      />
    </>
  );
}
