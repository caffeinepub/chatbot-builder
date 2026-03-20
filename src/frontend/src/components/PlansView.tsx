import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Check,
  CreditCard,
  Crown,
  Loader2,
  Minus,
  Sparkles,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useAppContext } from "../context/AppContext";

interface Props {
  currentPlan: string;
  onUpgrade: (plan: string) => void;
  isOwner?: boolean;
}

const PLAN_ORDER = ["free", "pro", "enterprise"];

const plans = [
  {
    id: "free",
    name: "Free",
    price: "$0",
    priceNum: 0,
    period: "/month",
    description: "Get started with AI chatbots at no cost.",
    icon: Zap,
    features: [
      "3 chatbots",
      "100 conversations/month",
      "Manual knowledge base (Q&A pairs)",
      "Embed code for any website",
      "Community support",
    ],
    border: "border-border",
    badge: null as string | null,
    highlight: false,
    gradient: false,
  },
  {
    id: "pro",
    name: "Pro",
    price: "$29",
    priceNum: 29,
    period: "/month",
    description: "For growing teams that need more power.",
    icon: Sparkles,
    features: [
      "Unlimited chatbots",
      "5,000 conversations/month",
      "AI Document Import (PDF/TXT/DOCX → knowledge base)",
      "Advanced analytics & insights",
      "Priority email support",
      "Custom chatbot avatars",
      "Full API access",
    ],
    border: "border-primary",
    badge: "Most Popular" as string | null,
    highlight: true,
    gradient: false,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: "$99",
    priceNum: 99,
    period: "/month",
    description: "For enterprises demanding full AI automation.",
    icon: Crown,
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
    border: "border-amber-500/60",
    badge: "Enterprise" as string | null,
    highlight: false,
    gradient: true,
  },
];

const comparisonRows = [
  { feature: "Chatbots", free: "3", pro: "Unlimited", enterprise: "Unlimited" },
  {
    feature: "Conversations",
    free: "100/mo",
    pro: "5,000/mo",
    enterprise: "Unlimited",
  },
  {
    feature: "Knowledge Base",
    free: "Manual Q&A",
    pro: "+ Doc Upload",
    enterprise: "+ Doc Upload",
  },
  { feature: "AI Automation", free: false, pro: false, enterprise: true },
  {
    feature: "Analytics",
    free: "Basic",
    pro: "Advanced",
    enterprise: "Advanced",
  },
  {
    feature: "Support",
    free: "Community",
    pro: "Priority Email",
    enterprise: "Dedicated Manager",
  },
  { feature: "Custom Domains", free: false, pro: false, enterprise: true },
  { feature: "API Access", free: false, pro: true, enterprise: true },
  { feature: "SSO", free: false, pro: false, enterprise: true },
];

function CellValue({
  val,
  ownerMode,
}: { val: boolean | string; ownerMode?: boolean }) {
  if (ownerMode) return <Check className="w-4 h-4 text-amber-400 mx-auto" />;
  if (val === true) return <Check className="w-4 h-4 text-primary mx-auto" />;
  if (val === false)
    return <Minus className="w-4 h-4 text-muted-foreground/40 mx-auto" />;
  return <span className="text-sm text-foreground/80">{val}</span>;
}

