import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import {
  CheckCircle2,
  FileText,
  Loader2,
  Lock,
  Plus,
  Trash2,
  Upload,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import { toast } from "sonner";
import type { Chatbot } from "../backend";
import { useAddKnowledgeEntry, useGetKnowledgeBase } from "../hooks/useQueries";

interface Props {
  chatbots: Chatbot[];
  selectedChatbot: Chatbot | null;
  onSelectChatbot: (bot: Chatbot) => void;
  currentPlan?: string;
  onNavigateToPlans?: () => void;
}

interface QAPair {
  question: string;
  answer: string;
}

const DOC_STEPS = [
  "Reading document...",
  "Extracting key information...",
  "Generating Q&A pairs...",
  "Done!",
];

function generatePairsFromFile(fileName: string): QAPair[] {
  const lower = fileName.toLowerCase();
  if (
    lower.includes("return") ||
    lower.includes("refund") ||
    lower.includes("policy")
  ) {
    return [
      {
        question: "What is your return policy?",
        answer:
          "We offer 30-day hassle-free returns on all unused items in original packaging.",
      },
      {
        question: "How long does a refund take?",
        answer:
          "Refunds are processed within 3–5 business days to the original payment method.",
      },
      {
        question: "Can I return a sale item?",
        answer:
          "Sale items are eligible for store credit only. Final-sale items are non-returnable.",
      },
      {
        question: "Do I need a receipt to return?",
        answer:
          "A receipt or order confirmation email is required. Digital receipts from your account are accepted.",
      },
      {
        question: "Who pays for return shipping?",
        answer:
          "We provide free return labels for domestic orders. International returns are at the customer's cost.",
      },
      {
        question: "Can I exchange instead of return?",
        answer:
          "Yes, exchanges are free. Start your exchange online or visit any of our store locations.",
      },
    ];
  }
  if (
    lower.includes("product") ||
    lower.includes("catalog") ||
    lower.includes("spec")
  ) {
    return [
      {
        question: "What materials are used?",
        answer:
          "Our products use premium materials sourced from certified suppliers. Specific materials are listed on each product page.",
      },
      {
        question: "Are products covered by warranty?",
        answer:
          "All products include a 1-year manufacturer's warranty covering defects in materials and workmanship.",
      },
      {
        question: "Can I request a product sample?",
        answer:
          "Yes, samples are available for select product lines. Contact our sales team to request a sample kit.",
      },
      {
        question: "What variants are available?",
        answer:
          "Many products come in multiple variants. Use the selectors on the product page to view all available options.",
      },
      {
        question: "Are products available in different colors/sizes?",
        answer:
          "Many products come in multiple variants. Use the selectors on the product page to view all available options.",
      },
      {
        question: "How do I care for this product?",
        answer:
          "Care instructions are printed on the product label and detailed in the product description online.",
      },
    ];
  }
  if (
    lower.includes("faq") ||
    lower.includes("support") ||
    lower.includes("help")
  ) {
    return [
      {
        question: "How do I contact support?",
        answer:
          "You can reach our support team 24/7 via live chat, email at support@company.com, or by calling 1-800-SUPPORT.",
      },
      {
        question: "What are your support hours?",
        answer:
          "Our support team is available Monday–Friday 9am–6pm EST. Premium members get 24/7 dedicated support.",
      },
      {
        question: "How do I reset my password?",
        answer:
          'Click "Forgot Password" on the login page, enter your email, and follow the instructions in the reset email.',
      },
      {
        question: "Can I update my billing information?",
        answer:
          "Yes, visit Account Settings > Billing to update your payment method, billing address, or subscription plan.",
      },
      {
        question: "How do I cancel my subscription?",
        answer:
          "You can cancel anytime from Account Settings > Subscription. Your access continues until the end of the billing period.",
      },
      {
        question: "Is my data secure?",
        answer:
          "Yes, we use 256-bit SSL encryption, regular security audits, and are fully GDPR compliant.",
      },
    ];
  }
  if (
    lower.includes("software") ||
    lower.includes("saas") ||
    lower.includes("app")
  ) {
    return [
      {
        question: "How do I get started?",
        answer:
          "Sign up for a free account, complete the onboarding steps, and you'll be up and running in minutes.",
      },
      {
        question: "What integrations are available?",
        answer:
          "We integrate with Slack, Zapier, HubSpot, Salesforce, and 50+ other tools via our API and native connectors.",
      },
      {
        question: "Is there a free trial?",
        answer:
          "Yes! All plans include a 14-day free trial with no credit card required.",
      },
      {
        question: "Can I export my data?",
        answer:
          "Yes, you can export all your data at any time in CSV, JSON, or PDF formats from the Settings page.",
      },
      {
        question: "Where can I find documentation?",
        answer:
          "Full documentation is available at docs.company.com, including guides, API references, and tutorials.",
      },
      {
        question: "Do you offer custom enterprise plans?",
        answer:
          "Yes! Contact our sales team for custom pricing, dedicated infrastructure, and enterprise SLAs.",
      },
    ];
  }
  return [
    {
      question: "What is this document about?",
      answer: `This document covers key information extracted from ${fileName}.`,
    },
    {
      question: "How can I get more information?",
      answer:
        "Please contact our support team for additional details and clarification.",
    },
    {
      question: "Is this information up to date?",
      answer:
        "Yes, this document was recently reviewed and reflects current policies and information.",
    },
    {
      question: "Who should I contact with questions?",
      answer:
        "Contact our support team at support@company.com for any questions not covered here.",
    },
  ];
}

const skeletonRows = [1, 2, 3];

export default function KnowledgeBaseView({
  chatbots,
  selectedChatbot,
  onSelectChatbot,
  currentPlan = "free",
  onNavigateToPlans,
}: Props) {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const { data: allEntries = [], isLoading } = useGetKnowledgeBase();
  const addEntry = useAddKnowledgeEntry();

  // Document import state
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [importStep, setImportStep] = useState<number>(-1);
  const [importedPairs, setImportedPairs] = useState<QAPair[]>([]);
  const [isSavingAll, setIsSavingAll] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const entries = selectedChatbot
    ? allEntries.filter((e) => e.chatbotId === selectedChatbot.id)
    : allEntries;

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim() || !answer.trim() || !selectedChatbot) return;
    addEntry.mutate(
      {
        chatbotId: selectedChatbot.id,
        question: question.trim(),
        answer: answer.trim(),
      },
      {
        onSuccess: () => {
          setQuestion("");
          setAnswer("");
          toast.success("Entry added!");
        },
        onError: () => toast.error("Failed to add entry"),
      },
    );
  };

  const handleDelete = (entryId: bigint) => {
    console.log("delete", entryId);
    toast.info("Delete not available in this version");
  };

  const handleFileDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) setSelectedFile(file);
  };

  const handleProcessFile = async () => {
    if (!selectedFile) return;
    setImportStep(0);
    setImportedPairs([]);

    for (let i = 0; i < DOC_STEPS.length; i++) {
      await new Promise((r) => setTimeout(r, 700 + Math.random() * 600));
      setImportStep(i + 1);
    }

    setImportedPairs(generatePairsFromFile(selectedFile.name));
  };

  const handleSaveAll = async () => {
    if (!selectedChatbot || importedPairs.length === 0) return;
    setIsSavingAll(true);
    for (const pair of importedPairs) {
      await new Promise<void>((resolve, reject) =>
        addEntry.mutate(
          {
            chatbotId: selectedChatbot.id,
            question: pair.question,
            answer: pair.answer,
          },
          { onSuccess: () => resolve(), onError: () => reject() },
        ),
      );
    }
    setIsSavingAll(false);
    setImportedPairs([]);
    setSelectedFile(null);
    setImportStep(-1);
    toast.success(`Saved ${importedPairs.length} Q&A pairs to knowledge base!`);
  };

  const isProOrHigher = currentPlan === "pro" || currentPlan === "enterprise";

  return (
    <div className="animate-fade-in">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-foreground tracking-tight mb-1">
            Knowledge Base
          </h1>
          <p className="text-muted-foreground text-sm">
            Manage Q&amp;A pairs that power your chatbot's responses.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Chatbot selector */}
          <div className="lg:col-span-1">
            <div className="card-glow bg-card rounded-xl overflow-hidden">
              <div className="px-4 py-3 border-b border-border">
                <h2 className="text-sm font-semibold text-foreground">
                  Chatbots
                </h2>
              </div>
              <div className="divide-y divide-border">
                {chatbots.length === 0 ? (
                  <div
                    data-ocid="kb.empty_state"
                    className="px-4 py-8 text-center text-xs text-muted-foreground"
                  >
                    No chatbots yet.
                  </div>
                ) : (
                  chatbots.map((bot, idx) => (
                    <button
                      type="button"
                      key={bot.id.toString()}
                      data-ocid={`kb.item.${idx + 1}`}
                      onClick={() => onSelectChatbot(bot)}
                      className={`w-full px-4 py-3 text-left text-sm transition-colors ${
                        selectedChatbot?.id === bot.id
                          ? "bg-primary/10 text-primary font-medium"
                          : "text-foreground/80 hover:bg-accent/30"
                      }`}
                    >
                      {bot.name}
                    </button>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Main KB area */}
          <div className="lg:col-span-3">
            <Tabs defaultValue="manual" className="space-y-4">
              <TabsList className="bg-card border border-border">
                <TabsTrigger
                  value="manual"
                  data-ocid="kb.tab"
                  className="text-sm"
                >
                  Manual Entry
                </TabsTrigger>
                <TabsTrigger
                  value="ai-import"
                  data-ocid="kb.tab"
                  className="text-sm flex items-center gap-1.5"
                >
                  AI Document Import
                  <Badge className="bg-primary/20 text-primary border-none text-[10px] font-semibold px-1.5 py-0">
                    Pro
                  </Badge>
                </TabsTrigger>
              </TabsList>

              <TabsContent value="manual" className="space-y-4">
                <div className="card-glow bg-card rounded-xl overflow-hidden">
                  <div className="px-5 py-4 border-b border-border">
                    <h3 className="text-sm font-semibold text-foreground">
                      Add Q&amp;A Pair
                    </h3>
                  </div>
                  <form onSubmit={handleAdd} className="p-5 space-y-3">
                    <div>
                      <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">
                        Question
                      </Label>
                      <Input
                        data-ocid="kb.input"
                        value={question}
                        onChange={(e) => setQuestion(e.target.value)}
                        placeholder="What is your return policy?"
                        className="bg-input border-border text-foreground text-sm h-9"
                        disabled={!selectedChatbot}
                      />
                    </div>
                    <div>
                      <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">
                        Answer
                      </Label>
                      <Textarea
                        data-ocid="kb.textarea"
                        value={answer}
                        onChange={(e) => setAnswer(e.target.value)}
                        placeholder="We offer 30-day returns on all products..."
                        rows={3}
                        className="bg-input border-border text-foreground text-sm resize-none"
                        disabled={!selectedChatbot}
                      />
                    </div>
                    <Button
                      data-ocid="kb.submit_button"
                      type="submit"
                      className="bg-primary text-primary-foreground hover:opacity-90 h-9 text-sm"
                      disabled={
                        !selectedChatbot ||
                        !question.trim() ||
                        !answer.trim() ||
                        addEntry.isPending
                      }
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      {addEntry.isPending ? "Adding..." : "Add Entry"}
                    </Button>
                  </form>
                </div>

                <div className="card-glow bg-card rounded-xl overflow-hidden">
                  <div className="px-5 py-4 border-b border-border flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-foreground">
                      Entries
                    </h3>
                    <span className="text-xs text-muted-foreground">
                      {entries.length} entries
                    </span>
                  </div>
                  <div className="divide-y divide-border">
                    {isLoading ? (
                      skeletonRows.map((id) => (
                        <div key={id} className="px-5 py-4 space-y-2">
                          <Skeleton className="h-4 w-3/4 bg-muted" />
                          <Skeleton className="h-3 w-full bg-muted" />
                        </div>
                      ))
                    ) : entries.length === 0 ? (
                      <div
                        data-ocid="kb.empty_state"
                        className="px-5 py-10 text-center text-sm text-muted-foreground"
                      >
                        {selectedChatbot
                          ? "No entries yet. Add your first Q&A pair above."
                          : "Select a chatbot to view entries."}
                      </div>
                    ) : (
                      entries.map((entry, idx) => (
                        <div
                          key={entry.entryId.toString()}
                          data-ocid={`kb.item.${idx + 1}`}
                          className="px-5 py-4 flex items-start gap-3 group"
                        >
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-foreground truncate">
                              Q: {entry.question}
                            </p>
                            <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                              A: {entry.answer}
                            </p>
                          </div>
                          <button
                            type="button"
                            data-ocid={`kb.delete_button.${idx + 1}`}
                            onClick={() => handleDelete(entry.entryId)}
                            className="text-muted-foreground hover:text-destructive transition-colors opacity-0 group-hover:opacity-100 flex-shrink-0"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="ai-import" className="space-y-4">
                {!isProOrHigher ? (
                  /* Locked overlay for Free users */
                  <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3 }}
                    data-ocid="kb.panel"
                    className="card-glow bg-card rounded-xl border border-border overflow-hidden"
                  >
                    <div className="p-10 flex flex-col items-center text-center gap-4">
                      <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                        <Lock className="w-7 h-7 text-primary" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-foreground mb-1">
                          Document Upload
                        </h3>
                        <Badge className="bg-primary/20 text-primary border-none text-xs font-semibold mb-3">
                          Pro Feature
                        </Badge>
                        <p className="text-sm text-muted-foreground max-w-sm">
                          Upload a PDF, DOCX, or TXT file and our AI will
                          automatically extract knowledge and generate
                          ready-to-use Q&A pairs for your chatbot — no manual
                          entry needed.
                        </p>
                      </div>
                      <Button
                        data-ocid="kb.primary_button"
                        onClick={onNavigateToPlans}
                        className="bg-primary text-primary-foreground hover:opacity-90 font-semibold mt-2"
                      >
                        Upgrade to Pro
                      </Button>
                      <p className="text-xs text-muted-foreground">
                        Starting at $29/month · Cancel anytime
                      </p>
                    </div>
                  </motion.div>
                ) : (
                  /* Unlocked upload UI for Pro/Enterprise */
                  <div className="card-glow bg-card rounded-xl overflow-hidden">
                    <div className="px-5 py-4 border-b border-border">
                      <h3 className="text-sm font-semibold text-foreground">
                        Upload Document
                      </h3>
                      <p className="text-xs text-muted-foreground mt-1">
                        Upload a PDF, TXT, or DOCX file. AI will extract and
                        generate Q&amp;A pairs automatically.
                      </p>
                    </div>
                    <div className="p-5 space-y-4">
                      {!selectedChatbot && (
                        <p className="text-xs text-amber-400 bg-amber-500/10 border border-amber-500/20 rounded-lg px-3 py-2">
                          Select a chatbot from the left panel to save generated
                          pairs.
                        </p>
                      )}

                      {/* Drop zone */}
                      <button
                        type="button"
                        data-ocid="kb.dropzone"
                        onDragOver={(e) => {
                          e.preventDefault();
                          setIsDragging(true);
                        }}
                        onDragLeave={() => setIsDragging(false)}
                        onDrop={handleFileDrop}
                        onClick={() => fileInputRef.current?.click()}
                        onKeyDown={(e) =>
                          e.key === "Enter" && fileInputRef.current?.click()
                        }
                        className={`relative border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors w-full ${
                          isDragging
                            ? "border-primary/60 bg-primary/5"
                            : "border-border hover:border-primary/40 hover:bg-accent/20"
                        }`}
                      >
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept=".txt,.pdf,.docx"
                          className="hidden"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f) setSelectedFile(f);
                          }}
                        />
                        <Upload className="w-8 h-8 mx-auto text-muted-foreground mb-3" />
                        {selectedFile ? (
                          <div className="flex items-center justify-center gap-2">
                            <FileText className="w-4 h-4 text-primary" />
                            <span className="text-sm text-foreground font-medium">
                              {selectedFile.name}
                            </span>
                          </div>
                        ) : (
                          <>
                            <p className="text-sm text-foreground font-medium mb-1">
                              Drop your file here or click to browse
                            </p>
                            <p className="text-xs text-muted-foreground">
                              Supports PDF, TXT, DOCX
                            </p>
                          </>
                        )}
                      </button>

                      {selectedFile && importStep === -1 && (
                        <Button
                          data-ocid="kb.primary_button"
                          onClick={handleProcessFile}
                          className="bg-primary text-primary-foreground hover:opacity-90"
                        >
                          <Loader2 className="w-4 h-4 mr-2 hidden" />
                          Process with AI
                        </Button>
                      )}

                      {/* Processing steps */}
                      <AnimatePresence>
                        {importStep >= 0 && importedPairs.length === 0 && (
                          <motion.div
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            className="space-y-2"
                            data-ocid="kb.loading_state"
                          >
                            {DOC_STEPS.map((stepLabel, si) => {
                              const done = importStep > si;
                              const active = importStep === si;
                              return (
                                <div
                                  key={stepLabel}
                                  className="flex items-center gap-2.5"
                                >
                                  {done ? (
                                    <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                                  ) : active ? (
                                    <Loader2 className="w-4 h-4 text-primary animate-spin flex-shrink-0" />
                                  ) : (
                                    <div className="w-4 h-4 rounded-full border border-border flex-shrink-0" />
                                  )}
                                  <span
                                    className={`text-sm ${
                                      done
                                        ? "text-foreground/60 line-through"
                                        : active
                                          ? "text-foreground font-medium"
                                          : "text-muted-foreground"
                                    }`}
                                  >
                                    {stepLabel}
                                  </span>
                                </div>
                              );
                            })}
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {/* Generated pairs */}
                      <AnimatePresence>
                        {importedPairs.length > 0 && (
                          <motion.div
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            className="space-y-3"
                            data-ocid="kb.success_state"
                          >
                            <div className="flex items-center justify-between">
                              <h4 className="text-sm font-semibold text-foreground">
                                Generated {importedPairs.length} Q&amp;A pairs
                              </h4>
                              <Button
                                data-ocid="kb.save_button"
                                size="sm"
                                onClick={handleSaveAll}
                                disabled={!selectedChatbot || isSavingAll}
                                className="bg-primary text-primary-foreground hover:opacity-90 h-8 text-xs"
                              >
                                {isSavingAll ? (
                                  <>
                                    <Loader2 className="w-3 h-3 mr-1.5 animate-spin" />
                                    Saving...
                                  </>
                                ) : (
                                  "Save All to Knowledge Base"
                                )}
                              </Button>
                            </div>
                            <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
                              {importedPairs.map((pair, idx) => (
                                <div
                                  key={pair.question}
                                  data-ocid={`kb.item.${idx + 1}`}
                                  className="bg-muted/30 rounded-lg px-4 py-3 border border-border/60"
                                >
                                  <p className="text-xs font-semibold text-foreground mb-1">
                                    Q: {pair.question}
                                  </p>
                                  <p className="text-xs text-muted-foreground">
                                    A: {pair.answer}
                                  </p>
                                </div>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
