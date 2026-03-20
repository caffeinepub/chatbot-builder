import { r as reactExports, j as jsxRuntimeExports, P as Primitive, e as cn, O as useInternetIdentity, J as useAppContext, Q as useSaveUserProfile, L as Label, I as Input, B as Button, Z as Zap, a as ue } from "./index-qLSvFPlY.js";
import { B as Badge } from "./badge-CDmuiVQC.js";
import { C as Card, a as CardHeader, b as CardTitle, c as CardDescription, d as CardContent } from "./card-CVTcuUzI.js";
import { U as User } from "./user-BJV9HvSk.js";
import { L as LoaderCircle } from "./loader-circle-CTVbr2CK.js";
import { C as Crown } from "./crown-BnD6BXZp.js";
import { S as Sparkles } from "./sparkles-Bv0vO0R5.js";
var NAME = "Separator";
var DEFAULT_ORIENTATION = "horizontal";
var ORIENTATIONS = ["horizontal", "vertical"];
var Separator$1 = reactExports.forwardRef((props, forwardedRef) => {
  const { decorative, orientation: orientationProp = DEFAULT_ORIENTATION, ...domProps } = props;
  const orientation = isValidOrientation(orientationProp) ? orientationProp : DEFAULT_ORIENTATION;
  const ariaOrientation = orientation === "vertical" ? orientation : void 0;
  const semanticProps = decorative ? { role: "none" } : { "aria-orientation": ariaOrientation, role: "separator" };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Primitive.div,
    {
      "data-orientation": orientation,
      ...semanticProps,
      ...domProps,
      ref: forwardedRef
    }
  );
});
Separator$1.displayName = NAME;
function isValidOrientation(orientation) {
  return ORIENTATIONS.includes(orientation);
}
var Root = Separator$1;
function Separator({
  className,
  orientation = "horizontal",
  decorative = true,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Root,
    {
      "data-slot": "separator",
      decorative,
      orientation,
      className: cn(
        "bg-border shrink-0 data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-px",
        className
      ),
      ...props
    }
  );
}
function SettingsView({ userProfile, onViewChange }) {
  const { identity } = useInternetIdentity();
  const principal = (identity == null ? void 0 : identity.getPrincipal().toString()) ?? "—";
  const [displayName, setDisplayName] = reactExports.useState((userProfile == null ? void 0 : userProfile.name) ?? "");
  const { email, setEmail, currentPlan, isOwner } = useAppContext();
  const [emailInput, setEmailInput] = reactExports.useState(email);
  const saveProfile = useSaveUserProfile();
  const handleSave = async () => {
    if (!displayName.trim()) {
      ue.error("Display name cannot be empty");
      return;
    }
    try {
      await saveProfile.mutateAsync(displayName.trim());
      setEmail(emailInput.trim());
      ue.success("Profile saved");
    } catch {
      ue.error("Failed to save profile");
    }
  };
  const planLabel = currentPlan === "free" ? "Free Plan" : currentPlan === "pro" ? "Pro Plan" : "Enterprise Plan";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl mx-auto space-y-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-semibold text-foreground mb-1", children: "Settings" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Manage your profile and account preferences." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { "data-ocid": "settings.panel", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "pb-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-base flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "w-4 h-4 text-primary" }),
          "Profile"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardDescription, { children: "Update your public display name and email." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "display-name", children: "Display Name" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "display-name",
              "data-ocid": "settings.input",
              value: displayName,
              onChange: (e) => setDisplayName(e.target.value),
              placeholder: "Your name",
              className: "max-w-sm",
              onKeyDown: (e) => e.key === "Enter" && handleSave()
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "email-input", children: "Email Address" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "email-input",
              "data-ocid": "settings.textarea",
              value: emailInput,
              onChange: (e) => setEmailInput(e.target.value),
              placeholder: "your@email.com",
              type: "email",
              className: "max-w-sm"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Used to identify your account and unlock plan features." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            "data-ocid": "settings.save_button",
            onClick: handleSave,
            disabled: saveProfile.isPending,
            size: "sm",
            children: [
              saveProfile.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "mr-2 h-4 w-4 animate-spin" }) : null,
              saveProfile.isPending ? "Saving…" : "Save Changes"
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "pb-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-base flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-4 h-4 text-primary" }),
          "Account Info"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardDescription, { children: "Your identity and plan details." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wider", children: "Internet Identity Principal" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("code", { className: "text-xs font-mono text-foreground/80 break-all block p-3 bg-muted/30 border border-border rounded-lg", children: principal })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: "Current Plan" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: currentPlan === "free" ? "Includes up to 3 chatbots and 100 conversations/month." : currentPlan === "pro" ? "Unlimited chatbots, AI document import, and advanced analytics." : "Full AI automation, unlimited usage, and dedicated support." })
          ] }),
          isOwner ? /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "bg-gradient-to-r from-amber-500 to-orange-500 text-white border-none font-medium flex items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Crown, { className: "w-3 h-3" }),
            "Owner — All Features Unlocked"
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "font-medium", children: planLabel })
        ] }),
        !isOwner && currentPlan === "free" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 rounded-lg border border-primary/20 bg-primary/5 flex items-start gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "w-5 h-5 text-primary shrink-0 mt-0.5" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: "Unlock more with Pro" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Unlimited chatbots, AI document import, advanced analytics, custom domains, and priority support." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "outline",
                size: "sm",
                className: "mt-3",
                "data-ocid": "settings.primary_button",
                onClick: () => onViewChange ? onViewChange("plans") : ue.info("Upgrade flow coming soon!"),
                children: "View Plans & Pricing"
              }
            )
          ] })
        ] })
      ] })
    ] })
  ] });
}
export {
  SettingsView as default
};
