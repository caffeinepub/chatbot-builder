import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Bot } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { useAppContext } from "../context/AppContext";
import { useSaveUserProfile } from "../hooks/useQueries";

export default function ProfileSetup() {
  const [name, setName] = useState("");
  const save = useSaveUserProfile();
  const { platformName, platformLogo } = useAppContext();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    save.mutate(name.trim());
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-sm px-6"
      >
        <div className="flex items-center gap-3 mb-8 justify-center">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center overflow-hidden">
            {platformLogo ? (
              <img
                src={platformLogo}
                alt={platformName}
                className="w-full h-full object-cover"
              />
            ) : (
              <Bot className="w-5 h-5 text-primary-foreground" />
            )}
          </div>
          <span className="text-xl font-semibold text-foreground">
            {platformName}
          </span>
        </div>
        <div className="card-glow bg-card rounded-xl p-8">
          <h2 className="text-xl font-bold text-foreground mb-1">
            Set up your profile
          </h2>
          <p className="text-sm text-muted-foreground mb-6">
            Enter your name to get started.
          </p>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label
                htmlFor="name"
                className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block"
              >
                Your Name
              </Label>
              <Input
                id="name"
                data-ocid="profile.input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Alex Johnson"
                className="bg-input border-border text-foreground placeholder:text-muted-foreground"
                autoFocus
              />
            </div>
            <Button
              data-ocid="profile.submit_button"
              type="submit"
              disabled={!name.trim() || save.isPending}
              className="w-full bg-primary text-primary-foreground hover:opacity-90"
            >
              {save.isPending ? "Saving..." : "Get Started"}
            </Button>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
