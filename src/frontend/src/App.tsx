import { Toaster } from "@/components/ui/sonner";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";
import type { Chatbot } from "./backend";
import AIAutomationView from "./components/AIAutomationView";
import type { View } from "./components/AppSidebar";
import AppSidebar from "./components/AppSidebar";
import Dashboard from "./components/Dashboard";
import IntegrationsView from "./components/IntegrationsView";
import KnowledgeBaseView from "./components/KnowledgeBaseView";
import LoginPage from "./components/LoginPage";
import PlansView from "./components/PlansView";
import ProfileSetup from "./components/ProfileSetup";
import SettingsView from "./components/SettingsView";
import { useInternetIdentity } from "./hooks/useInternetIdentity";
import { useGetCallerUserProfile, useGetChatbots } from "./hooks/useQueries";

const queryClient = new QueryClient();

function AppInner() {
  const { identity } = useInternetIdentity();
  const isAuthenticated = !!identity;

  const {
    data: userProfile,
    isLoading: profileLoading,
    isFetched,
  } = useGetCallerUserProfile();
  const { data: chatbots = [] } = useGetChatbots();

  const [view, setView] = useState<View>("dashboard");
  const [selectedKbChatbot, setSelectedKbChatbot] = useState<Chatbot | null>(
    null,
  );

  if (!isAuthenticated) return <LoginPage />;

  const showProfileSetup =
    isAuthenticated && !profileLoading && isFetched && userProfile === null;
  if (showProfileSetup) return <ProfileSetup />;
  if (profileLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
      </div>
    );
  }

  const userName = userProfile?.name ?? "User";

  const handleOpenKnowledge = (chatbot: Chatbot) => {
    setSelectedKbChatbot(chatbot);
    setView("knowledge");
  };

  const renderView = () => {
    switch (view) {
      case "dashboard":
        return <Dashboard onOpenKnowledge={handleOpenKnowledge} />;
      case "knowledge":
        return (
          <KnowledgeBaseView
            chatbots={chatbots}
            selectedChatbot={selectedKbChatbot}
            onSelectChatbot={setSelectedKbChatbot}
          />
        );
      case "integrations":
        return <IntegrationsView chatbots={chatbots} />;
      case "automation":
        return <AIAutomationView onNavigate={setView} />;
      case "plans":
        return <PlansView onUpgrade={() => setView("automation")} />;
      case "settings":
        return (
          <SettingsView userProfile={userProfile} onViewChange={setView} />
        );
      default:
        return <Dashboard onOpenKnowledge={handleOpenKnowledge} />;
    }
  };

  return (
    <div className="flex h-screen overflow-hidden">
      <AppSidebar
        activeView={view}
        onViewChange={setView}
        userName={userName}
      />

      <main className="flex-1 overflow-y-auto">
        <div
          className="fixed inset-0 pointer-events-none z-0"
          style={{
            background:
              "radial-gradient(ellipse 100% 80% at 50% 0%, oklch(0.58 0.20 250 / 0.06) 0%, transparent 60%)",
          }}
        />

        <div className="relative z-10 px-8 py-8 min-h-full">
          {renderView()}

          <footer className="mt-12 pt-6 border-t border-border">
            <p className="text-center text-xs text-muted-foreground">
              &copy; {new Date().getFullYear()} Built with{" "}
              <span className="text-red-400">♥</span> using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                caffeine.ai
              </a>
              {" · "}
              <span className="hover:text-foreground transition-colors cursor-pointer">
                Privacy
              </span>
              {" · "}
              <span className="hover:text-foreground transition-colors cursor-pointer">
                Terms
              </span>
              {" · "}
              <span className="hover:text-foreground transition-colors cursor-pointer">
                Help
              </span>
            </p>
          </footer>
        </div>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppInner />
      <Toaster theme="dark" position="bottom-right" />
    </QueryClientProvider>
  );
}
