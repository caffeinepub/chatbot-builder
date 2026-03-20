import { Toaster } from "@/components/ui/sonner";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Suspense, lazy, useState } from "react";
import type { Chatbot } from "./backend";
import type { View } from "./components/AppSidebar";
import AppSidebar from "./components/AppSidebar";
import LoginPage from "./components/LoginPage";
import ProfileSetup from "./components/ProfileSetup";
import { AppContextProvider, useAppContext } from "./context/AppContext";
import { useInternetIdentity } from "./hooks/useInternetIdentity";
import { useGetCallerUserProfile, useGetChatbots } from "./hooks/useQueries";

const Dashboard = lazy(() => import("./components/Dashboard"));
const KnowledgeBaseView = lazy(() => import("./components/KnowledgeBaseView"));
const IntegrationsView = lazy(() => import("./components/IntegrationsView"));
const AIAutomationView = lazy(() => import("./components/AIAutomationView"));
const PlansView = lazy(() => import("./components/PlansView"));
const SettingsView = lazy(() => import("./components/SettingsView"));
const AdminView = lazy(() => import("./components/AdminView"));

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      gcTime: 5 * 60_000,
      retry: 1,
    },
  },
});

const FullPageSpinner = () => (
  <div className="min-h-screen bg-background flex items-center justify-center">
    <div className="w-8 h-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
  </div>
);

const ViewLoadingFallback = (
  <div className="min-h-screen flex items-center justify-center">
    <div className="w-8 h-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
  </div>
);

function AppInner() {
  const { identity, isInitializing } = useInternetIdentity();
  const isAuthenticated = !!identity;
  const { currentPlan, setPlan, isOwner } = useAppContext();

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

  // Show spinner while auth client initializes to avoid flashing the login page
  if (isInitializing) return <FullPageSpinner />;

  if (!isAuthenticated) return <LoginPage />;

  const showProfileSetup =
    isAuthenticated && !profileLoading && isFetched && userProfile === null;
  if (showProfileSetup) return <ProfileSetup />;
  if (profileLoading) return <FullPageSpinner />;

  const userName = userProfile?.name ?? "User";

  const handleOpenKnowledge = (chatbot: Chatbot) => {
    setSelectedKbChatbot(chatbot);
    setView("knowledge");
  };

  const handleUpgrade = (plan: string) => {
    setPlan(plan as "free" | "pro" | "enterprise");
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
            currentPlan={currentPlan}
            onNavigateToPlans={() => setView("plans")}
          />
        );
      case "integrations":
        return <IntegrationsView chatbots={chatbots} />;
      case "automation":
        return (
          <AIAutomationView
            onNavigate={setView}
            currentPlan={currentPlan}
            onNavigateToPlans={() => setView("plans")}
          />
        );
      case "plans":
        return (
          <PlansView
            currentPlan={currentPlan}
            onUpgrade={handleUpgrade}
            isOwner={isOwner}
          />
        );
      case "settings":
        return (
          <SettingsView userProfile={userProfile} onViewChange={setView} />
        );
      case "admin":
        return <AdminView />;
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
          <Suspense fallback={ViewLoadingFallback}>{renderView()}</Suspense>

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
    <AppContextProvider>
      <QueryClientProvider client={queryClient}>
        <AppInner />
        <Toaster theme="dark" position="bottom-right" />
      </QueryClientProvider>
    </AppContextProvider>
  );
}
