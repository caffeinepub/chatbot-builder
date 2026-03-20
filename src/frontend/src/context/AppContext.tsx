import { createContext, useContext, useState } from "react";

const OWNER_EMAIL = "shreesrivastava900@gmail.com";

type Plan = "free" | "pro" | "enterprise";

interface AppContextValue {
  email: string;
  setEmail: (email: string) => void;
  currentPlan: Plan;
  setPlan: (plan: Plan) => void;
  platformName: string;
  setPlatformName: (name: string) => void;
  platformLogo: string;
  setPlatformLogo: (logo: string) => void;
  isOwner: boolean;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppContextProvider({
  children,
}: { children: React.ReactNode }) {
  const [email, setEmailState] = useState<string>(
    () => localStorage.getItem("cb_email") ?? "",
  );
  const [currentPlan, setCurrentPlanState] = useState<Plan>(() => {
    const stored = localStorage.getItem("cb_plan") as Plan | null;
    const e = localStorage.getItem("cb_email") ?? "";
    if (e === OWNER_EMAIL) return "enterprise";
    return stored ?? "free";
  });
  const [platformName, setPlatformNameState] = useState(
    () => localStorage.getItem("cb_platform_name") ?? "ChatBot Builder",
  );
  const [platformLogo, setPlatformLogoState] = useState(
    () => localStorage.getItem("cb_platform_logo") ?? "",
  );

  const isOwner = email === OWNER_EMAIL;

  const setEmail = (e: string) => {
    localStorage.setItem("cb_email", e);
    setEmailState(e);
    if (e === OWNER_EMAIL) {
      localStorage.setItem("cb_plan", "enterprise");
      setCurrentPlanState("enterprise");
    }
  };

  const setPlan = (plan: Plan) => {
    if (isOwner) return;
    localStorage.setItem("cb_plan", plan);
    setCurrentPlanState(plan);
  };

  const setPlatformName = (name: string) => {
    localStorage.setItem("cb_platform_name", name);
    setPlatformNameState(name);
  };

  const setPlatformLogo = (logo: string) => {
    localStorage.setItem("cb_platform_logo", logo);
    setPlatformLogoState(logo);
  };

  return (
    <AppContext.Provider
      value={{
        email,
        setEmail,
        currentPlan: isOwner ? "enterprise" : currentPlan,
        setPlan,
        platformName,
        setPlatformName,
        platformLogo,
        setPlatformLogo,
        isOwner,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const ctx = useContext(AppContext);
  if (!ctx)
    throw new Error("useAppContext must be used within AppContextProvider");
  return ctx;
}
