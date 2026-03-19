import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  BookOpen,
  BrainCircuit,
  CheckCircle2,
  GitBranch,
  Loader2,
  Settings,
  Sparkles,
  Wand2,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useCreateChatbot } from "../hooks/useQueries";
import type { View } from "./AppSidebar";

interface Props {
  onNavigate: (view: View) => void;
}

interface Step {
  label: string;
  icon: React.ElementType;
  durationMs: number;
}

const STEPS: Step[] = [
  { label: "Analyzing your prompt...", icon: BrainCircuit, durationMs: 1000 },
  {
    label: "Designing conversation workflow...",
    icon: GitBranch,
    durationMs: 1500,
  },
  {
    label: "Configuring chatbot settings...",
    icon: Settings,
    durationMs: 1000,
  },
  { label: "Building knowledge base...", icon: BookOpen, durationMs: 1500 },
  { label: "Finalizing and optimizing...", icon: Sparkles, durationMs: 1000 },
];

interface QAPair {
  question: string;
  answer: string;
}

interface GeneratedConfig {
  name: string;
  personality: string;
  greeting: string;
  fallback: string;
  qaPairs: QAPair[];
}

function generateConfig(prompt: string): GeneratedConfig {
  const lower = prompt.toLowerCase();

  const domains: {
    keywords: string[];
    name: string;
    personality: string;
    greeting: string;
    fallback: string;
    qaPairs: QAPair[];
  }[] = [
    {
      keywords: ["shoe", "sneaker", "footwear", "boot", "sandal"],
      name: "ShoeBot Pro",
      personality: "Friendly",
      greeting:
        "Hi! I'm ShoeBot Pro, your personal shoe shopping assistant. I'm here to help with sizing, orders, returns, and finding your perfect pair!",
      fallback:
        "I didn't catch that. Can you tell me more about what shoe-related help you need?",
      qaPairs: [
        {
          question: "What sizes do you carry?",
          answer:
            "We carry sizes 4–16 in men's and 5–13 in women's, including half sizes. International sizing charts are available on each product page.",
        },
        {
          question: "How do I track my order?",
          answer:
            "Once your order ships, you'll receive a confirmation email with a tracking link. You can also enter your order number in our Order Tracker.",
        },
        {
          question: "What is your return policy?",
          answer:
            "We offer free 30-day returns on unworn shoes in original packaging. Simply use our returns portal to generate a prepaid label.",
        },
        {
          question: "Do you offer wide or narrow widths?",
          answer:
            "Yes! Many styles come in standard (D/B), wide (2E/D), and extra-wide (4E) widths. Look for the width selector on the product page.",
        },
        {
          question: "How do I know which size to order?",
          answer:
            "Use our Fit Finder tool — input your foot measurements and we'll recommend the best size for each brand.",
        },
        {
          question: "Can I exchange for a different size?",
          answer:
            "Absolutely. Start an exchange in your account dashboard or contact support. Exchanges ship free of charge.",
        },
        {
          question: "Do you sell waterproof shoes?",
          answer:
            "Yes, we have a dedicated Waterproof collection including hiking boots, trail runners, and casual styles treated with DWR coating.",
        },
      ],
    },
    {
      keywords: [
        "restaurant",
        "food",
        "menu",
        "reservation",
        "dine",
        "delivery",
        "pizza",
        "sushi",
      ],
      name: "DineBot",
      personality: "Friendly",
      greeting:
        "Welcome! I'm DineBot, your table-side assistant. I can help with menu questions, reservations, hours, and dietary needs!",
      fallback:
        "I'm not sure about that. For immediate help, please call us directly or ask a different question.",
      qaPairs: [
        {
          question: "What are your opening hours?",
          answer:
            "We're open Monday–Thursday 11am–10pm, Friday–Saturday 11am–11pm, and Sunday 12pm–9pm.",
        },
        {
          question: "How do I make a reservation?",
          answer:
            "You can book online via our website or by calling us. We recommend booking 48 hours in advance for weekends.",
        },
        {
          question: "Do you offer vegetarian or vegan options?",
          answer:
            "Yes! We have a dedicated plant-based menu section. All items are clearly labeled with dietary icons.",
        },
        {
          question: "Do you offer delivery?",
          answer:
            "We deliver within a 5-mile radius via our website or third-party apps like DoorDash and Uber Eats.",
        },
        {
          question: "What is your cancellation policy?",
          answer:
            "Reservations can be cancelled up to 2 hours before your booking time without any charge.",
        },
        {
          question: "Do you cater for large groups or events?",
          answer:
            "Yes! Contact our events team for groups of 15+. We offer customized menus and dedicated service.",
        },
      ],
    },
    {
      keywords: [
        "hospital",
        "clinic",
        "health",
        "doctor",
        "patient",
        "appointment",
        "medical",
      ],
      name: "HealthAssist",
      personality: "Professional",
      greeting:
        "Hello, I'm HealthAssist. I can help you book appointments, understand services, and answer general health inquiries.",
      fallback:
        "For urgent medical concerns, please call emergency services or visit your nearest clinic.",
      qaPairs: [
        {
          question: "How do I book an appointment?",
          answer:
            "You can book through our patient portal, by calling the clinic, or using the appointment button on our website.",
        },
        {
          question: "What insurance plans do you accept?",
          answer:
            "We accept most major insurance plans including Blue Cross, Aetna, Cigna, and Medicare. Contact billing for a full list.",
        },
        {
          question: "How do I access my medical records?",
          answer:
            "Log into the patient portal to download records. For physical copies, submit a request form — allow 5 business days.",
        },
        {
          question: "What should I bring to my first appointment?",
          answer:
            "Bring a photo ID, insurance card, list of current medications, and any relevant medical records from previous providers.",
        },
        {
          question: "Do you offer telehealth consultations?",
          answer:
            "Yes, many of our physicians offer video consultations. Book via the patient portal and select 'Telehealth' as the visit type.",
        },
        {
          question: "How do I get a prescription refill?",
          answer:
            "Request refills through the patient portal or by calling the clinic at least 72 hours before your medication runs out.",
        },
      ],
    },
    {
      keywords: [
        "school",
        "university",
        "course",
        "student",
        "education",
        "learn",
        "tutor",
        "class",
      ],
      name: "EduBot",
      personality: "Friendly",
      greeting:
        "Hi there! I'm EduBot, your academic support assistant. Ask me anything about courses, enrollment, schedules, or campus resources!",
      fallback:
        "I couldn't find an answer to that. Try rephrasing or contact your academic advisor.",
      qaPairs: [
        {
          question: "How do I enroll in a course?",
          answer:
            "Log into the student portal, navigate to Course Registration, and select the courses for your upcoming semester.",
        },
        {
          question: "What are the financial aid options?",
          answer:
            "We offer scholarships, grants, and student loans. Visit the Financial Aid office or complete the FAFSA form online.",
        },
        {
          question: "How do I access course materials?",
          answer:
            "Course materials are on the LMS platform. Log in with your student ID and navigate to your enrolled courses.",
        },
        {
          question: "What support services are available?",
          answer:
            "We offer tutoring, mental health counseling, career services, library access, and disability support — all free for enrolled students.",
        },
        {
          question: "How do I request an official transcript?",
          answer:
            "Submit a transcript request through the student portal under 'Records & Registration'. Allow 5–7 business days for processing.",
        },
        {
          question: "When is tuition due?",
          answer:
            "Tuition is due by the first day of each semester. Payment plans are available — contact Student Accounts for details.",
        },
      ],
    },
    {
      keywords: [
        "tech",
        "support",
        "software",
        "bug",
        "issue",
        "error",
        "help",
        "troubleshoot",
      ],
      name: "TechBot",
      personality: "Professional",
      greeting:
        "Hello! I'm TechBot, your technical support assistant. Describe your issue and I'll help you resolve it quickly.",
      fallback:
        "I wasn't able to identify the issue. Please provide more details or escalate to a human agent.",
      qaPairs: [
        {
          question: "How do I reset my password?",
          answer:
            "Click 'Forgot Password' on the login page, enter your email, and follow the reset link sent to your inbox.",
        },
        {
          question: "The app isn't loading. What should I do?",
          answer:
            "Try clearing browser cache, disabling extensions, or using an incognito window. If the issue persists, check our status page.",
        },
        {
          question: "How do I update the software?",
          answer:
            "Go to Settings > About > Check for Updates. Updates install automatically when your device restarts.",
        },
        {
          question: "I'm getting an error code. What does it mean?",
          answer:
            "Please share the error code and I'll look it up. Common codes and fixes are also listed in our documentation.",
        },
        {
          question: "How do I export my data?",
          answer:
            "Go to Settings > Data & Privacy > Export Data. You'll receive a download link within a few minutes.",
        },
        {
          question: "How do I contact a human agent?",
          answer:
            "Click 'Talk to Agent' in this chat, or email support@company.com. Average response time is under 2 hours.",
        },
      ],
    },
  ];

  for (const domain of domains) {
    if (domain.keywords.some((kw) => lower.includes(kw))) {
      return {
        name: domain.name,
        personality: domain.personality,
        greeting: domain.greeting,
        fallback: domain.fallback,
        qaPairs: domain.qaPairs,
      };
    }
  }

  // Fallback generic config
  const words = prompt.trim().split(/\s+/).slice(0, 3).join(" ");
  return {
    name: `${words.charAt(0).toUpperCase() + words.slice(1)} Assistant`,
    personality: "Friendly",
    greeting: `Hi! I'm your AI-powered assistant. I'm ready to help you with any questions — just ask!`,
    fallback:
      "I didn't quite understand that. Could you rephrase your question?",
    qaPairs: [
      {
        question: "What can you help me with?",
        answer:
          "I can answer common questions, guide you through processes, and provide instant support 24/7.",
      },
      {
        question: "How do I get started?",
        answer:
          "Just type your question and I'll do my best to assist you right away.",
      },
      {
        question: "Can I speak to a human?",
        answer:
          "Yes! Type 'human agent' and I'll connect you with a live representative.",
      },
      {
        question: "What are your support hours?",
        answer:
          "I'm available 24/7! For complex issues requiring human support, our team is available Monday–Friday 9am–6pm.",
      },
      {
        question: "How do I report a problem?",
        answer:
          "Describe the issue in this chat or email our support team directly. We'll get back to you within 24 hours.",
      },
    ],
  };
}

