import { cn } from "@/lib/utils";
import { useQueryClient } from "@tanstack/react-query";
import {
  BookOpen,
  Bot,
  LayoutDashboard,
  LogOut,
  MessageSquare,
  Plug,
  Settings,
  ShieldCheck,
  Star,
  Wand2,
} from "lucide-react";
import { useAppContext } from "../context/AppContext";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

export type View =
  | "dashboard"
  | "knowledge"
  | "integrations"
  | "settings"
  | "automation"
  | "plans"
  | "admin";

interface Props {
  activeView: View;
  onViewChange: (v: View) => void;
  userName: string;
}

const navItems: {
  id: View;
  icon: React.ElementType;
  label: string;
  badge?: string;
  ownerOnly?: boolean;
}[] = [
  { id: "dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { id: "dashboard", icon: MessageSquare, label: "My Chatbots" },
  { id: "knowledge", icon: BookOpen, label: "Knowledge Base" },
  { id: "integrations", icon: Plug, label: "Integrations" },
  {
    id: "automation",
    icon: Wand2,
    label: "AI Automation",
    badge: "Enterprise",
  },
  { id: "plans", icon: Star, label: "Plans & Pricing" },
  { id: "settings", icon: Settings, label: "Settings" },
  { id: "admin", icon: ShieldCheck, label: "Admin Panel", ownerOnly: true },
];

export default function AppSidebar({
  activeView,
  onViewChange,
  userName,
}: Props) {
  const { clear } = useInternetIdentity();
  const qc = useQueryClient();
  const { platformName, platformLogo, isOwner } = useAppContext();

  const handleLogout = async () => {
    await clear();
    qc.clear();
  };

  const initials = userName
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <aside className="w-[240px] flex-shrink-0 bg-sidebar border-r border-sidebar-border flex flex-col h-screen sticky top-0">
      <div className="px-5 py-5 border-b border-sidebar-border">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center overflow-hidden">
            {platformLogo ? (
              <img
                src={platformLogo}
                alt={platformName}
                className="w-8 h-8 rounded-lg object-cover"
              />
            ) : (
              <Bot className="w-4 h-4 text-primary-foreground" />
            )}
          </div>
          <span className="font-semibold text-foreground text-sm tracking-tight">
            {platformName}
          </span>
        </div>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        {navItems
          .filter((item) => !item.ownerOnly || isOwner)
          .map(({ id, icon: Icon, label, badge }, idx) => {
            const isActive =
              (id === "dashboard" && activeView === "dashboard" && idx <= 1) ||
              (id !== "dashboard" && activeView === id);
            return (
              <button
                key={label}
                type="button"
                data-ocid={`nav.${label
                  .toLowerCase()
                  .replace(/[^a-z0-9]/g, "_")
                  .replace(/_+/g, "_")}.link`}
                onClick={() => onViewChange(id)}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-sm transition-colors text-left",
                  isActive
                    ? "bg-accent text-primary font-medium"
                    : "text-muted-foreground hover:bg-accent/60 hover:text-foreground",
                )}
              >
                <Icon className="w-4 h-4 flex-shrink-0" />
                <span className="flex-1">{label}</span>
                {badge && (
                  <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-gradient-to-r from-amber-500/20 to-orange-500/20 text-amber-400 border border-amber-500/30">
                    {badge}
                  </span>
                )}
              </button>
            );
          })}
      </nav>

      <div className="px-3 py-4 border-t border-sidebar-border">
        <div className="flex items-center gap-3 px-2 py-2">
          <div className="w-7 h-7 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
            <span className="text-xs font-semibold text-primary">
              {initials || "U"}
            </span>
          </div>
          <span className="text-sm text-foreground font-medium truncate flex-1">
            {userName}
          </span>
          <button
            type="button"
            data-ocid="nav.logout.button"
            onClick={handleLogout}
            className="text-muted-foreground hover:text-destructive transition-colors"
            title="Sign out"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}
