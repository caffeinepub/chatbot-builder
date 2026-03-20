import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, w as Plug, G as Globe, B as Button, a as ue } from "./index-qLSvFPlY.js";
import { B as Badge } from "./badge-CDmuiVQC.js";
import { C as Card, a as CardHeader, b as CardTitle, c as CardDescription, d as CardContent } from "./card-CVTcuUzI.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem, h as CodeXml, g as Copy } from "./select-D1vXLEAz.js";
import { T as Tabs, a as TabsList, b as TabsTrigger, c as TabsContent } from "./tabs-CXX-2fcZ.js";
import { C as Check } from "./Combination-Det0ikGm.js";
import "./index-BQ6F5mUE.js";
import "./index-DJxnDNqw.js";
import "./index-CQLjsDZJ.js";
import "./index-DCw0uWh0.js";
import "./index-0lR8i3Wt.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M12 19h8", key: "baeox8" }],
  ["path", { d: "m4 17 6-6-6-6", key: "1yngyt" }]
];
const Terminal = createLucideIcon("terminal", __iconNode);
function CodeBlock({
  code,
  language = "html"
}) {
  const [copied, setCopied] = reactExports.useState(false);
  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    ue.success("Copied to clipboard");
    setTimeout(() => setCopied(false), 2e3);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative group", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-4 py-2 bg-muted/50 border border-border rounded-t-lg", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-mono uppercase tracking-wider", children: language }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          variant: "ghost",
          size: "sm",
          "data-ocid": "integrations.copy.button",
          onClick: handleCopy,
          className: "h-7 gap-1.5 text-xs text-muted-foreground hover:text-foreground",
          children: [
            copied ? /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-3.5 h-3.5 text-green-400" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "w-3.5 h-3.5" }),
            copied ? "Copied" : "Copy"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("pre", { className: "bg-muted/30 border border-t-0 border-border rounded-b-lg p-4 overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx("code", { className: "text-sm font-mono text-foreground/90 whitespace-pre", children: code }) })
  ] });
}
function IntegrationsView({ chatbots }) {
  const [selectedId, setSelectedId] = reactExports.useState(
    chatbots[0] ? String(chatbots[0].id) : ""
  );
  const selectedBot = chatbots.find((c) => String(c.id) === selectedId);
  const botId = selectedBot ? String(selectedBot.id) : "YOUR_CHATBOT_ID";
  const scriptEmbed = `<script
  src="https://cdn.chatbotbuilder.app/widget.js"
  data-chatbot-id="${botId}"
  data-position="bottom-right"
  data-theme="light"
  async
><\/script>`;
  const iframeEmbed = `<iframe
  src="https://embed.chatbotbuilder.app/chat/${botId}"
  width="400"
  height="600"
  frameborder="0"
  allow="microphone"
  style="border-radius: 12px; box-shadow: 0 4px 24px rgba(0,0,0,0.12);"
></iframe>`;
  const htmlGuide = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>My Site</title>
</head>
<body>
  <!-- Your content -->

  <!-- Add before </body> -->
  <script
    src="https://cdn.chatbotbuilder.app/widget.js"
    data-chatbot-id="${botId}"
    async
  ><\/script>
</body>
</html>`;
  const reactGuide = `import { useEffect } from "react";

export function ChatbotWidget() {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://cdn.chatbotbuilder.app/widget.js";
    script.setAttribute("data-chatbot-id", "${botId}");
    script.async = true;
    document.body.appendChild(script);
    return () => document.body.removeChild(script);
  }, []);

  return null;
}`;
  const wordpressGuide = `// Add to your theme's functions.php
function add_chatbot_widget() {
  echo '<script
    src="https://cdn.chatbotbuilder.app/widget.js"
    data-chatbot-id="${botId}"
    async
  ><\/script>';
}
add_action('wp_footer', 'add_chatbot_widget');`;
  const webflowGuide = `<!-- In Webflow: Site Settings → Custom Code → Footer Code -->
<script
  src="https://cdn.chatbotbuilder.app/widget.js"
  data-chatbot-id="${botId}"
  data-position="bottom-right"
  async
