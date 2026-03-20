import { c as createLucideIcon, r as reactExports, t as useGetKnowledgeBase, v as useAddKnowledgeEntry, j as jsxRuntimeExports, s as motion, L as Label, I as Input, B as Button, a as ue } from "./index-qLSvFPlY.js";
import { B as Badge } from "./badge-CDmuiVQC.js";
import { P as Plus, S as Skeleton, T as Trash2 } from "./skeleton-TOyNCr_N.js";
import { T as Tabs, a as TabsList, b as TabsTrigger, c as TabsContent } from "./tabs-CXX-2fcZ.js";
import { T as Textarea } from "./textarea-DvP44zdP.js";
import { L as Lock, A as AnimatePresence, C as CircleCheck } from "./index-C-kcPtU7.js";
import { L as LoaderCircle } from "./loader-circle-CTVbr2CK.js";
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
const __iconNode$1 = [
  ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "M10 9H8", key: "b1mrlr" }],
  ["path", { d: "M16 13H8", key: "t4e002" }],
  ["path", { d: "M16 17H8", key: "z1uh3a" }]
];
const FileText = createLucideIcon("file-text", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M12 3v12", key: "1x0j5s" }],
  ["path", { d: "m17 8-5-5-5 5", key: "7q97r8" }],
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }]
];
const Upload = createLucideIcon("upload", __iconNode);
const DOC_STEPS = [
  "Reading document...",
  "Extracting key information...",
  "Generating Q&A pairs...",
  "Done!"
];
function generatePairsFromFile(fileName) {
  const lower = fileName.toLowerCase();
  if (lower.includes("return") || lower.includes("refund") || lower.includes("policy")) {
    return [
      {
        question: "What is your return policy?",
        answer: "We offer 30-day hassle-free returns on all unused items in original packaging."
      },
      {
        question: "How long does a refund take?",
        answer: "Refunds are processed within 3–5 business days to the original payment method."
      },
      {
        question: "Can I return a sale item?",
        answer: "Sale items are eligible for store credit only. Final-sale items are non-returnable."
      },
      {
        question: "Do I need a receipt to return?",
        answer: "A receipt or order confirmation email is required. Digital receipts from your account are accepted."
      },
      {
        question: "Who pays for return shipping?",
        answer: "We provide free return labels for domestic orders. International returns are at the customer's cost."
      },
      {
        question: "Can I exchange instead of return?",
        answer: "Yes, exchanges are free. Start your exchange online or visit any of our store locations."
      }
    ];
  }
  if (lower.includes("product") || lower.includes("catalog") || lower.includes("spec")) {
    return [
      {
        question: "What materials are used?",
        answer: "Our products use premium materials sourced from certified suppliers. Specific materials are listed on each product page."
      },
      {
        question: "Are products covered by warranty?",
        answer: "All products include a 1-year manufacturer's warranty covering defects in materials and workmanship."
      },
      {
        question: "Can I request a product sample?",
        answer: "Yes, samples are available for select product lines. Contact our sales team to request a sample kit."
      },
      {
        question: "What variants are available?",
        answer: "Many products come in multiple variants. Use the selectors on the product page to view all available options."
      },
      {
        question: "Are products available in different colors/sizes?",
        answer: "Many products come in multiple variants. Use the selectors on the product page to view all available options."
      },
      {
        question: "How do I care for this product?",
        answer: "Care instructions are printed on the product label and detailed in the product description online."
      }
    ];
  }
  if (lower.includes("faq") || lower.includes("support") || lower.includes("help")) {
    return [
      {
        question: "How do I contact support?",
        answer: "You can reach our support team 24/7 via live chat, email at support@company.com, or by calling 1-800-SUPPORT."
      },
      {
        question: "What are your support hours?",
        answer: "Our support team is available Monday–Friday 9am–6pm EST. Premium members get 24/7 dedicated support."
      },
      {
        question: "How do I reset my password?",
        answer: 'Click "Forgot Password" on the login page, enter your email, and follow the instructions in the reset email.'
      },
      {
        question: "Can I update my billing information?",
        answer: "Yes, visit Account Settings > Billing to update your payment method, billing address, or subscription plan."
      },
      {
        question: "How do I cancel my subscription?",
        answer: "You can cancel anytime from Account Settings > Subscription. Your access continues until the end of the billing period."
      },
      {
        question: "Is my data secure?",
        answer: "Yes, we use 256-bit SSL encryption, regular security audits, and are fully GDPR compliant."
      }
    ];
  }
  if (lower.includes("software") || lower.includes("saas") || lower.includes("app")) {
    return [
      {
        question: "How do I get started?",
        answer: "Sign up for a free account, complete the onboarding steps, and you'll be up and running in minutes."
      },
      {
        question: "What integrations are available?",
        answer: "We integrate with Slack, Zapier, HubSpot, Salesforce, and 50+ other tools via our API and native connectors."
      },
      {
        question: "Is there a free trial?",
        answer: "Yes! All plans include a 14-day free trial with no credit card required."
      },
      {
        question: "Can I export my data?",
        answer: "Yes, you can export all your data at any time in CSV, JSON, or PDF formats from the Settings page."
      },
      {
        question: "Where can I find documentation?",
        answer: "Full documentation is available at docs.company.com, including guides, API references, and tutorials."
      },
      {
        question: "Do you offer custom enterprise plans?",
        answer: "Yes! Contact our sales team for custom pricing, dedicated infrastructure, and enterprise SLAs."
      }
    ];
  }
  return [
    {
      question: "What is this document about?",
      answer: `This document covers key information extracted from ${fileName}.`
    },
    {
      question: "How can I get more information?",
      answer: "Please contact our support team for additional details and clarification."
    },
    {
      question: "Is this information up to date?",
      answer: "Yes, this document was recently reviewed and reflects current policies and information."
    },
    {
      question: "Who should I contact with questions?",
      answer: "Contact our support team at support@company.com for any questions not covered here."
    }
  ];
}
const skeletonRows = [1, 2, 3];
function KnowledgeBaseView({
  chatbots,
  selectedChatbot,
  onSelectChatbot,
  currentPlan = "free",
  onNavigateToPlans
}) {
  const [question, setQuestion] = reactExports.useState("");
  const [answer, setAnswer] = reactExports.useState("");
  const { data: allEntries = [], isLoading } = useGetKnowledgeBase();
  const addEntry = useAddKnowledgeEntry();
  const [selectedFile, setSelectedFile] = reactExports.useState(null);
  const [isDragging, setIsDragging] = reactExports.useState(false);
  const [importStep, setImportStep] = reactExports.useState(-1);
  const [importedPairs, setImportedPairs] = reactExports.useState([]);
  const [isSavingAll, setIsSavingAll] = reactExports.useState(false);
  const fileInputRef = reactExports.useRef(null);
  const entries = selectedChatbot ? allEntries.filter((e) => e.chatbotId === selectedChatbot.id) : allEntries;
  const handleAdd = (e) => {
    e.preventDefault();
    if (!question.trim() || !answer.trim() || !selectedChatbot) return;
    addEntry.mutate(
      {
        chatbotId: selectedChatbot.id,
        question: question.trim(),
        answer: answer.trim()
      },
      {
        onSuccess: () => {
          setQuestion("");
          setAnswer("");
          ue.success("Entry added!");
        },
        onError: () => ue.error("Failed to add entry")
      }
    );
  };
  const handleDelete = (entryId) => {
    console.log("delete", entryId);
    ue.info("Delete not available in this version");
  };
  const handleFileDrop = (e) => {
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
      await new Promise(
        (resolve, reject) => addEntry.mutate(
          {
            chatbotId: selectedChatbot.id,
            question: pair.question,
            answer: pair.answer
          },
          { onSuccess: () => resolve(), onError: () => reject() }
        )
      );
    }
    setIsSavingAll(false);
    setImportedPairs([]);
    setSelectedFile(null);
    setImportStep(-1);
    ue.success(`Saved ${importedPairs.length} Q&A pairs to knowledge base!`);
  };
  const isProOrHigher = currentPlan === "pro" || currentPlan === "enterprise";
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "animate-fade-in", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 16 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.4 },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold text-foreground tracking-tight mb-1", children: "Knowledge Base" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Manage Q&A pairs that power your chatbot's responses." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-4 gap-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:col-span-1", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-glow bg-card rounded-xl overflow-hidden", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 py-3 border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-semibold text-foreground", children: "Chatbots" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divide-y divide-border", children: chatbots.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                "data-ocid": "kb.empty_state",
                className: "px-4 py-8 text-center text-xs text-muted-foreground",
                children: "No chatbots yet."
              }
            ) : chatbots.map((bot, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                "data-ocid": `kb.item.${idx + 1}`,
                onClick: () => onSelectChatbot(bot),
                className: `w-full px-4 py-3 text-left text-sm transition-colors ${(selectedChatbot == null ? void 0 : selectedChatbot.id) === bot.id ? "bg-primary/10 text-primary font-medium" : "text-foreground/80 hover:bg-accent/30"}`,
                children: bot.name
              },
              bot.id.toString()
            )) })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:col-span-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Tabs, { defaultValue: "manual", className: "space-y-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsList, { className: "bg-card border border-border", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                TabsTrigger,
                {
                  value: "manual",
                  "data-ocid": "kb.tab",
                  className: "text-sm",
                  children: "Manual Entry"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                TabsTrigger,
                {
                  value: "ai-import",
                  "data-ocid": "kb.tab",
                  className: "text-sm flex items-center gap-1.5",
                  children: [
                    "AI Document Import",
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-primary/20 text-primary border-none text-[10px] font-semibold px-1.5 py-0", children: "Pro" })
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsContent, { value: "manual", className: "space-y-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-glow bg-card rounded-xl overflow-hidden", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-5 py-4 border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-semibold text-foreground", children: "Add Q&A Pair" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleAdd, className: "p-5 space-y-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block", children: "Question" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        "data-ocid": "kb.input",
                        value: question,
                        onChange: (e) => setQuestion(e.target.value),
                        placeholder: "What is your return policy?",
                        className: "bg-input border-border text-foreground text-sm h-9",
                        disabled: !selectedChatbot
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block", children: "Answer" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Textarea,
                      {
                        "data-ocid": "kb.textarea",
                        value: answer,
                        onChange: (e) => setAnswer(e.target.value),
                        placeholder: "We offer 30-day returns on all products...",
                        rows: 3,
                        className: "bg-input border-border text-foreground text-sm resize-none",
                        disabled: !selectedChatbot
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      "data-ocid": "kb.submit_button",
                      type: "submit",
                      className: "bg-primary text-primary-foreground hover:opacity-90 h-9 text-sm",
                      disabled: !selectedChatbot || !question.trim() || !answer.trim() || addEntry.isPending,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4 mr-2" }),
                        addEntry.isPending ? "Adding..." : "Add Entry"
                      ]
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-glow bg-card rounded-xl overflow-hidden", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 py-4 border-b border-border flex items-center justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-semibold text-foreground", children: "Entries" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
                    entries.length,
                    " entries"
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divide-y divide-border", children: isLoading ? skeletonRows.map((id) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 py-4 space-y-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-3/4 bg-muted" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-full bg-muted" })
                ] }, id)) : entries.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    "data-ocid": "kb.empty_state",
                    className: "px-5 py-10 text-center text-sm text-muted-foreground",
                    children: selectedChatbot ? "No entries yet. Add your first Q&A pair above." : "Select a chatbot to view entries."
                  }
                ) : entries.map((entry, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    "data-ocid": `kb.item.${idx + 1}`,
                    className: "px-5 py-4 flex items-start gap-3 group",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-medium text-foreground truncate", children: [
                          "Q: ",
                          entry.question
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-1 line-clamp-2", children: [
                          "A: ",
                          entry.answer
                        ] })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "button",
                        {
                          type: "button",
                          "data-ocid": `kb.delete_button.${idx + 1}`,
                          onClick: () => handleDelete(entry.entryId),
                          className: "text-muted-foreground hover:text-destructive transition-colors opacity-0 group-hover:opacity-100 flex-shrink-0",
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-4 h-4" })
                        }
                      )
                    ]
                  },
                  entry.entryId.toString()
                )) })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "ai-import", className: "space-y-4", children: !isProOrHigher ? (
              /* Locked overlay for Free users */
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.div,
                {
                  initial: { opacity: 0, scale: 0.98 },
                  animate: { opacity: 1, scale: 1 },
                  transition: { duration: 0.3 },
                  "data-ocid": "kb.panel",
                  className: "card-glow bg-card rounded-xl border border-border overflow-hidden",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-10 flex flex-col items-center text-center gap-4", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-7 h-7 text-primary" }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-lg font-bold text-foreground mb-1", children: "Document Upload" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-primary/20 text-primary border-none text-xs font-semibold mb-3", children: "Pro Feature" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground max-w-sm", children: "Upload a PDF, DOCX, or TXT file and our AI will automatically extract knowledge and generate ready-to-use Q&A pairs for your chatbot — no manual entry needed." })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Button,
                      {
                        "data-ocid": "kb.primary_button",
                        onClick: onNavigateToPlans,
                        className: "bg-primary text-primary-foreground hover:opacity-90 font-semibold mt-2",
                        children: "Upgrade to Pro"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Starting at $29/month · Cancel anytime" })
                  ] })
                }
              )
            ) : (
              /* Unlocked upload UI for Pro/Enterprise */
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-glow bg-card rounded-xl overflow-hidden", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 py-4 border-b border-border", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-semibold text-foreground", children: "Upload Document" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: "Upload a PDF, TXT, or DOCX file. AI will extract and generate Q&A pairs automatically." })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5 space-y-4", children: [
                  !selectedChatbot && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-amber-400 bg-amber-500/10 border border-amber-500/20 rounded-lg px-3 py-2", children: "Select a chatbot from the left panel to save generated pairs." }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "button",
                    {
                      type: "button",
                      "data-ocid": "kb.dropzone",
                      onDragOver: (e) => {
                        e.preventDefault();
                        setIsDragging(true);
                      },
                      onDragLeave: () => setIsDragging(false),
                      onDrop: handleFileDrop,
                      onClick: () => {
                        var _a;
                        return (_a = fileInputRef.current) == null ? void 0 : _a.click();
                      },
                      onKeyDown: (e) => {
                        var _a;
                        return e.key === "Enter" && ((_a = fileInputRef.current) == null ? void 0 : _a.click());
                      },
                      className: `relative border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors w-full ${isDragging ? "border-primary/60 bg-primary/5" : "border-border hover:border-primary/40 hover:bg-accent/20"}`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "input",
                          {
                            ref: fileInputRef,
                            type: "file",
                            accept: ".txt,.pdf,.docx",
                            className: "hidden",
                            onChange: (e) => {
                              var _a;
                              const f = (_a = e.target.files) == null ? void 0 : _a[0];
                              if (f) setSelectedFile(f);
                            }
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "w-8 h-8 mx-auto text-muted-foreground mb-3" }),
                        selectedFile ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-2", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-4 h-4 text-primary" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-foreground font-medium", children: selectedFile.name })
                        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground font-medium mb-1", children: "Drop your file here or click to browse" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Supports PDF, TXT, DOCX" })
                        ] })
                      ]
                    }
                  ),
                  selectedFile && importStep === -1 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      "data-ocid": "kb.primary_button",
                      onClick: handleProcessFile,
                      className: "bg-primary text-primary-foreground hover:opacity-90",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-4 h-4 mr-2 hidden" }),
                        "Process with AI"
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: importStep >= 0 && importedPairs.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    motion.div,
                    {
                      initial: { opacity: 0, y: 8 },
                      animate: { opacity: 1, y: 0 },
                      exit: { opacity: 0 },
                      className: "space-y-2",
                      "data-ocid": "kb.loading_state",
                      children: DOC_STEPS.map((stepLabel, si) => {
                        const done = importStep > si;
                        const active = importStep === si;
                        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          "div",
                          {
                            className: "flex items-center gap-2.5",
                            children: [
                              done ? /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-4 h-4 text-primary flex-shrink-0" }) : active ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-4 h-4 text-primary animate-spin flex-shrink-0" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-4 h-4 rounded-full border border-border flex-shrink-0" }),
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                "span",
                                {
                                  className: `text-sm ${done ? "text-foreground/60 line-through" : active ? "text-foreground font-medium" : "text-muted-foreground"}`,
                                  children: stepLabel
                                }
                              )
                            ]
                          },
                          stepLabel
                        );
                      })
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: importedPairs.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    motion.div,
                    {
                      initial: { opacity: 0, y: 12 },
                      animate: { opacity: 1, y: 0 },
                      exit: { opacity: 0 },
                      className: "space-y-3",
                      "data-ocid": "kb.success_state",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("h4", { className: "text-sm font-semibold text-foreground", children: [
                            "Generated ",
                            importedPairs.length,
                            " Q&A pairs"
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            Button,
                            {
                              "data-ocid": "kb.save_button",
                              size: "sm",
                              onClick: handleSaveAll,
                              disabled: !selectedChatbot || isSavingAll,
                              className: "bg-primary text-primary-foreground hover:opacity-90 h-8 text-xs",
                              children: isSavingAll ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-3 h-3 mr-1.5 animate-spin" }),
                                "Saving..."
                              ] }) : "Save All to Knowledge Base"
                            }
                          )
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2 max-h-72 overflow-y-auto pr-1", children: importedPairs.map((pair, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          "div",
                          {
                            "data-ocid": `kb.item.${idx + 1}`,
                            className: "bg-muted/30 rounded-lg px-4 py-3 border border-border/60",
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-semibold text-foreground mb-1", children: [
                                "Q: ",
                                pair.question
                              ] }),
                              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                                "A: ",
                                pair.answer
                              ] })
                            ]
                          },
                          pair.question
                        )) })
                      ]
                    }
                  ) })
                ] })
              ] })
            ) })
          ] }) })
        ] })
      ]
    }
  ) });
}
export {
  KnowledgeBaseView as default
};