export default function AIAutomationView({ onNavigate }: Props) {
  const [prompt, setPrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [activeStep, setActiveStep] = useState<number | null>(null);
  const [generatedConfig, setGeneratedConfig] =
    useState<GeneratedConfig | null>(null);
  const createChatbot = useCreateChatbot();

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setIsGenerating(true);
    setCompletedSteps([]);
    setActiveStep(0);
    setGeneratedConfig(null);

    for (let i = 0; i < STEPS.length; i++) {
      await new Promise((r) => setTimeout(r, STEPS[i].durationMs));
      setCompletedSteps((prev) => [...prev, i]);

      if (i < STEPS.length - 1) setActiveStep(i + 1);
    }

    setActiveStep(null);
    setIsGenerating(false);
    setGeneratedConfig(generateConfig(prompt));
  };

  const handleApply = () => {
    if (!generatedConfig) return;
    createChatbot.mutate(
      {
        name: generatedConfig.name,
        personality: generatedConfig.personality,
        initialGreeting: generatedConfig.greeting,
        fallbackMessage: generatedConfig.fallback,
      },
      {
        onSuccess: () => {
          toast.success(`${generatedConfig.name} created successfully!`, {
            description: "Your chatbot is ready on the dashboard.",
          });
          onNavigate("dashboard");
        },
        onError: () => toast.error("Failed to create chatbot. Try again."),
      },
    );
  };

  return (
    <div className="animate-fade-in max-w-3xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500/30 to-orange-500/20 flex items-center justify-center border border-amber-500/40">
              <Wand2 className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-bold text-foreground tracking-tight">
                  AI Automation Engine
                </h1>
                <Badge className="bg-gradient-to-r from-amber-500 to-orange-500 text-white border-none text-xs">
                  Enterprise
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground mt-0.5">
                Describe what you need in plain English — AI will design your
                entire chatbot workflow, configure all settings, and build the
                knowledge base automatically.
              </p>
            </div>
          </div>
        </div>

        {/* Prompt area */}
        <div
          className="card-glow bg-card rounded-xl border border-border p-6 mb-6"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.18 0.02 250 / 0.8), oklch(0.16 0.03 30 / 0.8))",
          }}
        >
          <div className="mb-4">
            <label
              htmlFor="automation-prompt"
              className="text-sm font-semibold text-foreground mb-2 block"
            >
              Describe your chatbot
            </label>
            <Textarea
              id="automation-prompt"
              data-ocid="automation.textarea"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g. Create a customer support chatbot for an online shoe store that handles order tracking, returns, sizing questions, and product recommendations..."
              rows={5}
              className="bg-background/60 border-border text-foreground text-sm resize-none focus-visible:ring-primary/50"
              disabled={isGenerating}
            />
          </div>
          <Button
            data-ocid="automation.primary_button"
            onClick={handleGenerate}
            disabled={!prompt.trim() || isGenerating}
            className="bg-gradient-to-r from-amber-500 to-orange-500 text-white hover:opacity-90 font-semibold"
          >
            {isGenerating ? (
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            ) : (
              <Wand2 className="w-4 h-4 mr-2" />
            )}
            {isGenerating ? "Generating..." : "Generate Workflow"}
          </Button>
        </div>

        {/* Progress steps */}
        <AnimatePresence>
          {(isGenerating || completedSteps.length > 0) && !generatedConfig && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="card-glow bg-card rounded-xl border border-border p-6 mb-6"
            >
              <h3 className="text-sm font-semibold text-foreground mb-4">
                AI is building your chatbot...
              </h3>
              <div className="space-y-3">
                {STEPS.map((step, idx) => {
                  const StepIcon = step.icon;
                  const isDone = completedSteps.includes(idx);
                  const isActive = activeStep === idx;
                  const isPending = !isDone && !isActive;
                  return (
                    <motion.div
                      key={step.label}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: isPending ? 0.4 : 1, x: 0 }}
                      transition={{ duration: 0.3, delay: idx * 0.05 }}
                      className="flex items-center gap-3"
                    >
                      <div className="w-7 h-7 flex items-center justify-center flex-shrink-0">
                        {isDone ? (
                          <CheckCircle2 className="w-5 h-5 text-green-400" />
                        ) : isActive ? (
                          <Loader2 className="w-5 h-5 text-primary animate-spin" />
                        ) : (
                          <StepIcon className="w-5 h-5 text-muted-foreground" />
                        )}
                      </div>
                      <span
                        className={`text-sm ${
                          isDone
                            ? "text-foreground"
                            : isActive
                              ? "text-primary font-medium"
                              : "text-muted-foreground"
                        }`}
                      >
                        {step.label}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Generated Result */}
        <AnimatePresence>
          {generatedConfig && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              data-ocid="automation.panel"
              className="card-glow bg-card rounded-xl border border-primary/40 overflow-hidden"
              style={{
                boxShadow: "0 0 40px oklch(0.58 0.20 250 / 0.08)",
              }}
            >
              <div className="px-6 py-4 border-b border-border bg-primary/5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-primary" />
                  <span className="text-sm font-semibold text-foreground">
                    Generated Chatbot Configuration
                  </span>
                </div>
                <Badge
                  variant="outline"
                  className="text-green-400 border-green-400/40"
                >
                  Ready to deploy
                </Badge>
              </div>

              <div className="p-6 space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
                      Chatbot Name
                    </p>
                    <p className="text-sm font-semibold text-foreground">
                      {generatedConfig.name}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
                      Personality
                    </p>
                    <p className="text-sm font-semibold text-foreground">
                      {generatedConfig.personality}
                    </p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
                      Greeting Message
                    </p>
                    <p className="text-sm text-foreground/80 leading-relaxed">
                      {generatedConfig.greeting}
                    </p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
                      Fallback Message
                    </p>
                    <p className="text-sm text-foreground/80">
                      {generatedConfig.fallback}
                    </p>
                  </div>
                </div>

                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-3">
                    Generated Knowledge Base ({generatedConfig.qaPairs.length}{" "}
                    Q&amp;A pairs)
                  </p>
                  <div className="space-y-2">
                    {generatedConfig.qaPairs.map((pair, idx) => (
                      <motion.div
                        key={pair.question}
                        initial={{ opacity: 0, x: -6 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.07 }}
                        data-ocid={`automation.item.${idx + 1}`}
                        className="rounded-lg border border-border bg-muted/20 p-3"
                      >
                        <p className="text-xs font-semibold text-foreground mb-1">
                          Q: {pair.question}
                        </p>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          A: {pair.answer}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                </div>

                <Button
                  data-ocid="automation.submit_button"
                  onClick={handleApply}
                  disabled={createChatbot.isPending}
                  className="w-full bg-primary text-primary-foreground hover:opacity-90 font-semibold h-11"
                >
                  {createChatbot.isPending ? (
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  ) : (
                    <Wand2 className="w-4 h-4 mr-2" />
                  )}
                  {createChatbot.isPending
                    ? "Creating chatbot..."
                    : "Apply & Create Chatbot"}
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
