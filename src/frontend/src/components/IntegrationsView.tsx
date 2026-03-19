import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Check, Code2, Copy, Globe, Plug, Terminal } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import type { Chatbot } from "../backend";

interface Props {
  chatbots: Chatbot[];
}

function CodeBlock({
  code,
  language = "html",
}: { code: string; language?: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    toast.success("Copied to clipboard");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative group">
      <div className="flex items-center justify-between px-4 py-2 bg-muted/50 border border-border rounded-t-lg">
        <span className="text-xs text-muted-foreground font-mono uppercase tracking-wider">
          {language}
        </span>
        <Button
          variant="ghost"
          size="sm"
          data-ocid="integrations.copy.button"
          onClick={handleCopy}
          className="h-7 gap-1.5 text-xs text-muted-foreground hover:text-foreground"
        >
          {copied ? (
            <Check className="w-3.5 h-3.5 text-green-400" />
          ) : (
            <Copy className="w-3.5 h-3.5" />
          )}
          {copied ? "Copied" : "Copy"}
        </Button>
      </div>
      <pre className="bg-muted/30 border border-t-0 border-border rounded-b-lg p-4 overflow-x-auto">
        <code className="text-sm font-mono text-foreground/90 whitespace-pre">
          {code}
        </code>
      </pre>
    </div>
  );
}

export default function IntegrationsView({ chatbots }: Props) {
  const [selectedId, setSelectedId] = useState<string>(
    chatbots[0] ? String(chatbots[0].id) : "",
  );

  const selectedBot = chatbots.find((c) => String(c.id) === selectedId);
  const botId = selectedBot ? String(selectedBot.id) : "YOUR_CHATBOT_ID";

  const scriptEmbed = `<script
  src="https://cdn.chatbotbuilder.app/widget.js"
  data-chatbot-id="${botId}"
  data-position="bottom-right"
  data-theme="light"
  async
></script>`;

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
  ></script>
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
  ></script>';
}
add_action('wp_footer', 'add_chatbot_widget');`;

  const webflowGuide = `<!-- In Webflow: Site Settings → Custom Code → Footer Code -->
<script
  src="https://cdn.chatbotbuilder.app/widget.js"
  data-chatbot-id="${botId}"
  data-position="bottom-right"
  async
></script>`;

  const curlExample = `curl -X POST https://api.chatbotbuilder.app/v1/chat/${botId} \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -d '{
    "message": "Hello, how can you help me?",
    "sessionId": "user-session-abc123"
  }'`;

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-foreground mb-1">
          Integrations
        </h1>
        <p className="text-muted-foreground text-sm">
          Embed your chatbot into any website or application.
        </p>
      </div>

      {/* Chatbot Selector */}
      <Card data-ocid="integrations.panel">
        <CardHeader className="pb-4">
          <CardTitle className="text-base flex items-center gap-2">
            <Plug className="w-4 h-4 text-primary" />
            Select a Chatbot
          </CardTitle>
          <CardDescription>
            Choose which chatbot to generate code for.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {chatbots.length === 0 ? (
            <p
              className="text-sm text-muted-foreground"
              data-ocid="integrations.empty_state"
            >
              No chatbots yet. Create one on the Dashboard first.
            </p>
          ) : (
            <Select value={selectedId} onValueChange={setSelectedId}>
              <SelectTrigger
                className="w-full max-w-xs"
                data-ocid="integrations.select"
              >
                <SelectValue placeholder="Pick a chatbot" />
              </SelectTrigger>
              <SelectContent>
                {chatbots.map((bot) => (
                  <SelectItem key={String(bot.id)} value={String(bot.id)}>
                    {bot.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        </CardContent>
      </Card>

      {/* Embed Code */}
      <Card>
        <CardHeader className="pb-4">
          <CardTitle className="text-base flex items-center gap-2">
            <Code2 className="w-4 h-4 text-primary" />
            Embed Code
          </CardTitle>
          <CardDescription>
            Drop one of these snippets into your site to add the chat widget.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="script" data-ocid="integrations.tab">
            <TabsList className="mb-4">
              <TabsTrigger value="script" data-ocid="integrations.tab">
                Script Tag
              </TabsTrigger>
              <TabsTrigger value="iframe" data-ocid="integrations.tab">
                iFrame
              </TabsTrigger>
            </TabsList>
            <TabsContent value="script" className="space-y-2">
              <p className="text-xs text-muted-foreground mb-3">
                Paste this before the{" "}
                <code className="font-mono">&lt;/body&gt;</code> tag. The widget
                loads asynchronously and won't slow your page.
              </p>
              <CodeBlock code={scriptEmbed} language="html" />
            </TabsContent>
            <TabsContent value="iframe" className="space-y-2">
              <p className="text-xs text-muted-foreground mb-3">
                Embed the chat interface directly in a page section using an
                iframe.
              </p>
              <CodeBlock code={iframeEmbed} language="html" />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Platform Guides */}
      <Card>
        <CardHeader className="pb-4">
          <CardTitle className="text-base flex items-center gap-2">
            <Globe className="w-4 h-4 text-primary" />
            Platform Guides
          </CardTitle>
          <CardDescription>
            Step-by-step instructions for popular platforms.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="html" data-ocid="integrations.tab">
            <TabsList className="mb-4 flex-wrap h-auto gap-1">
              <TabsTrigger value="html">HTML</TabsTrigger>
              <TabsTrigger value="react">React</TabsTrigger>
              <TabsTrigger value="wordpress">WordPress</TabsTrigger>
              <TabsTrigger value="webflow">Webflow</TabsTrigger>
            </TabsList>
            <TabsContent value="html">
              <p className="text-xs text-muted-foreground mb-3">
                Add the script tag just before the closing body tag in your HTML
                file.
              </p>
              <CodeBlock code={htmlGuide} language="html" />
            </TabsContent>
            <TabsContent value="react">
              <p className="text-xs text-muted-foreground mb-3">
                Create a <code className="font-mono">ChatbotWidget</code>{" "}
                component and render it once at your app root.
              </p>
              <CodeBlock code={reactGuide} language="tsx" />
            </TabsContent>
            <TabsContent value="wordpress">
              <p className="text-xs text-muted-foreground mb-3">
                Add this snippet to your theme's{" "}
                <code className="font-mono">functions.php</code> file.
              </p>
              <CodeBlock code={wordpressGuide} language="php" />
            </TabsContent>
            <TabsContent value="webflow">
              <p className="text-xs text-muted-foreground mb-3">
                Go to Site Settings → Custom Code → Footer Code and paste the
                snippet below.
              </p>
              <CodeBlock code={webflowGuide} language="html" />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* REST API */}
      <Card>
        <CardHeader className="pb-4">
          <CardTitle className="text-base flex items-center gap-2">
            <Terminal className="w-4 h-4 text-primary" />
            REST API
          </CardTitle>
          <CardDescription>
            Integrate programmatically using our HTTP API.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-3 p-3 bg-muted/30 border border-border rounded-lg">
            <Badge variant="secondary" className="text-xs font-mono shrink-0">
              POST
            </Badge>
            <code className="text-xs font-mono text-foreground/80 break-all">
              https://api.chatbotbuilder.app/v1/chat/{botId}
            </code>
          </div>
          <p className="text-xs text-muted-foreground">
            Send a message and receive a response from your chatbot.
          </p>
          <CodeBlock code={curlExample} language="bash" />
        </CardContent>
      </Card>
    </div>
  );
}