export default function PlansView({ currentPlan, onUpgrade }: Props) {
  const { isOwner } = useAppContext();
  const [dialogPlan, setDialogPlan] = useState<(typeof plans)[0] | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [cardNum, setCardNum] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvc, setCardCvc] = useState("");

  const currentIdx = PLAN_ORDER.indexOf(currentPlan);

  const handleCTA = (plan: (typeof plans)[0]) => {
    if (isOwner) return;
    const planIdx = PLAN_ORDER.indexOf(plan.id);
    if (planIdx <= currentIdx) return;
    setDialogPlan(plan);
  };

  const handlePay = async () => {
    if (!dialogPlan) return;
    setIsProcessing(true);
    await new Promise((r) => setTimeout(r, 1500));
    setIsProcessing(false);
    onUpgrade(dialogPlan.id);
    setDialogPlan(null);
    setCardNum("");
    setCardExpiry("");
    setCardCvc("");
    toast.success(`You're now on the ${dialogPlan.name} plan!`, {
      description:
        dialogPlan.id === "enterprise"
          ? "AI Automation Engine is now unlocked."
          : "Document Import and advanced features are now unlocked.",
    });
  };

  return (
    <div className="animate-fade-in">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        {/* Owner Banner */}
        {isOwner && (
          <div className="mb-8 p-4 rounded-xl border border-amber-500/30 bg-amber-500/10 flex items-center gap-3">
            <Crown className="w-5 h-5 text-amber-400 flex-shrink-0" />
            <p className="text-sm text-amber-200 font-medium">
              You have owner access — all features are unlocked for demo
              purposes.
            </p>
          </div>
        )}

        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-foreground tracking-tight mb-3">
            Plans &amp; Pricing
          </h1>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Start free. Scale as your needs grow. Upgrade anytime.
          </p>
          {!isOwner && currentPlan !== "free" && (
            <Badge className="mt-3 bg-primary/20 text-primary border-primary/30 text-sm px-3 py-1">
              You are on the{" "}
              <span className="font-bold ml-1 capitalize">{currentPlan}</span>{" "}
              plan
            </Badge>
          )}
        </div>

        {/* Plan Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan, idx) => {
            const Icon = plan.icon;
            const planIdx = PLAN_ORDER.indexOf(plan.id);
            const isCurrent = !isOwner && plan.id === currentPlan;
            const isUpgrade = !isOwner && planIdx > currentIdx;
            const isDowngrade = !isOwner && planIdx < currentIdx;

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
                  isCurrent ? "ring-2 ring-primary/30" : ""
                } ${
                  plan.highlight ? "shadow-lg shadow-primary/20" : ""
                } ${plan.gradient ? "shadow-lg shadow-amber-500/10" : ""}`}
              >
                {isCurrent && (
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-primary/80 to-primary/40 rounded-t-2xl" />
                )}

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
                      {isCurrent && (
                        <span className="text-[10px] font-semibold text-primary uppercase tracking-wider">
                          Current Plan
                        </span>
                      )}
                      {isOwner && (
                        <span className="text-[10px] font-semibold text-amber-400 uppercase tracking-wider">
                          Accessible
                        </span>
                      )}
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
                  {isOwner ? (
                    <Button
                      data-ocid={`plans.${plan.id}.primary_button`}
                      variant="outline"
                      className="w-full border-amber-500/40 text-amber-400 bg-amber-500/5 cursor-default"
                      disabled
                    >
                      <Check className="w-4 h-4 mr-2" />
                      Accessible
                    </Button>
                  ) : isCurrent ? (
                    <Button
                      data-ocid={`plans.${plan.id}.primary_button`}
                      variant="outline"
                      className="w-full border-primary/40 text-primary bg-primary/5 cursor-default"
                      disabled
                    >
                      <Check className="w-4 h-4 mr-2" />
                      Current Plan
                    </Button>
                  ) : isUpgrade ? (
                    <Button
                      data-ocid={`plans.${plan.id}.primary_button`}
                      className={`w-full font-semibold ${
                        plan.highlight
                          ? "bg-primary text-primary-foreground hover:opacity-90"
                          : plan.gradient
                            ? "bg-gradient-to-r from-amber-500 to-orange-500 text-white hover:opacity-90 border-none"
                            : ""
                      }`}
                      onClick={() => handleCTA(plan)}
                    >
                      Upgrade to {plan.name}
                    </Button>
                  ) : isDowngrade ? (
                    <Button
                      data-ocid={`plans.${plan.id}.primary_button`}
                      variant="ghost"
                      className="w-full text-muted-foreground opacity-50 cursor-default"
                      disabled
                    >
                      Downgrade
                    </Button>
                  ) : null}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Feature Comparison Table */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.4 }}
          className="mt-16 max-w-5xl mx-auto"
        >
          <h2 className="text-xl font-bold text-foreground text-center mb-6">
            Feature Comparison
          </h2>
          <div className="rounded-2xl border border-border bg-card overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="border-border hover:bg-transparent">
                  <TableHead className="text-foreground font-semibold w-[200px]">
                    Feature
                  </TableHead>
                  <TableHead className="text-center text-muted-foreground font-semibold">
                    Free
                  </TableHead>
                  <TableHead className="text-center text-primary font-semibold">
                    <div className="flex items-center justify-center gap-1">
                      <Sparkles className="w-3.5 h-3.5" />
                      Pro
                    </div>
                  </TableHead>
                  <TableHead className="text-center text-amber-400 font-semibold">
                    <div className="flex items-center justify-center gap-1">
                      <Crown className="w-3.5 h-3.5" />
                      Enterprise
                    </div>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {comparisonRows.map((row, idx) => (
                  <TableRow
                    key={row.feature}
                    data-ocid="plans.table.row"
                    className={`border-border ${
                      idx % 2 === 0 ? "bg-muted/20" : ""
                    }`}
                  >
                    <TableCell className="font-medium text-foreground">
                      {row.feature}
                    </TableCell>
                    <TableCell className="text-center">
                      <CellValue val={row.free} ownerMode={isOwner} />
                    </TableCell>
                    <TableCell className="text-center">
                      <CellValue val={row.pro} ownerMode={isOwner} />
                    </TableCell>
                    <TableCell className="text-center">
                      <CellValue val={row.enterprise} ownerMode={isOwner} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </motion.div>

        <div className="mt-8 text-center">
          <p className="text-sm text-muted-foreground">
            All plans include SSL encryption, GDPR compliance, and 99% uptime.{" "}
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

      {/* Upgrade Dialog */}
      <Dialog
        open={!!dialogPlan}
        onOpenChange={(open) => !open && !isProcessing && setDialogPlan(null)}
      >
        <DialogContent
          className="sm:max-w-md bg-card border-border"
          data-ocid="plans.dialog"
        >
          <DialogHeader>
            <DialogTitle className="text-foreground flex items-center gap-2">
              {dialogPlan?.id === "enterprise" ? (
                <Crown className="w-5 h-5 text-amber-400" />
              ) : (
                <Sparkles className="w-5 h-5 text-primary" />
              )}
              Upgrade to {dialogPlan?.name}
            </DialogTitle>
            <DialogDescription className="text-muted-foreground">
              {dialogPlan?.price}
              {dialogPlan?.period} — billed monthly, cancel anytime.
            </DialogDescription>
          </DialogHeader>

          {/* Feature highlights */}
          <div className="space-y-1.5 py-2">
            {dialogPlan?.features.slice(0, 4).map((f) => (
              <div key={f} className="flex items-center gap-2 text-sm">
                <Check className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                <span className="text-foreground/80">{f}</span>
              </div>
            ))}
          </div>

          {/* Fake payment form */}
          <div className="space-y-3 pt-2 border-t border-border">
            <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
              <CreditCard className="w-3.5 h-3.5" />
              <span>Secure payment — 256-bit SSL encrypted</span>
            </div>
            <div className="space-y-1">
              <Label className="text-xs text-muted-foreground uppercase tracking-wider">
                Card Number
              </Label>
              <Input
                data-ocid="plans.input"
                placeholder="1234 5678 9012 3456"
                value={cardNum}
                onChange={(e) => setCardNum(e.target.value)}
                className="bg-input border-border text-foreground"
                maxLength={19}
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label className="text-xs text-muted-foreground uppercase tracking-wider">
                  Expiry
                </Label>
                <Input
                  placeholder="MM / YY"
                  value={cardExpiry}
                  onChange={(e) => setCardExpiry(e.target.value)}
                  className="bg-input border-border text-foreground"
                  maxLength={7}
                />
              </div>
              <div className="space-y-1">
                <Label className="text-xs text-muted-foreground uppercase tracking-wider">
                  CVC
                </Label>
                <Input
                  placeholder="123"
                  value={cardCvc}
                  onChange={(e) => setCardCvc(e.target.value)}
                  className="bg-input border-border text-foreground"
                  maxLength={4}
                />
              </div>
            </div>
          </div>

          <DialogFooter className="gap-2">
            <Button
              data-ocid="plans.cancel_button"
              variant="ghost"
              onClick={() => setDialogPlan(null)}
              disabled={isProcessing}
              className="text-muted-foreground"
            >
              Cancel
            </Button>
            <Button
              data-ocid="plans.confirm_button"
              onClick={handlePay}
              disabled={isProcessing}
              className={`font-semibold ${
                dialogPlan?.gradient
                  ? "bg-gradient-to-r from-amber-500 to-orange-500 text-white hover:opacity-90"
                  : "bg-primary text-primary-foreground hover:opacity-90"
              }`}
            >
              {isProcessing ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Processing...
                </>
              ) : (
                `Pay ${dialogPlan?.price} & Upgrade`
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
