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
import { Crown, ImageIcon, RefreshCw, ShieldCheck } from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { useAppContext } from "../context/AppContext";

export default function AdminView() {
  const {
    isOwner,
    email,
    platformName,
    setPlatformName,
    platformLogo,
    setPlatformLogo,
  } = useAppContext();

  const [nameInput, setNameInput] = useState(platformName);
  const [logoUrl, setLogoUrl] = useState(platformLogo);
  const fileRef = useRef<HTMLInputElement>(null);

  if (!isOwner) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <ShieldCheck className="w-12 h-12 text-muted-foreground" />
        <p className="text-muted-foreground">
          Access restricted to platform owner.
        </p>
      </div>
    );
  }

  const handleSaveName = () => {
    if (!nameInput.trim()) {
      toast.error("Platform name cannot be empty");
      return;
    }
    setPlatformName(nameInput.trim());
    toast.success("Platform name updated");
  };

  const handleSaveLogo = () => {
    setPlatformLogo(logoUrl.trim());
    toast.success("Platform logo updated");
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const result = ev.target?.result as string;
      setLogoUrl(result);
      setPlatformLogo(result);
      toast.success("Logo uploaded");
    };
    reader.readAsDataURL(file);
  };

  const handleReset = () => {
    setNameInput("ChatBot Builder");
    setLogoUrl("");
    setPlatformName("ChatBot Builder");
    setPlatformLogo("");
    toast.success("Reset to defaults");
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-foreground mb-1 flex items-center gap-2">
          <ShieldCheck className="w-6 h-6 text-primary" />
          Admin Panel
        </h1>
        <p className="text-muted-foreground text-sm">
          Manage platform branding and owner settings.
        </p>
      </div>

      {/* Owner Info */}
      <Card data-ocid="admin.panel">
        <CardHeader className="pb-4">
          <CardTitle className="text-base flex items-center gap-2">
            <Crown className="w-4 h-4 text-amber-400" />
            Owner Info
          </CardTitle>
          <CardDescription>Platform owner account details.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center justify-between p-3 rounded-lg bg-amber-500/10 border border-amber-500/20">
            <div>
              <p className="text-sm font-medium text-foreground">{email}</p>
              <p className="text-xs text-muted-foreground mt-0.5">
                Registered owner email
              </p>
            </div>
            <Badge className="bg-gradient-to-r from-amber-500 to-orange-500 text-white border-none text-xs">
              Owner — All Features Unlocked
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Platform Name */}
      <Card>
        <CardHeader className="pb-4">
          <CardTitle className="text-base">Platform Name</CardTitle>
          <CardDescription>
            This name appears in the sidebar and on login/signup screens.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="platform-name">Name</Label>
            <Input
              id="platform-name"
              data-ocid="admin.input"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              placeholder="ChatBot Builder"
              className="max-w-sm"
            />
          </div>
          <div className="flex items-center gap-2">
            <p className="text-xs text-muted-foreground">
              Preview:{" "}
              <span className="text-foreground font-semibold">
                {nameInput || "ChatBot Builder"}
              </span>
            </p>
          </div>
          <Button
            data-ocid="admin.save_button"
            size="sm"
            onClick={handleSaveName}
          >
            Save Name
          </Button>
        </CardContent>
      </Card>

      {/* Platform Logo */}
      <Card>
        <CardHeader className="pb-4">
          <CardTitle className="text-base flex items-center gap-2">
            <ImageIcon className="w-4 h-4 text-primary" />
            Platform Logo
          </CardTitle>
          <CardDescription>
            Upload or link a logo image. Shown in the sidebar header.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-xl border-2 border-dashed border-border flex items-center justify-center bg-muted/30 overflow-hidden flex-shrink-0">
              {platformLogo ? (
                <img
                  src={platformLogo}
                  alt="Platform logo"
                  className="w-full h-full object-cover"
                />
              ) : (
                <ImageIcon className="w-6 h-6 text-muted-foreground" />
              )}
            </div>
            <div className="flex-1 space-y-2">
              <div className="space-y-1.5">
                <Label htmlFor="logo-url">Logo URL</Label>
                <Input
                  id="logo-url"
                  value={logoUrl}
                  onChange={(e) => setLogoUrl(e.target.value)}
                  placeholder="https://example.com/logo.png"
                />
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button size="sm" onClick={handleSaveLogo}>
              Save Logo URL
            </Button>
            <Button
              size="sm"
              variant="outline"
              data-ocid="admin.upload_button"
              onClick={() => fileRef.current?.click()}
            >
              Upload File
            </Button>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleFileUpload}
            />
          </div>
        </CardContent>
      </Card>

      {/* Reset */}
      <div className="flex justify-end">
        <Button
          variant="outline"
          size="sm"
          data-ocid="admin.secondary_button"
          onClick={handleReset}
          className="text-destructive border-destructive/30 hover:bg-destructive/10"
        >
          <RefreshCw className="w-3.5 h-3.5 mr-1.5" />
          Reset to Defaults
        </Button>
      </div>
    </div>
  );
}
