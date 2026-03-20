import { Button } from "@/components/ui/button";
import { Bot, Globe, MessageSquare, Zap } from "lucide-react";
import { motion } from "motion/react";
import { useAppContext } from "../context/AppContext";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

export default function LoginPage() {
  const { login, loginStatus } = useInternetIdentity();
  const { platformName, platformLogo } = useAppContext();
  const isLoggingIn = loginStatus === "logging-in";

  return (
    <div className="min-h-screen bg-background flex items-center justify-center relative overflow-hidden">
      {/* Background radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 20%, oklch(0.58 0.20 250 / 0.08) 0%, transparent 70%)",
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="relative z-10 w-full max-w-md px-8"
      >
        {/* Logo */}
        <div className="flex items-center gap-3 mb-10 justify-center">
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
          <span className="text-xl font-semibold text-foreground tracking-tight">
            {platformName}
          </span>
        </div>

        <div className="card-glow bg-card rounded-xl p-8">
          <h1 className="text-2xl font-bold text-foreground mb-2">
            Welcome back
          </h1>
          <p className="text-muted-foreground text-sm mb-8">
            Sign in to manage your AI chatbots and deploy them anywhere.
          </p>

          <Button
            data-ocid="login.primary_button"
            className="w-full bg-primary text-primary-foreground hover:opacity-90 font-medium h-11"
            onClick={login}
            disabled={isLoggingIn}
          >
            {isLoggingIn ? "Signing in..." : "Sign in with Internet Identity"}
          </Button>

          <div className="mt-8 grid grid-cols-3 gap-4">
            {[
              { icon: MessageSquare, label: "Smart Responses" },
              { icon: Zap, label: "Quick Setup" },
              { icon: Globe, label: "Embed Anywhere" },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="text-center">
                <div className="w-9 h-9 rounded-lg bg-accent flex items-center justify-center mx-auto mb-2">
                  <Icon className="w-4 h-4 text-primary" />
                </div>
                <p className="text-xs text-muted-foreground">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
