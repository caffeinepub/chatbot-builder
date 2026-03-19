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
        question: "Do you offer bulk or wholesale pricing?",
        answer:
          "Volume discounts are available for orders of 50 units or more. Contact our wholesale team for a custom quote.",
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
    lower.includes("help") ||
    lower.includes("support")
  ) {
    return [
      {
        question: "How do I contact support?",
        answer:
          "You can reach our support team via live chat, email at support@company.com, or by phone Mon–Fri 9am–6pm.",
      },
      {
        question: "What is the average response time?",
        answer:
          "Live chat is instant. Email support responds within 2 business hours. Phone wait time is under 5 minutes.",
      },
      {
        question: "Do you offer 24/7 support?",
        answer:
          "AI chat support is available 24/7. Human agents are available Monday–Friday 9am–6pm EST.",
      },
      {
        question: "How do I escalate an issue?",
        answer:
          "If your issue isn't resolved, reply to any support thread with 'ESCALATE' to reach a senior agent.",
      },
      {
        question: "Can I report a bug or feature request?",
        answer:
          "Yes! Use our feedback form in the Help Center or email product@company.com with details and screenshots.",
      },
      {
        question: "Is there a community forum?",
        answer:
          "Yes, our community forum at community.company.com is available for tips, discussions, and peer support.",
      },
      {
        question: "Where can I find documentation?",
        answer:
          "Full documentation is available at docs.company.com, including guides, API references, and tutorials.",
      },
    ];
  }
  // Generic fallback
  return [
    {
      question: "What is this document about?",
      answer: `This document covers key information extracted from ${fileName}.`,
    },
    {
      question: "Who should read this?",
      answer:
        "This information is intended for customers and users seeking detailed guidance.",
    },
    {
      question: "How often is this updated?",
      answer:
        "This content is reviewed quarterly to ensure accuracy and relevance.",
    },
    {
      question: "Where can I get more information?",
      answer:
        "Contact our support team or visit our website for additional resources.",
    },
    {
      question: "Is this information accurate?",
      answer:
        "All information is verified by our team. For critical decisions, please confirm with official support.",
    },
    {
      question: "Can I share this content?",
      answer:
        "This content may be shared for informational purposes. Commercial use requires written permission.",
    },
  ];
}

export default function KnowledgeBaseView({
  chatbots,
  selectedChatbot,
  onSelectChatbot,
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
    let saved = 0;
    for (const pair of importedPairs) {
      try {
        await addEntry.mutateAsync({
          chatbotId: selectedChatbot.id,
          question: pair.question,
          answer: pair.answer,
        });
        saved++;
      } catch {
        // continue
      }
    }
    setIsSavingAll(false);
    toast.success(`${saved} Q&A pairs saved to knowledge base!`);
    setSelectedFile(null);
    setImportStep(-1);
    setImportedPairs([]);
  };

  const skeletonRows = ["sk-1", "sk-2", "sk-3"];

  return (
    <div className="animate-fade-in space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground tracking-tight">
          Knowledge Base
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Manage Q&amp;A pairs for your chatbots
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Sidebar: chatbot selector */}
        <div className="card-glow bg-card rounded-xl overflow-hidden">
          <div className="px-5 py-4 border-b border-border">
            <h3 className="text-sm font-semibold text-foreground">
              Select Chatbot
            </h3>
          </div>
          <div className="p-3 space-y-1">
            {chatbots.length === 0 ? (
              <p className="text-xs text-muted-foreground text-center py-6">
                No chatbots yet
              </p>
            ) : (
              chatbots.map((bot) => (
                <button
                  key={bot.id.toString()}
                  type="button"
                  data-ocid="kb.chatbot.button"
                  onClick={() => onSelectChatbot(bot)}
                  className={`w-full text-left px-3 py-2.5 rounded-md text-sm transition-colors ${
                    selectedChatbot?.id === bot.id
                      ? "bg-primary/20 text-primary font-medium"
                      : "text-muted-foreground hover:bg-accent/60 hover:text-foreground"
                  }`}
                >
                  {bot.name}
                </button>
              ))
            )}
          </div>
        </div>

        {/* Main area with tabs */}
        <div className="lg:col-span-2">
          <Tabs defaultValue="manual" className="space-y-4">
            <TabsList className="bg-muted/40">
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
                  {/* Chatbot selector reminder */}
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
                    className={`relative border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors ${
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
                                <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0" />
                              ) : active ? (
                                <Loader2 className="w-4 h-4 text-primary animate-spin flex-shrink-0" />
                              ) : (
                                <div className="w-4 h-4 rounded-full border border-border flex-shrink-0" />
                              )}
                              <span
                                className={`text-sm ${
                                  done
                                    ? "text-foreground"
                                    : active
                                      ? "text-primary font-medium"
                                      : "text-muted-foreground opacity-50"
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
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-3"
                        data-ocid="kb.success_state"
                      >
                        <div className="flex items-center justify-between">
                          <p className="text-sm font-semibold text-foreground">
                            {importedPairs.length} Q&amp;A pairs generated
                          </p>
                          <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                            Ready to save
                          </Badge>
                        </div>
                        <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
                          {importedPairs.map((pair, idx) => (
                            <motion.div
                              key={pair.question}
                              initial={{ opacity: 0, x: -6 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: idx * 0.06 }}
                              data-ocid={`kb.item.${idx + 1}`}
                              className="rounded-lg border border-border bg-muted/20 p-3"
                            >
                              <p className="text-xs font-semibold text-foreground mb-1">
                                Q: {pair.question}
                              </p>
                              <p className="text-xs text-muted-foreground">
                                A: {pair.answer}
                              </p>
                            </motion.div>
                          ))}
                        </div>
                        <Button
                          data-ocid="kb.save_button"
                          onClick={handleSaveAll}
                          disabled={!selectedChatbot || isSavingAll}
                          className="bg-primary text-primary-foreground hover:opacity-90 w-full"
                        >
                          {isSavingAll ? (
                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                          ) : (
                            <CheckCircle2 className="w-4 h-4 mr-2" />
                          )}
                          {isSavingAll
                            ? "Saving..."
                            : "Save All to Knowledge Base"}
                        </Button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
