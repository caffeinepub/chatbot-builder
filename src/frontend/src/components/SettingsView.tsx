import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Crown, Loader2, Sparkles, User, Zap } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import type { UserProfile } from "../backend";
import { useAppContext } from "../context/AppContext";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useSaveUserProfile } from "../hooks/useQueries";
import type { View } from "./AppSidebar";

interface Props {
  userProfile: UserProfile | null | undefined;
  onViewChange?: (view: View) => void;
}

export default function SettingsView({ userProfile, onViewChange }: Props) {
  const { identity } = useInternetIdentity();
  const principal = identity?.getPrincipal().toString() ?? "—";
  const [displayName, setDisplayName] = useState(userProfile?.name ?? "");
  const { email, setEmail, currentPlan, isOwner } = useAppContext();
  const [emailInput, setEmailInput] = useState(email);
  const saveProfile = useSaveUserProfile();

  const handleSave = async () => {
    if (!displayName.trim()) {
      toast.error("Display name cannot be empty");
      return;
    }
    try {
      await saveProfile.mutateAsync(displayName.trim());
      setEmail(emailInput.trim());
      toast.success("Profile saved");
    } catch {
      toast.error("Failed to save profile");
    }
  };

  const planLabel =
    currentPlan === "free"
      ? "Free Plan"
      : currentPlan === "pro"
        ? "Pro Plan"
        : "Enterprise Plan";

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-foreground mb-1">
          Settings
        </h1>
        <p className="text-muted-foreground text-sm">
          Manage your profile and account preferences.
        </p>
      </div>

      {/* Profile */}
      <Card data-ocid="settings.panel">
        <CardHeader className="pb-4">
          <CardTitle className="text-base flex items-center gap-2">
            <User className="w-4 h-4 text-primary" />
            Profile
          </CardTitle>
          <CardDescription>
            Update your public display name and email.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="display-name">Display Name</Label>
            <Input
              id="display-name"
              data-ocid="settings.input"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder="Your name"
              className="max-w-sm"
              onKeyDown={(e) => e.key === "Enter" && handleSave()}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="email-input">Email Address</Label>
            <Input
              id="email-input"
              data-ocid="settings.textarea"
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value)}
              placeholder="your@email.com"
              type="email"
              className="max-w-sm"
            />
            <p className="text-xs text-muted-foreground">
              Used to identify your account and unlock plan features.
            </p>
          </div>
          <Button
            data-ocid="settings.save_button"
            onClick={handleSave}
            disabled={saveProfile.isPending}
            size="sm"
          >
            {saveProfile.isPending ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : null}
            {saveProfile.isPending ? "Saving…" : "Save Changes"}
          </Button>
        </CardContent>
      </Card>

      {/* Account Info */}
      <Card>
        <CardHeader className="pb-4">
          <CardTitle className="text-base flex items-center gap-2">
            <Zap className="w-4 h-4 text-primary" />
            Account Info
          </CardTitle>
          <CardDescription>Your identity and plan details.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground uppercase tracking-wider">
              Internet Identity Principal
            </p>
            <code className="text-xs font-mono text-foreground/80 break-all block p-3 bg-muted/30 border border-border rounded-lg">
              {principal}
            </code>
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">
                Current Plan
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">
                {currentPlan === "free"
                  ? "Includes up to 3 chatbots and 100 conversations/month."
                  : currentPlan === "pro"
                    ? "Unlimited chatbots, AI document import, and advanced analytics."
                    : "Full AI automation, unlimited usage, and dedicated support."}
              </p>
            </div>
            {isOwner ? (
              <Badge className="bg-gradient-to-r from-amber-500 to-orange-500 text-white border-none font-medium flex items-center gap-1">
                <Crown className="w-3 h-3" />
                Owner — All Features Unlocked
              </Badge>
            ) : (
              <Badge variant="secondary" className="font-medium">
                {planLabel}
              </Badge>
            )}
          </div>

          {!isOwner && currentPlan === "free" && (
            <div className="p-4 rounded-lg border border-primary/20 bg-primary/5 flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-foreground">
                  Unlock more with Pro
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Unlimited chatbots, AI document import, advanced analytics,
                  custom domains, and priority support.
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  className="mt-3"
                  data-ocid="settings.primary_button"
                  onClick={() =>
                    onViewChange
                      ? onViewChange("plans")
                      : toast.info("Upgrade flow coming soon!")
                  }
                >
                  View Plans & Pricing
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
