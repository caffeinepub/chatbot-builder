import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Check, Crown, Sparkles, Zap } from "lucide-react";
import { motion } from "motion/react";
import { toast } from "sonner";

interface Props {
  onUpgrade: (plan: string) => void;
}

const plans = [
  {
    id: "free",
    name: "Free",
    price: "$0",
    period: "/month",
    description: "Get started with AI chatbots at no cost.",
    icon: Zap,
    current: true,
    features: [
      "3 chatbots",
      "100 conversations/month",
      "Manual knowledge base (Q&A pairs)",
      "Embed code for any website",
      "Community support",
    ],
    cta: "Current Plan",
    ctaVariant: "outline" as const,
    border: "border-border",
    badge: null,
  },
  {
    id: "pro",
    name: "Pro",
    price: "$29",
    period: "/month",
    description: "For growing teams that need more power.",
    icon: Sparkles,
    current: false,
    features: [
      "Unlimited chatbots",
      "5,000 conversations/month",
      "AI Document Import (PDF/TXT/DOCX → knowledge base)",
      "Advanced analytics & insights",
      "Priority email support",
      "Custom chatbot avatars",
      "Full API access",
    ],
    cta: "Upgrade to Pro",
    ctaVariant: "default" as const,
    border: "border-primary",
    badge: "Most Popular",
    highlight: true,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: "$99",
    period: "/month",
    description: "For enterprises demanding full AI automation.",
    icon: Crown,
    current: false,
    features: [
      "Everything in Pro",
      "AI Automation Engine (prompt → full workflow)",
      "Unlimited conversations",
      "Team collaboration & roles",
      "Custom domains",
      "Dedicated account manager",
      "SSO & advanced security",
      "99.9% SLA guarantee",
    ],
    cta: "Contact Sales",
    ctaVariant: "outline" as const,
    border: "border-amber-500/60",
    badge: "Enterprise",
    gradient: true,
  },
];

export default function PlansView({ onUpgrade }: Props) {
  const handleCTA = (planId: string) => {
    if (planId === "free") return;
    if (planId === "enterprise") {
      onUpgrade(planId);
      toast.success(
        "Welcome to Enterprise! Check out the AI Automation Engine.",
        {
          description: "Contact us at sales@chatbotbuilder.ai to get started.",
        },
      );
    } else {
      toast.success("Upgrade flow coming soon! Contact us to get started.", {
        description: "We'll reach out within 24 hours.",
      });
    }
  };

  return (
    <div className="animate-fade-in">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-foreground tracking-tight mb-3">
            Plans &amp; Pricing
          </h1>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Start free. Scale as your needs grow. Upgrade anytime.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan, idx) => {
            const Icon = plan.icon;
            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                data-ocid={`plans.item.${idx + 1}`}
                className={`relative rounded-2xl border-2 ${
                  plan.border
                } bg-card flex flex-col overflow-hidden ${
                  plan.highlight ? "shadow-lg shadow-primary/20" : ""
                } ${plan.gradient ? "shadow-lg shadow-amber-500/10" : ""}`}
              >
                {plan.badge && (
                  <div className="absolute top-4 right-4">
                    <Badge
                      className={`text-xs font-semibold ${
                        plan.gradient
                          ? "bg-gradient-to-r from-amber-500 to-orange-500 text-white border-none"
                          : "bg-primary text-primary-foreground"
                      }`}
                    >
                      {plan.badge}
                    </Badge>
                  </div>
                )}

                {plan.gradient && (
                  <div
                    className="absolute inset-0 opacity-5 pointer-events-none"
                    style={{
                      background:
                        "linear-gradient(135deg, oklch(0.75 0.18 60), oklch(0.65 0.22 30))",
                    }}
                  />
                )}

                <div className="p-6 flex-1 relative">
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                        plan.highlight
                          ? "bg-primary/20"
                          : plan.gradient
                            ? "bg-amber-500/20"
                            : "bg-muted"
                      }`}
                    >
                      <Icon
                        className={`w-5 h-5 ${
                          plan.highlight
                            ? "text-primary"
                            : plan.gradient
                              ? "text-amber-400"
                              : "text-muted-foreground"
                        }`}
                      />
                    </div>
                    <div>
                      <h2 className="text-lg font-bold text-foreground">
                        {plan.name}
                      </h2>
                    </div>
                  </div>

                  <div className="mb-4">
                    <span className="text-4xl font-bold text-foreground">
                      {plan.price}
                    </span>
                    <span className="text-muted-foreground text-sm">
                      {plan.period}
                    </span>
                  </div>

                  <p className="text-sm text-muted-foreground mb-6">
                    {plan.description}
                  </p>

                  <ul className="space-y-2.5">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <Check
                          className={`w-4 h-4 mt-0.5 flex-shrink-0 ${
                            plan.highlight
                              ? "text-primary"
                              : plan.gradient
                                ? "text-amber-400"
                                : "text-muted-foreground"
                          }`}
                        />
                        <span className="text-sm text-foreground/80">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-6 pt-0 relative">
                  <Button
                    data-ocid={`plans.${plan.id}.primary_button`}
                    variant={plan.ctaVariant}
                    className={`w-full ${
                      plan.highlight
                        ? "bg-primary text-primary-foreground hover:opacity-90"
                        : plan.gradient
                          ? "border-amber-500/60 text-amber-400 hover:bg-amber-500/10"
                          : ""
                    }`}
                    disabled={plan.current}
                    onClick={() => handleCTA(plan.id)}
                  >
                    {plan.cta}
                  </Button>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <p className="text-sm text-muted-foreground">
            All plans include SSL encryption, GDPR compliance, and 99% uptime.
            Questions?{" "}
            <a
              href="mailto:sales@chatbotbuilder.ai"
              className="text-primary hover:underline"
            >
              Contact us
            </a>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
