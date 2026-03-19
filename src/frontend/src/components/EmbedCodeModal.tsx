import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Check, Copy } from "lucide-react";
import { useState } from "react";
import type { Chatbot } from "../backend";

interface Props {
  open: boolean;
  onClose: () => void;
  chatbot: Chatbot | null;
}

export default function EmbedCodeModal({ open, onClose, chatbot }: Props) {
  const [copied, setCopied] = useState(false);

  const snippet = chatbot
    ? `<script src="https://cdn.chatbotbuilder.ai/widget.js"
  data-chatbot-id="${chatbot.id.toString()}"
  data-chatbot-name="${chatbot.name}"
  async>
</script>`
    : "";

  const handleCopy = () => {
    navigator.clipboard.writeText(snippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent
        data-ocid="embed_code.dialog"
        className="bg-card border-border text-foreground max-w-lg"
      >
        <DialogHeader>
          <DialogTitle className="text-foreground">Embed Code</DialogTitle>
        </DialogHeader>
        <p className="text-sm text-muted-foreground mt-1">
          Copy and paste this snippet into your website's{" "}
          <code className="text-primary">&lt;head&gt;</code> or before the
          closing <code className="text-primary">&lt;/body&gt;</code> tag.
        </p>
        <div className="relative mt-4">
          <pre className="bg-muted rounded-lg p-4 text-xs text-foreground overflow-x-auto font-mono leading-relaxed border border-border">
            {snippet}
          </pre>
          <Button
            data-ocid="embed_code.primary_button"
            size="sm"
            onClick={handleCopy}
            className="absolute top-3 right-3 h-7 px-3 bg-primary text-primary-foreground hover:opacity-90"
          >
            {copied ? (
              <Check className="w-3.5 h-3.5" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
          </Button>
        </div>
        <Button
          data-ocid="embed_code.close_button"
          variant="outline"
          className="mt-2 border-border text-foreground"
          onClick={onClose}
        >
          Close
        </Button>
      </DialogContent>
    </Dialog>
  );
}
