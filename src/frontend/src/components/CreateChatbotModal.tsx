import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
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
import { useState } from "react";
import { toast } from "sonner";
import { useCreateChatbot } from "../hooks/useQueries";

interface Props {
  open: boolean;
  onClose: () => void;
}

const PERSONALITIES = ["Friendly", "Professional", "Concise", "Witty"];

export default function CreateChatbotModal({ open, onClose }: Props) {
  const [name, setName] = useState("");
  const [personality, setPersonality] = useState("Friendly");
  const [greeting, setGreeting] = useState(
    "Hi there! How can I help you today?",
  );
  const [fallback, setFallback] = useState(
    "I'm not sure about that. Let me connect you with a human.",
  );
  const create = useCreateChatbot();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    create.mutate(
      {
        name: name.trim(),
        personality,
        initialGreeting: greeting,
        fallbackMessage: fallback,
      },
      {
        onSuccess: () => {
          toast.success("Chatbot created!");
          setName("");
          setPersonality("Friendly");
          setGreeting("Hi there! How can I help you today?");
          setFallback(
            "I'm not sure about that. Let me connect you with a human.",
          );
          onClose();
        },
        onError: () => toast.error("Failed to create chatbot"),
      },
    );
  };

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent
        data-ocid="create_chatbot.dialog"
        className="bg-card border-border text-foreground max-w-md"
      >
        <DialogHeader>
          <DialogTitle className="text-foreground">
            Create New Chatbot
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-2">
          <div>
            <Label className="label-style">Chatbot Name</Label>
            <Input
              data-ocid="create_chatbot.input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Support Assistant"
              className="bg-input border-border text-foreground mt-1.5"
            />
          </div>
          <div>
            <Label className="label-style">Personality</Label>
            <Select value={personality} onValueChange={setPersonality}>
              <SelectTrigger
                data-ocid="create_chatbot.select"
                className="bg-input border-border text-foreground mt-1.5"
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
            <Label className="label-style">Initial Greeting</Label>
            <Textarea
              data-ocid="create_chatbot.textarea"
              value={greeting}
              onChange={(e) => setGreeting(e.target.value)}
              rows={2}
              className="bg-input border-border text-foreground mt-1.5 resize-none"
            />
          </div>
          <div>
            <Label className="label-style">Fallback Message</Label>
            <Textarea
              value={fallback}
              onChange={(e) => setFallback(e.target.value)}
              rows={2}
              className="bg-input border-border text-foreground mt-1.5 resize-none"
            />
          </div>
          <div className="flex gap-3 pt-2">
            <Button
              data-ocid="create_chatbot.cancel_button"
              type="button"
              variant="outline"
              className="flex-1 border-border text-foreground"
              onClick={onClose}
            >
              Cancel
            </Button>
            <Button
              data-ocid="create_chatbot.submit_button"
              type="submit"
              className="flex-1 bg-primary text-primary-foreground hover:opacity-90"
              disabled={!name.trim() || create.isPending}
            >
              {create.isPending ? "Creating..." : "Create Chatbot"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
