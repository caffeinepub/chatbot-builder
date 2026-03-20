import { c as createLucideIcon, J as useAppContext, r as reactExports, j as jsxRuntimeExports, s as motion, Z as Zap, B as Button, L as Label, I as Input, a as ue } from "./index-qLSvFPlY.js";
import { B as Badge } from "./badge-CDmuiVQC.js";
import { d as Table, e as TableHeader, f as TableRow, g as TableHead, h as TableBody, i as TableCell, j as Dialog, k as DialogContent, l as DialogHeader, m as DialogTitle, n as DialogDescription, o as DialogFooter } from "./dialog-CBNdlJMT.js";
import { C as Crown } from "./crown-BnD6BXZp.js";
import { S as Sparkles } from "./sparkles-Bv0vO0R5.js";
import { C as Check } from "./Combination-Det0ikGm.js";
import { L as LoaderCircle } from "./loader-circle-CTVbr2CK.js";
import "./index-DJxnDNqw.js";
import "./index-DCw0uWh0.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["rect", { width: "20", height: "14", x: "2", y: "5", rx: "2", key: "ynyp8z" }],
  ["line", { x1: "2", x2: "22", y1: "10", y2: "10", key: "1b3vmo" }]
];
const CreditCard = createLucideIcon("credit-card", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [["path", { d: "M5 12h14", key: "1ays0h" }]];
const Minus = createLucideIcon("minus", __iconNode);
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
      "Community support"
    ],
    border: "border-border",
    badge: null,
    highlight: false,
    gradient: false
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
      "Full API access"
    ],
    border: "border-primary",
    badge: "Most Popular",
    highlight: true,
    gradient: false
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
      "99.9% SLA guarantee"
    ],
    border: "border-amber-500/60",
    badge: "Enterprise",
    highlight: false,
    gradient: true
  }
];
const comparisonRows = [
  { feature: "Chatbots", free: "3", pro: "Unlimited", enterprise: "Unlimited" },
  {
    feature: "Conversations",
    free: "100/mo",
    pro: "5,000/mo",
    enterprise: "Unlimited"
  },
  {
    feature: "Knowledge Base",
    free: "Manual Q&A",
    pro: "+ Doc Upload",
    enterprise: "+ Doc Upload"
  },
  { feature: "AI Automation", free: false, pro: false, enterprise: true },
  {
    feature: "Analytics",
    free: "Basic",
    pro: "Advanced",
    enterprise: "Advanced"
  },
  {
    feature: "Support",
    free: "Community",
    pro: "Priority Email",
    enterprise: "Dedicated Manager"
  },
  { feature: "Custom Domains", free: false, pro: false, enterprise: true },
  { feature: "API Access", free: false, pro: true, enterprise: true },
  { feature: "SSO", free: false, pro: false, enterprise: true }
];
function CellValue({
  val,
  ownerMode
}) {
  if (ownerMode) return /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-4 h-4 text-amber-400 mx-auto" });
  if (val === true) return /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-4 h-4 text-primary mx-auto" });
  if (val === false)
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { className: "w-4 h-4 text-muted-foreground/40 mx-auto" });
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-foreground/80", children: val });
}
function PlansView({ currentPlan, onUpgrade }) {
  const { isOwner } = useAppContext();
  const [dialogPlan, setDialogPlan] = reactExports.useState(null);
  const [isProcessing, setIsProcessing] = reactExports.useState(false);
  const [cardNum, setCardNum] = reactExports.useState("");
  const [cardExpiry, setCardExpiry] = reactExports.useState("");
  const [cardCvc, setCardCvc] = reactExports.useState("");
  const currentIdx = PLAN_ORDER.indexOf(currentPlan);
  const handleCTA = (plan) => {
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
    ue.success(`You're now on the ${dialogPlan.name} plan!`, {
      description: dialogPlan.id === "enterprise" ? "AI Automation Engine is now unlocked." : "Document Import and advanced features are now unlocked."
    });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "animate-fade-in", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.4 },
        children: [
          isOwner && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-8 p-4 rounded-xl border border-amber-500/30 bg-amber-500/10 flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Crown, { className: "w-5 h-5 text-amber-400 flex-shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-amber-200 font-medium", children: "You have owner access — all features are unlocked for demo purposes." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-10", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-3xl font-bold text-foreground tracking-tight mb-3", children: "Plans & Pricing" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground max-w-xl mx-auto", children: "Start free. Scale as your needs grow. Upgrade anytime." }),
            !isOwner && currentPlan !== "free" && /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "mt-3 bg-primary/20 text-primary border-primary/30 text-sm px-3 py-1", children: [
              "You are on the",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold ml-1 capitalize", children: currentPlan }),
              " ",
              "plan"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto", children: plans.map((plan, idx) => {
            const Icon = plan.icon;
            const planIdx = PLAN_ORDER.indexOf(plan.id);
            const isCurrent = !isOwner && plan.id === currentPlan;
            const isUpgrade = !isOwner && planIdx > currentIdx;
            const isDowngrade = !isOwner && planIdx < currentIdx;
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, y: 24 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.4, delay: idx * 0.1 },
                "data-ocid": `plans.item.${idx + 1}`,
                className: `relative rounded-2xl border-2 ${plan.border} bg-card flex flex-col overflow-hidden ${isCurrent ? "ring-2 ring-primary/30" : ""} ${plan.highlight ? "shadow-lg shadow-primary/20" : ""} ${plan.gradient ? "shadow-lg shadow-amber-500/10" : ""}`,
                children: [
                  isCurrent && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-primary/80 to-primary/40 rounded-t-2xl" }),
                  plan.badge && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-4 right-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Badge,
                    {
                      className: `text-xs font-semibold ${plan.gradient ? "bg-gradient-to-r from-amber-500 to-orange-500 text-white border-none" : "bg-primary text-primary-foreground"}`,
                      children: plan.badge
                    }
                  ) }),
                  plan.gradient && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "absolute inset-0 opacity-5 pointer-events-none",
                      style: {
                        background: "linear-gradient(135deg, oklch(0.75 0.18 60), oklch(0.65 0.22 30))"
                      }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 flex-1 relative", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-4", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          className: `w-10 h-10 rounded-xl flex items-center justify-center ${plan.highlight ? "bg-primary/20" : plan.gradient ? "bg-amber-500/20" : "bg-muted"}`,
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                            Icon,
                            {
                              className: `w-5 h-5 ${plan.highlight ? "text-primary" : plan.gradient ? "text-amber-400" : "text-muted-foreground"}`
                            }
                          )
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-bold text-foreground", children: plan.name }),
                        isCurrent && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-semibold text-primary uppercase tracking-wider", children: "Current Plan" }),
                        isOwner && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-semibold text-amber-400 uppercase tracking-wider", children: "Accessible" })
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-4xl font-bold text-foreground", children: plan.price }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-sm", children: plan.period })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mb-6", children: plan.description }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2.5", children: plan.features.map((feature) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-2.5", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Check,
                        {
                          className: `w-4 h-4 mt-0.5 flex-shrink-0 ${plan.highlight ? "text-primary" : plan.gradient ? "text-amber-400" : "text-muted-foreground"}`
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-foreground/80", children: feature })
                    ] }, feature)) })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-6 pt-0 relative", children: isOwner ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      "data-ocid": `plans.${plan.id}.primary_button`,
                      variant: "outline",
                      className: "w-full border-amber-500/40 text-amber-400 bg-amber-500/5 cursor-default",
                      disabled: true,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-4 h-4 mr-2" }),
                        "Accessible"
                      ]
                    }
                  ) : isCurrent ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      "data-ocid": `plans.${plan.id}.primary_button`,
                      variant: "outline",
                      className: "w-full border-primary/40 text-primary bg-primary/5 cursor-default",
                      disabled: true,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-4 h-4 mr-2" }),
                        "Current Plan"
                      ]
                    }
                  ) : isUpgrade ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      "data-ocid": `plans.${plan.id}.primary_button`,
                      className: `w-full font-semibold ${plan.highlight ? "bg-primary text-primary-foreground hover:opacity-90" : plan.gradient ? "bg-gradient-to-r from-amber-500 to-orange-500 text-white hover:opacity-90 border-none" : ""}`,
                      onClick: () => handleCTA(plan),
                      children: [
                        "Upgrade to ",
                        plan.name
                      ]
                    }
                  ) : isDowngrade ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      "data-ocid": `plans.${plan.id}.primary_button`,
                      variant: "ghost",
                      className: "w-full text-muted-foreground opacity-50 cursor-default",
                      disabled: true,
                      children: "Downgrade"
                    }
                  ) : null })
                ]
              },
              plan.id
            );
          }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 24 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.4, delay: 0.4 },
              className: "mt-16 max-w-5xl mx-auto",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-bold text-foreground text-center mb-6", children: "Feature Comparison" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-2xl border border-border bg-card overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Table, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(TableHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(TableRow, { className: "border-border hover:bg-transparent", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-foreground font-semibold w-[200px]", children: "Feature" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-center text-muted-foreground font-semibold", children: "Free" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-center text-primary font-semibold", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-1", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "w-3.5 h-3.5" }),
                      "Pro"
                    ] }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-center text-amber-400 font-semibold", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-1", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Crown, { className: "w-3.5 h-3.5" }),
                      "Enterprise"
                    ] }) })
                  ] }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(TableBody, { children: comparisonRows.map((row, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    TableRow,
                    {
                      "data-ocid": "plans.table.row",
                      className: `border-border ${idx % 2 === 0 ? "bg-muted/20" : ""}`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "font-medium text-foreground", children: row.feature }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CellValue, { val: row.free, ownerMode: isOwner }) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CellValue, { val: row.pro, ownerMode: isOwner }) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CellValue, { val: row.enterprise, ownerMode: isOwner }) })
                      ]
                    },
                    row.feature
                  )) })
                ] }) })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-8 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
            "All plans include SSL encryption, GDPR compliance, and 99% uptime.",
            " ",
            "Questions?",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "a",
              {
                href: "mailto:sales@chatbotbuilder.ai",
                className: "text-primary hover:underline",
                children: "Contact us"
              }
            )
          ] }) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Dialog,
      {
        open: !!dialogPlan,
        onOpenChange: (open) => !open && !isProcessing && setDialogPlan(null),
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          DialogContent,
          {
            className: "sm:max-w-md bg-card border-border",
            "data-ocid": "plans.dialog",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogHeader, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogTitle, { className: "text-foreground flex items-center gap-2", children: [
                  (dialogPlan == null ? void 0 : dialogPlan.id) === "enterprise" ? /* @__PURE__ */ jsxRuntimeExports.jsx(Crown, { className: "w-5 h-5 text-amber-400" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "w-5 h-5 text-primary" }),
                  "Upgrade to ",
                  dialogPlan == null ? void 0 : dialogPlan.name
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogDescription, { className: "text-muted-foreground", children: [
                  dialogPlan == null ? void 0 : dialogPlan.price,
                  dialogPlan == null ? void 0 : dialogPlan.period,
                  " — billed monthly, cancel anytime."
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1.5 py-2", children: dialogPlan == null ? void 0 : dialogPlan.features.slice(0, 4).map((f) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-sm", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-3.5 h-3.5 text-primary flex-shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground/80", children: f })
              ] }, f)) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3 pt-2 border-t border-border", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-xs text-muted-foreground mb-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: "w-3.5 h-3.5" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Secure payment — 256-bit SSL encrypted" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground uppercase tracking-wider", children: "Card Number" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      "data-ocid": "plans.input",
                      placeholder: "1234 5678 9012 3456",
                      value: cardNum,
                      onChange: (e) => setCardNum(e.target.value),
                      className: "bg-input border-border text-foreground",
                      maxLength: 19
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground uppercase tracking-wider", children: "Expiry" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        placeholder: "MM / YY",
                        value: cardExpiry,
                        onChange: (e) => setCardExpiry(e.target.value),
                        className: "bg-input border-border text-foreground",
                        maxLength: 7
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground uppercase tracking-wider", children: "CVC" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        placeholder: "123",
                        value: cardCvc,
                        onChange: (e) => setCardCvc(e.target.value),
                        className: "bg-input border-border text-foreground",
                        maxLength: 4
                      }
                    )
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { className: "gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    "data-ocid": "plans.cancel_button",
                    variant: "ghost",
                    onClick: () => setDialogPlan(null),
                    disabled: isProcessing,
                    className: "text-muted-foreground",
                    children: "Cancel"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    "data-ocid": "plans.confirm_button",
                    onClick: handlePay,
                    disabled: isProcessing,
                    className: `font-semibold ${(dialogPlan == null ? void 0 : dialogPlan.gradient) ? "bg-gradient-to-r from-amber-500 to-orange-500 text-white hover:opacity-90" : "bg-primary text-primary-foreground hover:opacity-90"}`,
                    children: isProcessing ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-4 h-4 mr-2 animate-spin" }),
                      "Processing..."
                    ] }) : `Pay ${dialogPlan == null ? void 0 : dialogPlan.price} & Upgrade`
                  }
                )
              ] })
            ]
          }
        )
      }
    )
  ] });
}
export {
  PlansView as default
};