><\/script>`;
  const curlExample = `curl -X POST https://api.chatbotbuilder.app/v1/chat/${botId} \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -d '{
    "message": "Hello, how can you help me?",
    "sessionId": "user-session-abc123"
  }'`;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto space-y-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-semibold text-foreground mb-1", children: "Integrations" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Embed your chatbot into any website or application." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { "data-ocid": "integrations.panel", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "pb-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-base flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Plug, { className: "w-4 h-4 text-primary" }),
          "Select a Chatbot"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardDescription, { children: "Choose which chatbot to generate code for." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: chatbots.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        "p",
        {
          className: "text-sm text-muted-foreground",
          "data-ocid": "integrations.empty_state",
          children: "No chatbots yet. Create one on the Dashboard first."
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: selectedId, onValueChange: setSelectedId, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          SelectTrigger,
          {
            className: "w-full max-w-xs",
            "data-ocid": "integrations.select",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Pick a chatbot" })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: chatbots.map((bot) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: String(bot.id), children: bot.name }, String(bot.id))) })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "pb-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-base flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CodeXml, { className: "w-4 h-4 text-primary" }),
          "Embed Code"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardDescription, { children: "Drop one of these snippets into your site to add the chat widget." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Tabs, { defaultValue: "script", "data-ocid": "integrations.tab", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsList, { className: "mb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TabsTrigger, { value: "script", "data-ocid": "integrations.tab", children: "Script Tag" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TabsTrigger, { value: "iframe", "data-ocid": "integrations.tab", children: "iFrame" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsContent, { value: "script", className: "space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mb-3", children: [
            "Paste this before the",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("code", { className: "font-mono", children: "</body>" }),
            " tag. The widget loads asynchronously and won't slow your page."
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(CodeBlock, { code: scriptEmbed, language: "html" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsContent, { value: "iframe", className: "space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-3", children: "Embed the chat interface directly in a page section using an iframe." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(CodeBlock, { code: iframeEmbed, language: "html" })
        ] })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "pb-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-base flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Globe, { className: "w-4 h-4 text-primary" }),
          "Platform Guides"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardDescription, { children: "Step-by-step instructions for popular platforms." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Tabs, { defaultValue: "html", "data-ocid": "integrations.tab", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsList, { className: "mb-4 flex-wrap h-auto gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TabsTrigger, { value: "html", children: "HTML" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TabsTrigger, { value: "react", children: "React" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TabsTrigger, { value: "wordpress", children: "WordPress" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TabsTrigger, { value: "webflow", children: "Webflow" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsContent, { value: "html", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-3", children: "Add the script tag just before the closing body tag in your HTML file." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(CodeBlock, { code: htmlGuide, language: "html" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsContent, { value: "react", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mb-3", children: [
            "Create a ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("code", { className: "font-mono", children: "ChatbotWidget" }),
            " ",
            "component and render it once at your app root."
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(CodeBlock, { code: reactGuide, language: "tsx" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsContent, { value: "wordpress", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mb-3", children: [
            "Add this snippet to your theme's",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("code", { className: "font-mono", children: "functions.php" }),
            " file."
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(CodeBlock, { code: wordpressGuide, language: "php" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsContent, { value: "webflow", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-3", children: "Go to Site Settings → Custom Code → Footer Code and paste the snippet below." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(CodeBlock, { code: webflowGuide, language: "html" })
        ] })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "pb-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-base flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Terminal, { className: "w-4 h-4 text-primary" }),
          "REST API"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardDescription, { children: "Integrate programmatically using our HTTP API." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 p-3 bg-muted/30 border border-border rounded-lg", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "text-xs font-mono shrink-0", children: "POST" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("code", { className: "text-xs font-mono text-foreground/80 break-all", children: [
            "https://api.chatbotbuilder.app/v1/chat/",
            botId
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Send a message and receive a response from your chatbot." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(CodeBlock, { code: curlExample, language: "bash" })
      ] })
    ] })
  ] });
}
export {
  IntegrationsView as default
};
