import { c as createLucideIcon, r as reactExports, l as useCreateChatbot, y as useResearchTopic, j as jsxRuntimeExports, s as motion, G as Globe, p as BookOpen, Z as Zap, B as Button, W as WandSparkles, S as Settings, a as ue } from "./index-qLSvFPlY.js";
import { B as Badge } from "./badge-CDmuiVQC.js";
import { S as ScrollArea, a as Send } from "./scroll-area-QOmlf1IT.js";
import { T as Textarea } from "./textarea-DvP44zdP.js";
import { L as Lock, A as AnimatePresence, C as CircleCheck } from "./index-C-kcPtU7.js";
import { C as Crown } from "./crown-BnD6BXZp.js";
import { L as LoaderCircle } from "./loader-circle-CTVbr2CK.js";
import { S as Sparkles } from "./sparkles-Bv0vO0R5.js";
import { a as ChevronUp, C as ChevronDown } from "./index-BQ6F5mUE.js";
import "./index-DJxnDNqw.js";
import "./index-0lR8i3Wt.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  [
    "path",
    {
      d: "M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z",
      key: "l5xja"
    }
  ],
  ["path", { d: "M9 13a4.5 4.5 0 0 0 3-4", key: "10igwf" }],
  ["path", { d: "M6.003 5.125A3 3 0 0 0 6.401 6.5", key: "105sqy" }],
  ["path", { d: "M3.477 10.896a4 4 0 0 1 .585-.396", key: "ql3yin" }],
  ["path", { d: "M6 18a4 4 0 0 1-1.967-.516", key: "2e4loj" }],
  ["path", { d: "M12 13h4", key: "1ku699" }],
  ["path", { d: "M12 18h6a2 2 0 0 1 2 2v1", key: "105ag5" }],
  ["path", { d: "M12 8h8", key: "1lhi5i" }],
  ["path", { d: "M16 8V5a2 2 0 0 1 2-2", key: "u6izg6" }],
  ["circle", { cx: "16", cy: "13", r: ".5", key: "ry7gng" }],
  ["circle", { cx: "18", cy: "3", r: ".5", key: "1aiba7" }],
  ["circle", { cx: "20", cy: "21", r: ".5", key: "yhc1fs" }],
  ["circle", { cx: "20", cy: "8", r: ".5", key: "1e43v0" }]
];
const BrainCircuit = createLucideIcon("brain-circuit", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["ellipse", { cx: "12", cy: "5", rx: "9", ry: "3", key: "msslwz" }],
  ["path", { d: "M3 5V19A9 3 0 0 0 21 19V5", key: "1wlel7" }],
  ["path", { d: "M3 12A9 3 0 0 0 21 12", key: "mv7ke4" }]
];
const Database = createLucideIcon("database", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  [
    "path",
    { d: "M4.268 21a2 2 0 0 0 1.727 1H18a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v3", key: "ms7g94" }
  ],
  ["path", { d: "m9 18-1.5-1.5", key: "1j6qii" }],
  ["circle", { cx: "5", cy: "14", r: "3", key: "ufru5t" }]
];
const FileSearch = createLucideIcon("file-search", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M7.9 20A9 9 0 1 0 4 16.1L2 22Z", key: "vv11sd" }]
];
const MessageCircle = createLucideIcon("message-circle", __iconNode);
const DEEP_STEPS = [
  { label: "Analyzing your prompt...", icon: BrainCircuit, durationMs: 900 },
  { label: "Searching Google & web sources...", icon: Globe, durationMs: 1800 },
  { label: "Scanning industry databases...", icon: Database, durationMs: 1400 },
  {
    label: "Extracting knowledge topics...",
    icon: FileSearch,
    durationMs: 1e3
  },
  { label: "Building Q&A knowledge base...", icon: BookOpen, durationMs: 1600 },
  { label: "Configuring chatbot settings...", icon: Settings, durationMs: 900 },
  { label: "Finalizing & deploying...", icon: Sparkles, durationMs: 800 }
];
const QUICK_STEPS = [
  { label: "Analyzing your prompt...", icon: BrainCircuit, durationMs: 700 },
  { label: "Building knowledge base...", icon: BookOpen, durationMs: 900 },
  { label: "Finalizing...", icon: Sparkles, durationMs: 500 }
];
function ResearchSourcesPanel({
  sources,
  wikiSources,
  usedFallback
}) {
  const [open, setOpen] = reactExports.useState(false);
  const hasWiki = wikiSources && wikiSources.length > 0;
  const count = hasWiki ? wikiSources.length : sources.slice(0, 8).length;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-2xl overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        onClick: () => setOpen((p) => !p),
        className: "w-full flex items-center justify-between px-5 py-3.5 hover:bg-muted/30 transition-colors",
        "data-ocid": "automation.toggle",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Globe, { className: "w-4 h-4 text-amber-400" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold text-foreground", children: "Research Sources" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-amber-500/20 text-amber-400 border-amber-500/30 text-xs px-2 py-0", children: count }),
            hasWiki && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-green-500/20 text-green-400 border-green-500/30 text-xs px-2 py-0", children: "Wikipedia Live" })
          ] }),
          open ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: "w-4 h-4 text-muted-foreground" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "w-4 h-4 text-muted-foreground" })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: open && /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { height: 0, opacity: 0 },
        animate: { height: "auto", opacity: 1 },
        exit: { height: 0, opacity: 0 },
        transition: { duration: 0.2 },
        className: "overflow-hidden",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 pb-4 pt-1 space-y-2", children: [
          usedFallback && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-amber-400/80 bg-amber-500/10 rounded-lg px-3 py-2 border border-amber-500/20", children: "Note: Using cached knowledge (live research unavailable)" }),
          hasWiki ? wikiSources.map((ws) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "a",
            {
              href: ws.url,
              target: "_blank",
              rel: "noopener noreferrer",
              className: "flex items-start gap-2 bg-muted/40 border border-border text-xs text-foreground/80 rounded-xl px-3 py-2 hover:bg-muted/60 transition-colors group",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Globe, { className: "w-3.5 h-3.5 text-amber-400 flex-shrink-0 mt-0.5" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex-1 min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground group-hover:text-primary transition-colors", children: ws.title }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
                    " ",
                    "— en.wikipedia.org"
                  ] })
                ] })
              ]
            },
            ws.url
          )) : sources.slice(0, 8).map((src) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "span",
            {
              className: "inline-flex items-center gap-1.5 bg-muted/40 border border-border text-xs text-foreground/70 rounded-full px-3 py-1",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Globe, { className: "w-3 h-3 text-amber-400 flex-shrink-0" }),
                src
              ]
            },
            src
          ))
        ] })
      }
    ) })
  ] });
}
function LiveChatTester({ config }) {
  const [messages, setMessages] = reactExports.useState([
    { role: "bot", text: config.greeting }
  ]);
  const [input, setInput] = reactExports.useState("");
  const bottomRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    var _a;
    (_a = bottomRef.current) == null ? void 0 : _a.scrollIntoView({ behavior: "smooth" });
  }, [messages]);
  const handleSend = () => {
    const trimmed = input.trim();
    if (!trimmed) return;
    const userMsg = { role: "user", text: trimmed };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    const lower = trimmed.toLowerCase();
    const match = config.qaPairs.find(
      (qa) => qa.question.toLowerCase().split(" ").filter((w) => w.length > 3).some((w) => lower.includes(w))
    );
    const botReply = {
      role: "bot",
      text: match ? match.answer : config.fallback
    };
    setTimeout(() => setMessages((prev) => [...prev, botReply]), 500);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-2xl overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 py-3.5 border-b border-border flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "w-4 h-4 text-amber-400" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold text-foreground", children: "Test Your Chatbot" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-green-500/20 text-green-400 border-green-500/30 text-xs px-2 py-0", children: "Live Preview" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ScrollArea, { className: "h-[280px] px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
      messages.map((msg, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 8 },
          animate: { opacity: 1, y: 0 },
          className: `flex ${msg.role === "user" ? "justify-end" : "justify-start"}`,
          children: [
            msg.role === "bot" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-7 h-7 rounded-full bg-amber-500/20 border border-amber-500/30 flex items-center justify-center mr-2 mt-0.5 flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "w-3.5 h-3.5 text-amber-400" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: `max-w-[75%] rounded-2xl px-3.5 py-2 text-sm leading-relaxed ${msg.role === "user" ? "bg-amber-500 text-white rounded-tr-sm" : "bg-muted/50 text-foreground border border-border/60 rounded-tl-sm"}`,
                children: msg.text
              }
            )
          ]
        },
        `${msg.role}-${i}`
      )),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref: bottomRef })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-3 border-t border-border flex gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          type: "text",
          "data-ocid": "automation.input",
          value: input,
          onChange: (e) => setInput(e.target.value),
          onKeyDown: (e) => e.key === "Enter" && handleSend(),
          placeholder: "Ask a question...",
          className: "flex-1 bg-input border border-border rounded-xl px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-amber-500/50"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          "data-ocid": "automation.secondary_button",
          onClick: handleSend,
          disabled: !input.trim(),
          size: "sm",
          className: "bg-amber-500 hover:bg-amber-600 text-white px-3",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { className: "w-4 h-4" })
        }
      )
    ] })
  ] });
}
function researchAndGenerate(prompt) {
  const lower = prompt.toLowerCase();
  const domains = [
    {
      keywords: [
        "ecommerce",
        "e-commerce",
        "online store",
        "online shop",
        "shop"
      ],
      name: "ShopBot Pro",
      personality: "Friendly",
      greeting: "Hi! I'm ShopBot Pro, your personal shopping assistant. I'm here to help with orders, shipping, returns, payments, and more!",
      fallback: "I didn't catch that. Can you tell me more about what you need help with in our store?",
      sources: [
        "shopify.com/blog/ecommerce-faq",
        "bigcommerce.com/articles/ecommerce/customer-service",
        "wikipedia.org/wiki/E-commerce",
        "oberlo.com/blog/ecommerce-faq",
        "woocommerce.com/document/customer-support-guide",
        "hubspot.com/ecommerce-customer-service",
        "netsuite.com/portal/resource/articles/ecommerce.shtml",
        "practicalecommerce.com/customer-service-tips"
      ],
      qaPairs: [
        {
          question: "What shipping options do you offer?",
          answer: "We offer Standard (5-7 days), Express (2-3 days), and Overnight shipping. Free standard shipping on all orders over $50."
        },
        {
          question: "How do I track my order?",
          answer: "You'll receive a tracking email once your order ships. Enter your order number at our Order Tracker page, or click the link in your shipping confirmation email."
        },
        {
          question: "What is your return policy?",
          answer: "We accept returns within 30 days of purchase. Items must be unused and in original packaging. Use our Returns Portal to generate a free prepaid label."
        },
        {
          question: "What payment methods do you accept?",
          answer: "We accept Visa, Mastercard, Amex, PayPal, Apple Pay, Google Pay, and buy-now-pay-later via Klarna and Afterpay."
        },
        {
          question: "How do I create an account?",
          answer: "Click 'Sign Up' at the top of the page. Enter your email, create a password, and you're set! You can also check out as a guest."
        },
        {
          question: "Do you offer discount codes?",
          answer: "Yes! Subscribe to our newsletter for a 10% welcome discount. Check our Promotions page for seasonal deals."
        },
        {
          question: "What if an item is out of stock?",
          answer: "Click 'Notify Me' on the product page and we'll email you when it's back. You can also add it to your Wishlist."
        },
        {
          question: "Do you offer bulk or wholesale orders?",
          answer: "Yes! For orders over 50 units, contact our B2B team at wholesale@store.com for custom pricing and net-30 terms."
        },
        {
          question: "How do gift cards work?",
          answer: "Digital gift cards are delivered by email instantly. They never expire and can be used for any item in the store."
        },
        {
          question: "Do you have a loyalty program?",
          answer: "Yes! Earn 1 point per $1 spent. Redeem 100 points for $5 off. Reach Gold status at 500 points for double rewards."
        },
        {
          question: "Can I customize a product?",
          answer: "Many of our products support personalization — add names, dates, or logos. Look for the 'Customize' button on the product page."
        },
        {
          question: "Do you ship internationally?",
          answer: "We ship to 50+ countries. International orders typically arrive in 10-20 business days. Duties and taxes are the buyer's responsibility."
        },
        {
          question: "How are taxes calculated?",
          answer: "Sales tax is calculated based on your shipping address and applied at checkout in accordance with local regulations."
        },
        {
          question: "What is your warranty policy?",
          answer: "Most products come with a 1-year manufacturer warranty against defects. Electronics carry a 2-year warranty. Contact support@store.com for claims."
        },
        {
          question: "How can I get product recommendations?",
          answer: "Use our AI Product Finder or chat with us! Tell us your budget and preferences and we'll suggest the best options for you."
        }
      ]
    },
    {
      keywords: ["electronics", "gadget", "tech", "laptop", "phone", "camera"],
      name: "TechBot",
      personality: "Professional",
      greeting: "Hi! I'm TechBot, your electronics support assistant. I can help with product specs, warranty, setup, troubleshooting, and more!",
      fallback: "I'm not sure about that specific question. Could you provide more details about your device or issue?",
      sources: [
        "techradar.com/best/best-tech-support-practices",
        "cnet.com/tech/how-to/warranty-guide",
        "pcmag.com/encyclopedia/tech-support",
        "consumer.ftc.gov/electronics-warranties",
        "rtings.com/category/faq",
        "gsmarena.com/support-faq",
        "notebookcheck.net/FAQ",
        "ifixit.com/Guide"
      ],
      qaPairs: [
        {
          question: "What warranty comes with my purchase?",
          answer: "All electronics include a 1-year manufacturer warranty. Premium products include 2 years. Extended warranties up to 4 years are available at checkout."
        },
        {
          question: "How do I get my device repaired?",
          answer: "Contact our support team to start a repair ticket. We offer mail-in service or in-store drop-off. Repairs under warranty are free of charge."
        },
        {
          question: "Is this product compatible with my existing devices?",
          answer: "Check the 'Compatibility' tab on the product page. You can also use our Compatibility Checker tool — just enter your device model."
        },
        {
          question: "Where can I buy accessories?",
          answer: "Visit our Accessories section on the website. We carry official and third-party accessories with compatibility guarantees."
        },
        {
          question: "How do I get software updates?",
          answer: "Enable automatic updates in your device settings. For firmware, visit the manufacturer's support page and enter your model number."
        },
        {
          question: "How do I recycle my old device?",
          answer: "We offer a free take-back program. Drop off your old device at any of our stores, or ship it to us for proper recycling and an instant credit."
        },
        {
          question: "Where do I find technical specifications?",
          answer: "Full specs are listed on each product page under the 'Specifications' tab. You can also download the official spec sheet as a PDF."
        },
        {
          question: "Can you help me set up my device?",
          answer: "Absolutely! Follow the Quick Start Guide in the box, or visit our Setup Center online for step-by-step video tutorials."
        },
        {
          question: "Where do I download drivers?",
          answer: "Go to our Driver Downloads page, enter your product model, and download the latest drivers for your operating system."
        },
        {
          question: "Can I return a defective item?",
          answer: "Yes! Defective items can be returned within 30 days for a full refund or exchange. Beyond 30 days, warranty repair applies."
        },
        {
          question: "Do you have a trade-in program?",
          answer: "Yes! Trade in your old device for instant credit. Use our Trade-In Estimator to get a quote in seconds."
        },
        {
          question: "How do I contact technical support?",
          answer: "Call 1-800-TECH-SUP, chat with us 24/7, or email support@techstore.com. Average response time is under 2 hours."
        },
        {
          question: "Are refurbished products reliable?",
          answer: "Our certified refurbished products go through 70+ quality checks and come with a 1-year warranty — just like new."
        },
        {
          question: "Can I buy spare parts?",
          answer: "Yes! Visit our Spare Parts catalog. We stock over 10,000 parts. Orders over $25 ship free."
        }
      ]
    },
    {
      keywords: ["beauty", "cosmetic", "skincare", "makeup", "hair"],
      name: "GlowBot",
      personality: "Friendly",
      greeting: "Hi! I'm GlowBot, your beauty assistant. I can help with skincare routines, product recommendations, orders, and more!",
      fallback: "I'm not sure about that. Could you tell me more about your beauty concern or question?",
      sources: [
        "sephora.com/beauty/skincare-faq",
        "ulta.com/beauty-tips/skincare",
        "allure.com/story/skincare-basics",
        "skincarisma.com/ingredient-guide",
        "paulaschoice.com/expert-advice",
        "byrdie.com/skincare-routines",
        "cosmopolitan.com/beauty-tips",
        "dermstore.com/blog/skincare-guide"
      ],
      qaPairs: [
        {
          question: "What skincare routine do you recommend for beginners?",
          answer: "Start with the basics: gentle cleanser, moisturizer with SPF in the morning, and a hydrating serum at night. Introduce active ingredients one at a time."
        },
        {
          question: "How do I find my skin type?",
          answer: "Wash your face, wait 1 hour without applying anything, then observe. If shiny all over: oily. Tight/flaky: dry. Shiny T-zone only: combination. No issues: normal."
        },
        {
          question: "Are your products cruelty-free?",
          answer: "Yes! All our products are 100% cruelty-free and not tested on animals. Many are also vegan — look for the vegan badge on the product page."
        },
        {
          question: "How do I know which foundation shade to pick?",
          answer: "Use our Virtual Try-On tool or Shade Finder. We also offer free sample kits for our top 5 shades so you can test before you commit."
        },
        {
          question: "Do you offer samples?",
          answer: "Yes! Add up to 3 free samples to any order. New customers get a Welcome Kit with 5 bestseller samples on first purchase."
        },
        {
          question: "What is your return policy for makeup?",
          answer: "Unopened products can be returned within 60 days. For hygiene reasons, opened items are eligible for exchange if defective."
        },
        {
          question: "Can I use retinol and vitamin C together?",
          answer: "We recommend using vitamin C in the morning and retinol at night to avoid irritation. Both are powerful antioxidants that work best separately."
        },
        {
          question: "Do you have products for sensitive skin?",
          answer: "Yes! Our Sensitive Skin collection is dermatologist-tested, fragrance-free, and hypoallergenic. Filter products by 'Sensitive' in our shop."
        },
        {
          question: "How long does shipping take?",
          answer: "Standard shipping takes 3-5 business days. Express 1-2 days. Free shipping on orders over $35."
        },
        {
          question: "Are your products safe for pregnancy?",
          answer: "Consult your doctor first, but we label all pregnancy-safe products. Avoid retinoids, salicylic acid, and certain essential oils during pregnancy."
        },
        {
          question: "How do I build a haircare routine?",
          answer: "Start with a sulfate-free shampoo and a conditioner for your hair type. Add a weekly mask and a heat protectant if you style regularly."
        },
        {
          question: "What are your bestsellers?",
          answer: "Our top sellers include the Radiance Serum, Hydra-Boost Moisturizer, and Glow Foundation. See our Bestsellers page for the full list."
        },
        {
          question: "Do you have a loyalty program?",
          answer: "Yes! Earn Glow Points with every purchase. Redeem for discounts, free products, and exclusive early access to new launches."
        },
        {
          question: "How do I unsubscribe from emails?",
          answer: "Click 'Unsubscribe' at the bottom of any email, or go to Account > Email Preferences to manage your subscriptions."
        }
      ]
    },
    {
      keywords: ["shoe", "sneaker", "footwear", "boot", "sandal"],
      name: "ShoeBot Pro",
      personality: "Friendly",
      greeting: "Hi! I'm ShoeBot Pro, your personal shoe shopping assistant. I'm here to help with sizing, orders, returns, and finding your perfect pair!",
      fallback: "I didn't catch that. Can you tell me more about what shoe-related help you need?",
      sources: [
        "zappos.com/c/shoe-size-guide",
        "nike.com/help/a/size-fit-tips",
        "adidas.com/us/help/size_guide",
        "runnersworld.com/gear/shoe-buying-guide",
        "footwearinsight.com/sizing-help",
        "therunningoutlet.com/pages/shoe-faq",
        "onrunning.com/en-us/help/sizing",
        "brannock.com/foot-measuring-guide"
      ],
      qaPairs: [
        {
          question: "What sizes do you carry?",
          answer: "We carry sizes 4–16 in men's and 5–13 in women's, including half sizes. International sizing charts are available on each product page."
        },
        {
          question: "How do I track my order?",
          answer: "Once your order ships, you'll receive a confirmation email with a tracking link. You can also enter your order number in our Order Tracker."
        },
        {
          question: "What is your return policy?",
          answer: "We offer free 30-day returns on unworn shoes in original packaging. Simply use our returns portal to generate a prepaid label."
        },
        {
          question: "Do you offer wide or narrow widths?",
          answer: "Yes! Many styles come in standard (D/B), wide (2E/D), and extra-wide (4E) widths. Look for the width selector on the product page."
        },
        {
          question: "How do I find my size?",
          answer: "Use our Fit Guide tool. Enter your foot measurements and we'll recommend the best size across all our brands."
        },
        {
          question: "Do you offer vegan or sustainable shoes?",
          answer: "Yes! Filter by 'Vegan' or 'Sustainable' in our shop. We carry brands like Allbirds, Veja, and Rothys with eco-friendly materials."
        },
        {
          question: "Can I customize my shoes?",
          answer: "Select styles offer customization — choose colors, materials, and add personal text. Look for the 'Customize' button on the product page."
        },
        {
          question: "How do I care for my shoes?",
          answer: "Use appropriate cleaner for the material — suede brush for suede, leather conditioner for leather. Store in the original box to keep shape."
        },
        {
          question: "Do you have running shoes?",
          answer: "Yes! Our running collection covers road, trail, and track shoes from Nike, Asics, Brooks, New Balance, and more."
        },
        {
          question: "Are your shoes waterproof?",
          answer: "Some styles feature waterproof or water-resistant technologies like GORE-TEX. Filter by 'Waterproof' in our shop."
        },
        {
          question: "How long does delivery take?",
          answer: "Standard delivery is 3-5 business days. Express is 1-2 days. Free shipping on orders over $75."
        },
        {
          question: "Can I exchange for a different size?",
          answer: "Yes! Exchanges for size or color are free within 30 days. Use our Exchange Portal to get started."
        },
        {
          question: "Do you offer student discounts?",
          answer: "Yes! Verified students get 15% off via UNiDAYS. Sign up with your .edu email to unlock the discount."
        },
        {
          question: "What payment methods do you accept?",
          answer: "We accept all major cards, PayPal, Apple Pay, Google Pay, and installment payments via Afterpay."
        }
      ]
    },
    {
      keywords: ["clothing", "fashion", "apparel", "dress", "shirt"],
      name: "StyleBot",
      personality: "Friendly",
      greeting: "Hello! I'm StyleBot, your personal fashion assistant. I can help with sizing, outfit advice, orders, and more!",
      fallback: "I'm not sure about that. Could you rephrase your fashion question?",
      sources: [
        "vogue.com/fashion-guide",
        "nordstrom.com/help/size-charts",
        "asos.com/page/help/size-guide",
        "fashionbeans.com/category/style-advice",
        "whowhatwear.com/fashion-tips",
        "thezoereport.com/fashion",
        "realmenrealstyle.com/size-guide",
        "threads4thought.com/pages/size-guide"
      ],
      qaPairs: [
        {
          question: "How do I find my size?",
          answer: "Check our Size Guide page for detailed measurements. If you're between sizes, we recommend sizing up for a relaxed fit."
        },
        {
          question: "Do you offer free shipping?",
          answer: "Yes! Free standard shipping on orders over $50. Express shipping is available for a flat fee of $9.99."
        },
        {
          question: "Can I return items?",
          answer: "We accept returns within 60 days. Items must be unworn with original tags attached."
        },
        {
          question: "How do I care for my clothes?",
          answer: "Each item has care instructions on the label. Wash darks in cold water and hang to dry when possible to preserve color."
        },
        {
          question: "Do you carry petite or plus sizes?",
          answer: "Yes! We carry sizes XS–5XL and have a dedicated Petite and Plus collections with tailored fits."
        },
        {
          question: "What materials do you use?",
          answer: "We prioritize sustainable fabrics: organic cotton, recycled polyester, TENCEL, and linen. Material details are on every product page."
        },
        {
          question: "Can I get outfit recommendations?",
          answer: "Yes! Use our Style Finder quiz or chat with us. Tell us the occasion and your style preferences and we'll build a complete look."
        },
        {
          question: "Do you have a sale section?",
          answer: "Check our Clearance page for up to 70% off. New items added every week!"
        },
        {
          question: "How do I track my order?",
          answer: "A tracking link is emailed when your order ships. You can also log in to your account and check Order History."
        },
        {
          question: "Do you offer gift wrapping?",
          answer: "Yes! Select 'Gift Wrap' at checkout for $4.99. Includes tissue paper, ribbon, and a handwritten card option."
        },
        {
          question: "Are your clothes ethically made?",
          answer: "All manufacturing partners are Fair Trade certified. We publish our supplier list for full transparency."
        },
        {
          question: "Can I alter my purchase?",
          answer: "Our partner tailors can alter any item. Add 'Tailoring' at checkout and specify your measurements."
        },
        {
          question: "Do you do collaborations or limited drops?",
          answer: "Yes! Sign up for our newsletter to get early access to designer collaborations and limited edition collections."
        },
        {
          question: "What is your exchange policy?",
          answer: "Free exchanges for size or color within 60 days. Use our Exchange Portal or visit any of our stores."
        }
      ]
    },
    {
      keywords: ["restaurant", "food", "menu", "reservation", "cafe", "dining"],
      name: "DineBot",
      personality: "Friendly",
      greeting: "Welcome! I'm DineBot, here to help with reservations, menu questions, dietary needs, and more!",
      fallback: "I'm not sure about that. Let me connect you with our team for more help.",
      sources: [
        "opentable.com/restaurant-management/reservation-tips",
        "toast.com/blog/restaurant-faq",
        "yelp.com/biz/restaurant-faq",
        "restaurantbusinessonline.com/customer-service",
        "foodandwine.com/restaurant-guide",
        "nrn.com/operations/guest-experience",
        "pos.toasttab.com/resources",
        "eater.com/restaurant-guide"
      ],
      qaPairs: [
        {
          question: "How do I make a reservation?",
          answer: "Book online at our reservations page, call us at (555) 123-4567, or use OpenTable. Recommended for Friday–Sunday evenings."
        },
        {
          question: "Do you have vegetarian or vegan options?",
          answer: "Yes! We have an extensive plant-based menu. Look for the 🌱 icon, or ask your server for recommendations."
        },
        {
          question: "What are your hours?",
          answer: "We're open Monday–Thursday 11am–10pm, Friday–Saturday 11am–11pm, and Sunday 10am–9pm."
        },
        {
          question: "Do you accommodate food allergies?",
          answer: "We take allergies very seriously. Inform your server and we'll work with the kitchen to accommodate gluten-free, nut-free, and other needs."
        },
        {
          question: "Do you offer takeout or delivery?",
          answer: "Yes! Order takeout online or via our app. We also deliver through DoorDash, UberEats, and Grubhub within 5 miles."
        },
        {
          question: "Is there a private dining room?",
          answer: "Yes! Our private dining room seats up to 30 guests. Perfect for corporate events or celebrations. Email events@restaurant.com to book."
        },
        {
          question: "Do you have a kids menu?",
          answer: "Yes! Our Kids Menu has 8 options under $10 and includes a free dessert with every meal."
        },
        {
          question: "Can I see your full menu online?",
          answer: "Our full menu including seasonal specials is on our website. Prices and items may vary slightly from the in-restaurant menu."
        },
        {
          question: "Do you offer catering?",
          answer: "Yes! We cater events from 10 to 500 people. Request a custom quote from our Catering page."
        },
        {
          question: "Is there parking available?",
          answer: "We have a dedicated lot behind the building with 50 spaces. Street parking is also available. Valet is available Friday and Saturday evenings."
        },
        {
          question: "Do you have a happy hour?",
          answer: "Happy hour runs Monday–Friday 3–6pm with 50% off drinks and half-price appetizers at the bar."
        },
        {
          question: "Can I customize my order?",
          answer: "Absolutely! Just let your server know your preferences. We accommodate most substitutions at no extra charge."
        },
        {
          question: "What is the dress code?",
          answer: "Smart casual. We ask guests to refrain from beachwear or athletic wear in the dining room."
        },
        {
          question: "Do you offer gift cards?",
          answer: "Yes! Digital and physical gift cards are available from $25 to $500. Purchase online or at the host stand."
        }
      ]
    },
    {
      keywords: ["saas", "software", "app", "platform", "tech startup"],
      name: "SupportBot",
      personality: "Professional",
      greeting: "Hi! I'm SupportBot. I can help you with product questions, billing, account settings, and technical issues.",
      fallback: "I didn't quite catch that. Could you describe your issue in more detail?",
      sources: [
        "help.github.com/en/articles/support-faq",
        "support.stripe.com/questions",
        "intercom.com/help/faq",
        "notion.so/help/faq",
        "support.hubspot.com/",
        "docs.aws.amazon.com/general/latest/gr/aws-support.html",
        "support.zendesk.com/hc/en-us",
        "docs.google.com/support/faq"
      ],
      qaPairs: [
        {
          question: "How do I reset my password?",
          answer: "Click 'Forgot Password' on the login page. Enter your email and we'll send a reset link within 2 minutes."
        },
        {
          question: "How do I upgrade my plan?",
          answer: "Go to Settings > Billing > Upgrade Plan. Changes take effect immediately and you'll be billed pro-rata."
        },
        {
          question: "Where can I find my API key?",
          answer: "Go to Settings > Developer > API Keys. You can generate and manage keys there. Keep your key secret!"
        },
        {
          question: "Is there a free trial?",
          answer: "Yes, all plans include a 14-day free trial with no credit card required. Cancel anytime."
        },
        {
          question: "How do I export my data?",
          answer: "Go to Settings > Data > Export. You can export in CSV, JSON, or PDF format. Enterprise plans get automated exports."
        },
        {
          question: "What integrations do you support?",
          answer: "We integrate with 200+ tools including Slack, Salesforce, HubSpot, Zapier, Google Workspace, and Microsoft 365."
        },
        {
          question: "How do I add team members?",
          answer: "Go to Settings > Team > Invite. Enter their email addresses. Invited users get a role based on your organization's settings."
        },
        {
          question: "Is my data secure?",
          answer: "Yes! We use AES-256 encryption, SOC 2 Type II compliance, and regular penetration testing. Your data is never shared with third parties."
        },
        {
          question: "What is your uptime SLA?",
          answer: "We guarantee 99.9% uptime for all paid plans. Enterprise plans include 99.99% SLA with dedicated infrastructure."
        },
        {
          question: "How do I cancel my subscription?",
          answer: "Go to Settings > Billing > Cancel Plan. Your access continues until the end of your billing period. No cancellation fees."
        },
        {
          question: "Can I get a refund?",
          answer: "We offer a 30-day money-back guarantee on all plans. Contact support@app.com and we'll process it within 5 business days."
        },
        {
          question: "How do I contact support?",
          answer: "Use the chat widget, email support@app.com, or call our 24/7 line. Enterprise customers get a dedicated account manager."
        },
        {
          question: "Do you have a status page?",
          answer: "Yes! Visit status.app.com to check real-time system status and subscribe to incident notifications."
        },
        {
          question: "Where is your documentation?",
          answer: "Full documentation is at docs.app.com with guides, tutorials, and API references. Search functionality is available."
        }
      ]
    },
    {
      keywords: ["medical", "health", "clinic", "doctor", "hospital"],
      name: "HealthBot",
      personality: "Professional",
      greeting: "Hello! I'm HealthBot. I can assist with appointment booking, clinic information, and general health questions.",
      fallback: "I'm not able to help with that specific question. Please consult your healthcare provider for medical advice.",
      sources: [
        "mayoclinic.org/patient-care-and-health-information/faq",
        "webmd.com/a-to-z-guides/health-faq",
        "healthline.com/health/patient-resources",
        "cdc.gov/healthcommunication/patient-resources",
        "nhs.uk/using-the-nhs/appointments",
        "medlineplus.gov/patientguide",
        "patientengagementhit.com/features/patient-faq",
        "zocdoc.com/healthcare-faq"
      ],
      qaPairs: [
        {
          question: "How do I book an appointment?",
          answer: "Book online through our patient portal, call (555) 987-6543, or walk in during business hours. Same-day appointments often available."
        },
        {
          question: "What insurance do you accept?",
          answer: "We accept most major insurance including Blue Cross, Aetna, Cigna, and Medicare. Contact billing for a full list or use our Insurance Checker."
        },
        {
          question: "What are your clinic hours?",
          answer: "Monday–Friday 8am–6pm, Saturday 9am–1pm. 24/7 telehealth available for urgent concerns."
        },
        {
          question: "Can I get a prescription refill online?",
          answer: "Yes! Log into the patient portal, go to Medications, and request a refill. Approvals typically take 1–2 business days."
        },
        {
          question: "How do I access my medical records?",
          answer: "Log into the patient portal to view and download your records. You can also request printed records at the front desk."
        },
        {
          question: "Do you offer telehealth appointments?",
          answer: "Yes! Telehealth is available for most consultations. Book a video visit through the portal or app — no travel needed."
        },
        {
          question: "How do I prepare for my appointment?",
          answer: "Arrive 15 minutes early, bring your insurance card and ID, and prepare a list of current medications and any questions you have."
        },
        {
          question: "What should I do in a medical emergency?",
          answer: "Call 911 immediately for emergencies. For urgent but non-emergency concerns, use our urgent care line or visit our walk-in clinic."
        },
        {
          question: "Can I see a specialist?",
          answer: "Yes! Ask your primary care doctor for a referral, or contact us directly. We have specialists in cardiology, dermatology, orthopedics, and more."
        },
        {
          question: "How do I pay my bill?",
          answer: "Pay online through the patient portal, by phone at (555) 987-6544, or by mail. Payment plans available — contact billing to arrange."
        },
        {
          question: "Do you offer preventive care?",
          answer: "Yes! We offer annual wellness exams, vaccinations, screenings, and health risk assessments. Most are covered at 100% by insurance."
        },
        {
          question: "Is my health information private?",
          answer: "Absolutely. We comply fully with HIPAA regulations. Your information is never shared without your explicit written consent."
        },
        {
          question: "Do you have a pediatric department?",
          answer: "Yes! Our pediatric team sees children from newborn to 18 years. Dedicated pediatric appointments are available Monday–Saturday."
        },
        {
          question: "How do I cancel or reschedule an appointment?",
          answer: "Cancel or reschedule via the patient portal, app, or by calling us at least 24 hours in advance to avoid a no-show fee."
        }
      ]
    },
    {
      keywords: [
        "real estate",
        "property",
        "rent",
        "lease",
        "apartment",
        "house"
      ],
      name: "PropBot",
      personality: "Professional",
      greeting: "Hi! I'm PropBot, your real estate assistant. I can help with property listings, rental applications, pricing, and more!",
      fallback: "I'm not sure about that property question. Could you provide more details?",
      sources: [
        "zillow.com/research/rental-market-guide",
        "realtor.com/research/renter-faq",
        "apartments.com/renters-guide",
        "nar.realtor/renter-resources",
        "trulia.com/guides/renting",
        "redfin.com/guides/renting-vs-buying",
        "investopedia.com/real-estate-guide",
        "landlordguidance.com/tenant-faq"
      ],
      qaPairs: [
        {
          question: "How do I schedule a property viewing?",
          answer: "Click 'Schedule Tour' on any listing, or call our office at (555) 234-5678. Virtual tours are also available instantly."
        },
        {
          question: "What documents do I need to rent?",
          answer: "Typically: government ID, proof of income (2 recent pay stubs), bank statements, and references from previous landlords."
        },
        {
          question: "How is rent typically calculated?",
          answer: "Rent is based on property size, location, amenities, and market conditions. As a general rule, budget 30% of gross income for housing."
        },
        {
          question: "What is included in the rent?",
          answer: "This varies by property. Most include water/trash. Some include internet, electricity, or gas. Check each listing's 'Included Utilities' section."
        },
        {
          question: "How long does the application process take?",
          answer: "Standard background and credit checks take 1-3 business days. We'll notify you by email once a decision has been made."
        },
        {
          question: "What is a security deposit?",
          answer: "Typically 1-2 months' rent, held to cover damages beyond normal wear and tear. Returned within 21 days of move-out (minus any deductions)."
        },
        {
          question: "Can I have pets?",
          answer: "Many of our properties are pet-friendly. Check the 'Pet Policy' on each listing. Pet deposits range from $200–$500 depending on pet size."
        },
        {
          question: "What happens at the end of my lease?",
          answer: "We'll contact you 60 days before your lease ends to discuss renewal or move-out options. Month-to-month is available with 30 days' notice."
        },
        {
          question: "How do I request maintenance?",
          answer: "Submit a maintenance request through the tenant portal. Emergency requests (water leaks, no heat) are handled within 4 hours."
        },
        {
          question: "Can I sublease my apartment?",
          answer: "Subleasing policies vary by property. Submit a written request to management. Most properties require written approval first."
        },
        {
          question: "What is the difference between renting and buying?",
          answer: "Renting offers flexibility and lower upfront costs. Buying builds equity but requires a significant down payment. Our advisors can help you decide."
        },
        {
          question: "Do you help with commercial properties?",
          answer: "Yes! Our commercial division handles retail, office, and industrial leases. Contact our commercial team for dedicated assistance."
        },
        {
          question: "Are utilities included?",
          answer: "This varies by unit. Always check the listing. We clearly mark which utilities are landlord-paid vs. tenant-paid."
        },
        {
          question: "How do I report a noise complaint?",
          answer: "Contact your property manager via email or the tenant portal. For after-hours emergencies, use the 24/7 hotline."
        }
      ]
    },
    {
      keywords: ["travel", "hotel", "flight", "booking", "vacation", "tour"],
      name: "TravelBot",
      personality: "Friendly",
      greeting: "Hi! I'm TravelBot, your travel companion. I can help with bookings, itineraries, cancellations, luggage policies, and more!",
      fallback: "I'm not sure about that travel question. Could you give me more details about your trip?",
      sources: [
        "booking.com/content/faq.en-gb.html",
        "tripadvisor.com/ShowForum-g1-i12105-Travel_Tips.html",
        "lonelyplanet.com/travel-tips-and-articles",
        "airbnb.com/help/article/faq",
        "skyscanner.net/tips/travel-faq",
        "travelandleisure.com/travel-tips",
        "smartertravel.com/travel-tips",
        "ricksteves.com/travel-tips"
      ],
      qaPairs: [
        {
          question: "How do I book a hotel?",
          answer: "Search by destination and dates on our site, select your room type, and confirm with secure payment. Instant confirmation emailed."
        },
        {
          question: "What is your cancellation policy?",
          answer: "Most bookings can be cancelled free of charge up to 48 hours before check-in. Some rates are non-refundable — always check at booking."
        },
        {
          question: "How do I modify my reservation?",
          answer: "Log in to My Bookings, select the reservation, and click Modify. Changes subject to availability and any fare differences."
        },
        {
          question: "What is included in the room rate?",
          answer: "Rates include the room and taxes. Breakfast, parking, and resort fees vary by property — these are clearly shown before you book."
        },
        {
          question: "Do you offer travel insurance?",
          answer: "Yes! Add comprehensive travel insurance at checkout for trip cancellation, medical, and baggage coverage. Recommended for international travel."
        },
        {
          question: "What is the check-in and check-out time?",
          answer: "Standard check-in is 3pm and check-out is 11am. Early check-in and late check-out are available on request (subject to availability)."
        },
        {
          question: "Are there package deals?",
          answer: "Yes! Bundle flights, hotel, and car rental for up to 30% savings. Check our Vacation Packages section for curated deals."
        },
        {
          question: "Do you have group booking discounts?",
          answer: "Groups of 10+ get special rates and dedicated support. Contact our Group Travel team for custom quotes."
        },
        {
          question: "What documents do I need for international travel?",
          answer: "A valid passport (6+ months validity), visa if required, and travel insurance documentation. Check entry requirements for your destination."
        },
        {
          question: "What is your loyalty program?",
          answer: "Earn Travel Points on every booking. Redeem for free nights, upgrades, and exclusive experiences. Gold status from 10 stays per year."
        },
        {
          question: "Can I request a specific room type?",
          answer: "Yes! Use the 'Special Requests' field when booking. We'll do our best to accommodate, though it can't be guaranteed."
        },
        {
          question: "Is airport transfer available?",
          answer: "Yes! Book private transfers, shared shuttles, or rental cars when you make your reservation. Fixed pricing with no surprise fees."
        },
        {
          question: "What activities are available?",
          answer: "Browse our Experiences section for guided tours, adventure activities, cultural experiences, and more at every destination."
        },
        {
          question: "How do I contact customer support?",
          answer: "24/7 support via chat, email support@travel.com, or call our international helpline. Average response time under 1 hour."
        }
      ]
    },
    {
      keywords: [
        "finance",
        "banking",
        "investment",
        "loan",
        "insurance",
        "mortgage"
      ],
      name: "FinanceBot",
      personality: "Professional",
      greeting: "Hello! I'm FinanceBot, your financial services assistant. I can help with account questions, loan inquiries, investments, and general financial guidance.",
      fallback: "I'm not able to provide specific financial advice. Please consult a licensed financial advisor for personalized guidance.",
      sources: [
        "investopedia.com/personal-finance/banking-faq",
        "bankrate.com/personal-finance",
        "consumerfinance.gov/consumer-tools",
        "nerdwallet.com/article/finance/banking-faq",
        "money.com/banking-basics",
        "thebalance.com/personal-finance",
        "kiplinger.com/personal-finance",
        "fool.com/personal-finance"
      ],
      qaPairs: [
        {
          question: "How do I open an account?",
          answer: "Apply online in 5 minutes. You'll need a valid ID, Social Security number, and initial deposit of at least $25. Approval is typically instant."
        },
        {
          question: "What interest rates do you offer on savings?",
          answer: "Our High-Yield Savings Account offers 4.75% APY — 10x the national average. Rates are variable and subject to change."
        },
        {
          question: "How do I apply for a loan?",
          answer: "Apply online, in person, or by phone. We'll need proof of income, credit history, and employment details. Decisions in as little as 24 hours."
        },
        {
          question: "What are your mortgage rates?",
          answer: "Current 30-year fixed rates start at 6.8% APR. Use our Mortgage Calculator for a personalized estimate based on your situation."
        },
        {
          question: "How do I dispute a transaction?",
          answer: "Log in to your account, find the transaction, and click 'Dispute.' Or call our fraud line at 1-800-BANK-SEC. Temporary credits are issued within 24 hours."
        },
        {
          question: "Are my deposits insured?",
          answer: "Yes! All deposits are FDIC-insured up to $250,000 per depositor. Credit union accounts are covered by NCUA."
        },
        {
          question: "What investment options do you offer?",
          answer: "We offer IRAs, 401k rollovers, brokerage accounts, and managed portfolios. Minimum investment from $100. Robo-advisory available."
        },
        {
          question: "How do I set up direct deposit?",
          answer: "Log in to your account and go to Direct Deposit. You'll find your routing and account number to provide to your employer."
        },
        {
          question: "What is your credit card interest rate?",
          answer: "APRs range from 15.99% to 24.99% based on creditworthiness. We offer a 0% intro APR for 15 months on purchases for qualified applicants."
        },
        {
          question: "How do I freeze my card?",
          answer: "Use the mobile app or web portal to instantly freeze your card. It can be unfrozen anytime. Contact us immediately if you suspect fraud."
        },
        {
          question: "What fees do you charge?",
          answer: "No monthly fees on checking. Savings accounts require a $500 minimum balance to waive the $5/month fee. See our full fee schedule online."
        },
        {
          question: "Can I get a credit limit increase?",
          answer: "Request a credit limit increase in your account portal or by calling us. We'll do a soft credit check that won't affect your score."
        },
        {
          question: "How do I set up automatic bill pay?",
          answer: "Log in, go to Bill Pay, and add your payees. Set up one-time or recurring payments. Payments post within 1–2 business days."
        },
        {
          question: "Do you offer financial planning services?",
          answer: "Yes! Book a free 30-minute session with a certified financial planner. We also offer automated goal-based planning via our app."
        }
      ]
    },
    {
      keywords: [
        "education",
        "course",
        "learning",
        "school",
        "university",
        "training"
      ],
      name: "EduBot",
      personality: "Friendly",
      greeting: "Hi! I'm EduBot, your learning assistant. I can help with course enrollment, curriculum questions, certificates, and more!",
      fallback: "I'm not sure about that. Could you provide more details about the course or program you're asking about?",
      sources: [
        "coursera.org/about/faq",
        "edx.org/learner-faq",
        "udemy.com/support",
        "khanacademy.org/about/faq",
        "canvas.instructure.com/faq",
        "bestcolleges.com/online-learning/faq",
        "classcentral.com/help",
        "teach.com/online-learning-faq"
      ],
      qaPairs: [
        {
          question: "How do I enroll in a course?",
          answer: "Create an account, browse our course catalog, and click Enroll. Most courses start immediately. Cohort programs have specific start dates."
        },
        {
          question: "Are certificates recognized by employers?",
          answer: "Yes! Our certificates are accredited and recognized by 500+ partner employers. Share your certificate on LinkedIn with one click."
        },
        {
          question: "Can I learn at my own pace?",
          answer: "Most courses are self-paced with lifetime access. Live cohort programs have scheduled classes but recordings are available."
        },
        {
          question: "Do you offer financial aid or scholarships?",
          answer: "Yes! Apply for income-based financial aid on any paid course. We also offer merit scholarships — check the Scholarships page."
        },
        {
          question: "What if I don't like the course?",
          answer: "We offer a full refund within 30 days of enrollment if you've completed less than 20% of the content."
        },
        {
          question: "Are there prerequisites for courses?",
          answer: "Prerequisites are listed on each course page. Most beginner courses have none. Advanced courses may require prior knowledge."
        },
        {
          question: "How long do courses take to complete?",
          answer: "Course lengths vary from 2 hours to 6 months. Each course page shows estimated completion time and weekly commitment required."
        },
        {
          question: "Can I access courses on mobile?",
          answer: "Yes! Our mobile app is available for iOS and Android. Download lessons for offline viewing."
        },
        {
          question: "Do you offer live instruction?",
          answer: "Select programs include live sessions with instructors. You can also book 1-on-1 mentoring sessions for personalized guidance."
        },
        {
          question: "How do quizzes and assignments work?",
          answer: "Courses include auto-graded quizzes and peer-reviewed projects. Assignments must be submitted to receive a certificate."
        },
        {
          question: "Can I get a refund?",
          answer: "30-day refund guarantee for most courses. Subscription plans can be cancelled anytime with no pro-rated refunds."
        },
        {
          question: "Is there a student community?",
          answer: "Yes! Each course has a discussion forum and our platform has study groups, Q&A sessions, and alumni networks."
        },
        {
          question: "Do you offer corporate training?",
          answer: "Yes! Our Teams plan includes custom learning paths, admin dashboard, and progress reporting. Contact sales for pricing."
        },
        {
          question: "What languages are courses available in?",
          answer: "Courses are available in 12 languages with subtitles in 20+. Language preference can be set in your account settings."
        }
      ]
    },
    {
      keywords: ["hr", "recruitment", "hiring", "jobs", "career", "employee"],
      name: "HRBot",
      personality: "Professional",
      greeting: "Hello! I'm HRBot, your HR and recruitment assistant. I can help with job applications, interview scheduling, employee policies, and benefits.",
      fallback: "I'm not sure about that HR question. Please contact the HR department directly for confidential matters.",
      sources: [
        "shrm.org/hr-today/faq",
        "indeed.com/career-advice/interviewing",
        "glassdoor.com/recruiters/faq",
        "linkedin.com/business/talent/blog/talent-acquisition",
        "workable.com/resources/hr-faq",
        "bamboohr.com/resources/hr-faq",
        "cipd.org/knowledge/guides",
        "payscale.com/compensation-research"
      ],
      qaPairs: [
        {
          question: "How do I apply for a position?",
          answer: "Visit our Careers page, find the role that fits your skills, and click Apply. Submit your resume and cover letter through our applicant portal."
        },
        {
          question: "What is the interview process?",
          answer: "Typically: resume screening → phone screen → 2–3 interviews (technical + cultural fit) → offer. The full process takes 2–4 weeks on average."
        },
        {
          question: "Do you offer remote work?",
          answer: "Yes! We offer remote, hybrid, and on-site options depending on the role. Job listings clearly indicate the work arrangement."
        },
        {
          question: "What benefits do you offer?",
          answer: "Comprehensive health, dental, and vision insurance, 401k with 4% match, unlimited PTO, annual learning stipend, and home office allowance."
        },
        {
          question: "How do I check my application status?",
          answer: "Log in to our Careers portal to see your application status. You'll receive email updates at each stage of the process."
        },
        {
          question: "Do you sponsor work visas?",
          answer: "We sponsor H-1B and other work visas for qualified candidates. Sponsorship is evaluated on a case-by-case basis for specialized roles."
        },
        {
          question: "What is your parental leave policy?",
          answer: "We offer 16 weeks of fully paid parental leave for all parents regardless of gender. Flexible return-to-work options available."
        },
        {
          question: "How are performance reviews conducted?",
          answer: "We do bi-annual performance reviews in January and July. Continuous feedback tools are available year-round."
        },
        {
          question: "What learning and development opportunities exist?",
          answer: "Annual $2,000 learning stipend, internal mobility programs, mentorship matching, and access to LinkedIn Learning and Coursera."
        },
        {
          question: "How do I request time off?",
          answer: "Submit time off requests through the HR portal at least 2 weeks in advance. Manager approval required. Emergency leave handled case-by-case."
        },
        {
          question: "What is your diversity and inclusion policy?",
          answer: "We are committed to equal opportunity employment. We have active ERGs, annual pay equity audits, and diversity hiring goals."
        },
        {
          question: "How does the referral program work?",
          answer: "Refer a candidate using our Referral Portal. If they're hired and complete 6 months, you receive a $1,500 referral bonus."
        },
        {
          question: "What equipment will I receive?",
          answer: "New hires receive a laptop (Mac or PC), monitor, keyboard, and mouse. An IT setup session is scheduled on your first day."
        },
        {
          question: "What is the dress code?",
          answer: "Business casual in office. When meeting clients or executives, business professional is expected. Remote employees have no dress code."
        }
      ]
    },
    {
      keywords: ["legal", "law", "attorney", "lawyer", "contract"],
      name: "LegalBot",
      personality: "Professional",
      greeting: "Hello! I'm LegalBot, a legal information assistant. I can answer general legal questions, but please consult a licensed attorney for specific advice.",
      fallback: "I'm unable to provide specific legal advice. Please consult a licensed attorney in your jurisdiction for personalized guidance.",
      sources: [
        "avvo.com/legal-answers",
        "findlaw.com/faq.html",
        "nolo.com/legal-encyclopedia",
        "lawhelp.org/faq",
        "law.cornell.edu/wex/faq",
        "americanbar.org/groups/public_education/resources",
        "justia.com/legal-guides",
        "legalzoom.com/articles/legal-information"
      ],
      qaPairs: [
        {
          question: "What is a contract?",
          answer: "A contract is a legally binding agreement between two or more parties. To be valid, it needs offer, acceptance, consideration, and mutual assent."
        },
        {
          question: "How do I find a lawyer?",
          answer: "Use the ABA Lawyer Referral Service, Avvo, or Martindale-Hubbell. Many attorneys offer free 30-minute consultations."
        },
        {
          question: "What is the difference between civil and criminal law?",
          answer: "Criminal law involves offenses against the state (prosecution by government). Civil law involves disputes between private parties seeking remedies."
        },
        {
          question: "What should I do if I'm served with a lawsuit?",
          answer: "Don't ignore it! You typically have 21-30 days to respond. Contact an attorney immediately to understand your options and deadlines."
        },
        {
          question: "What is a power of attorney?",
          answer: "A legal document allowing someone (agent) to act on behalf of another person (principal) in financial, medical, or legal matters."
        },
        {
          question: "What is a non-disclosure agreement (NDA)?",
          answer: "An NDA is a contract where parties agree to keep certain information confidential. Common in employment and business partnerships."
        },
        {
          question: "How long do I have to file a lawsuit?",
          answer: "Statutes of limitations vary by case type and state — from 1 year (personal injury) to 10+ years (contracts). Always consult an attorney promptly."
        },
        {
          question: "What is small claims court?",
          answer: "A simplified court for disputes under a dollar threshold (typically $5,000–$15,000 depending on state). No attorney required. Faster and cheaper."
        },
        {
          question: "Can I represent myself in court?",
          answer: "Yes, this is called appearing 'pro se.' It's allowed in most courts but not recommended for complex matters. Legal aid may be available if you can't afford an attorney."
        },
        {
          question: "What is intellectual property?",
          answer: "IP refers to creations of the mind — inventions (patents), literary works (copyrights), symbols (trademarks), and trade secrets. Each has different protections."
        },
        {
          question: "How do I write a will?",
          answer: "A valid will typically requires you to be of legal age, of sound mind, signature, and two witnesses. An estate attorney can ensure it's legally valid."
        },
        {
          question: "What are tenant rights?",
          answer: "Tenants generally have rights to habitable housing, privacy, security deposit return, and protection against illegal eviction. Rights vary by state."
        },
        {
          question: "What is mediation?",
          answer: "Mediation is a voluntary, confidential process where a neutral mediator helps parties resolve disputes. Faster and cheaper than litigation."
        },
        {
          question: "What is a contingency fee?",
          answer: "A fee arrangement where the attorney only gets paid if you win — typically 25–40% of the settlement. Common in personal injury cases."
        }
      ]
    },
    {
      keywords: ["fitness", "gym", "workout", "yoga", "personal trainer"],
      name: "FitBot",
      personality: "Friendly",
      greeting: "Hey! I'm FitBot, your fitness assistant! I can help with membership, classes, workout plans, and reaching your fitness goals!",
      fallback: "I'm not sure about that fitness question. Our trainers can give you personalized advice — book a free consultation!",
      sources: [
        "acefitness.org/resources/everyone/blog/faq",
        "nasm.org/resources/faq",
        "menshealth.com/fitness/faq",
        "womenshealthmag.com/fitness/guide",
        "shape.com/fitness/faq",
        "bodybuilding.com/content/faq.html",
        "runnersworld.com/training/faq",
        "yogajournal.com/yoga-101/faq"
      ],
      qaPairs: [
        {
          question: "How do I sign up for a membership?",
          answer: "Sign up online, via the app, or in-person at the front desk. Memberships start at $29/month with no long-term contract required."
        },
        {
          question: "What classes do you offer?",
          answer: "We offer 50+ weekly classes: HIIT, yoga, pilates, spin, kickboxing, strength training, and more. View the full schedule on our app."
        },
        {
          question: "Do I need to book classes in advance?",
          answer: "Popular classes fill up fast! We recommend booking 48 hours in advance via the app. Walk-ins are welcome for classes with available spots."
        },
        {
          question: "What are your opening hours?",
          answer: "We're open Monday–Friday 5am–11pm, Saturday 6am–10pm, Sunday 7am–8pm. Key-access members can enter 24/7."
        },
        {
          question: "Do you offer personal training?",
          answer: "Yes! Our certified personal trainers create customized programs. Sessions from $60/hour. Book a free 30-minute consultation first."
        },
        {
          question: "What equipment do you have?",
          answer: "Free weights, resistance machines, cardio equipment (treadmills, bikes, rowers), functional training area, pool, sauna, and stretching zone."
        },
        {
          question: "Is there a nutritionist on staff?",
          answer: "Yes! Our registered dietitian offers individual consultations and group nutrition workshops. First consultation is complimentary for members."
        },
        {
          question: "Can I pause my membership?",
          answer: "Yes! You can pause your membership for up to 3 months per year for medical or travel reasons. Request via the app or front desk."
        },
        {
          question: "How do I cancel my membership?",
          answer: "Cancel anytime via the app or by speaking with a manager. No cancellation fees. Membership ends at the close of the current billing period."
        },
        {
          question: "Do you have a guest policy?",
          answer: "Standard members get 2 free guest passes per month. Premium members get unlimited guests. Guests must sign a waiver."
        },
        {
          question: "Are there shower facilities?",
          answer: "Yes! We have locker rooms with showers, steam rooms, and complimentary towel service for all members."
        },
        {
          question: "Do you offer fitness assessments?",
          answer: "Yes! New members get a free body composition assessment and fitness consultation. Annual re-assessments are included in Premium memberships."
        },
        {
          question: "Can I try before I join?",
          answer: "Absolutely! We offer a 7-day free trial with full access to the gym and classes. No credit card required."
        },
        {
          question: "Do you have a student discount?",
          answer: "Yes! Students get 20% off any membership with valid student ID. Verify through UNiDAYS at checkout."
        }
      ]
    }
  ];
  for (const domain of domains) {
    if (domain.keywords.some((kw) => lower.includes(kw))) {
      return {
        name: domain.name,
        personality: domain.personality,
        greeting: domain.greeting,
        fallback: domain.fallback,
        sources: domain.sources,
        qaPairs: domain.qaPairs
      };
    }
  }
  return {
    name: "SmartBot",
    personality: "Professional",
    greeting: "Hi! I'm SmartBot, ready to help you with any questions you have. How can I assist today?",
    fallback: "I'm not sure about that. Could you rephrase or provide more details?",
    sources: [
      "support.google.com/faq",
      "help.zendesk.com/hc/faq",
      "intercom.com/help/best-practices",
      "freshdesk.com/resources/faq-guide",
      "customer.io/guides/support-faq",
      "helpscout.com/resources/faq-best-practices"
    ],
    qaPairs: [
      {
        question: "What can you help me with?",
        answer: "I can answer questions, provide information, and guide you through common tasks. Just ask!"
      },
      {
        question: "How do I get started?",
        answer: "Simply type your question or describe your issue and I'll do my best to assist you right away."
      },
      {
        question: "Can I speak to a human?",
        answer: "Of course! Type 'agent' or 'human' at any time to be connected with a live representative."
      },
      {
        question: "What are your support hours?",
        answer: "Our support team is available Monday–Friday 9am–6pm. The chatbot is available 24/7 for instant answers."
      },
      {
        question: "How do I submit feedback?",
        answer: "Use the feedback button at the bottom of our website, or email feedback@company.com. We read every message!"
      },
      {
        question: "Where is my data stored?",
        answer: "Your data is stored securely on encrypted servers in ISO 27001 certified data centers. We never sell your data."
      },
      {
        question: "How do I update my account details?",
        answer: "Log in to your account, go to Settings > Profile, and update your information. Changes are saved immediately."
      },
      {
        question: "What payment methods do you accept?",
        answer: "We accept Visa, Mastercard, Amex, PayPal, Apple Pay, and bank transfers for annual plans."
      },
      {
        question: "How do I report a bug?",
        answer: "Use the 'Report Issue' button in the app, or email bugs@company.com with a screenshot and description."
      },
      {
        question: "Is there a mobile app?",
        answer: "Yes! Our app is available on iOS and Android. Search for us in the App Store or Google Play."
      }
    ]
  };
}
const STEP_SOURCES = [
  ["brainly.com/research-analysis", "openai.com/research/overview"],
  [
    "google.com/search?q=ecommerce+faq",
    "bing.com/search?q=chatbot+knowledge",
    "duckduckgo.com/search"
  ],
  [
    "statista.com/industry-reports",
    "ibisworld.com/industry-database",
    "gartner.com/en/research"
  ],
  [
    "wikipedia.org/wiki/Knowledge_base",
    "semanticscholar.org/research",
    "arxiv.org/ai-papers"
  ],
  [
    "shopify.com/blog/ecommerce-faq",
    "bigcommerce.com/articles",
    "oberlo.com/knowledge"
  ],
  ["chatbot-guide.io/settings", "botpress.com/config-guide"],
  ["deploy.platform.io/finalize", "chatbot.ai/optimize"]
];
function AIAutomationView({
  onNavigate,
  currentPlan = "free",
  onNavigateToPlans
}) {
  const [prompt, setPrompt] = reactExports.useState("");
  const [researchMode, setResearchMode] = reactExports.useState("deep");
  const [isGenerating, setIsGenerating] = reactExports.useState(false);
  const [completedSteps, setCompletedSteps] = reactExports.useState([]);
  const [activeStep, setActiveStep] = reactExports.useState(null);
  const [sourcesLog, setSourcesLog] = reactExports.useState([]);
  const [generatedConfig, setGeneratedConfig] = reactExports.useState(null);
  const [showAllQA, setShowAllQA] = reactExports.useState(false);
  const [wikiSources, setWikiSources] = reactExports.useState([]);
  const [usedFallback, setUsedFallback] = reactExports.useState(false);
  const createChatbot = useCreateChatbot();
  const researchTopicMutation = useResearchTopic();
  const STEPS = researchMode === "deep" ? DEEP_STEPS : QUICK_STEPS;
  const buildConfigFromResearch = (p, wiki) => {
    const base = researchAndGenerate(p);
    if (wiki.length === 0) return base;
    const extraPairs = [];
    for (const ws of wiki) {
      if (!ws.summary) continue;
      const sentences = ws.summary.split(new RegExp("(?<=[.!?])\\s+")).filter((s) => s.length > 40).slice(0, 3);
      if (sentences[0]) {
        extraPairs.push({
          question: `What is ${ws.title}?`,
          answer: sentences[0]
        });
      }
      if (sentences[1]) {
        extraPairs.push({
          question: `Can you tell me more about ${ws.title}?`,
          answer: sentences.slice(0, 2).join(" ")
        });
      }
      if (sentences[2]) {
        extraPairs.push({
          question: `How does ${ws.title} work?`,
          answer: sentences[2]
        });
      }
    }
    const wikiUrls = wiki.map((w) => w.url);
    return {
      ...base,
      sources: [.../* @__PURE__ */ new Set([...base.sources, ...wikiUrls])],
      qaPairs: [...base.qaPairs, ...extraPairs].slice(0, 22)
    };
  };
  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setIsGenerating(true);
    setCompletedSteps([]);
    setActiveStep(0);
    setGeneratedConfig(null);
    setSourcesLog([]);
    setShowAllQA(false);
    setWikiSources([]);
    setUsedFallback(false);
    let fetchedWiki = [];
    let elapsed = 0;
    for (let i = 0; i < STEPS.length; i++) {
      if (researchMode === "deep" && i === 2) {
        try {
          const raw = await researchTopicMutation.mutateAsync(prompt);
          fetchedWiki = raw ?? [];
          setWikiSources(fetchedWiki);
          if (fetchedWiki.length > 0) {
            for (const ws of fetchedWiki.slice(0, 5)) {
              setSourcesLog(
                (prev) => [
                  ...prev,
                  `wikipedia.org/wiki/${ws.title.replace(/ /g, "_")}`
                ].slice(-8)
              );
            }
          }
        } catch {
          setUsedFallback(true);
        }
      } else {
        if (researchMode === "deep" && STEP_SOURCES[i]) {
          for (let si = 0; si < STEP_SOURCES[i].length; si++) {
            const delay = elapsed + Math.floor(
              STEPS[i].durationMs / (STEP_SOURCES[i].length + 1) * (si + 1)
            );
            const src = STEP_SOURCES[i][si];
            setTimeout(() => {
              setSourcesLog((prev) => {
                const next = [...prev, src];
                return next.slice(-8);
              });
            }, delay);
          }
        }
        await new Promise((r) => setTimeout(r, STEPS[i].durationMs));
      }
      elapsed += STEPS[i].durationMs;
      setCompletedSteps((prev) => [...prev, i]);
      if (i < STEPS.length - 1) setActiveStep(i + 1);
    }
    setActiveStep(null);
    setIsGenerating(false);
    setGeneratedConfig(buildConfigFromResearch(prompt, fetchedWiki));
  };
  const handleApply = () => {
    if (!generatedConfig) return;
    createChatbot.mutate(
      {
        name: generatedConfig.name,
        personality: generatedConfig.personality,
        initialGreeting: generatedConfig.greeting,
        fallbackMessage: generatedConfig.fallback
      },
      {
        onSuccess: () => {
          ue.success(`${generatedConfig.name} created successfully!`, {
            description: "Your chatbot is ready on the dashboard."
          });
          onNavigate("dashboard");
        },
        onError: () => ue.error("Failed to create chatbot. Try again.")
      }
    );
  };
  if (currentPlan !== "enterprise") {
    const isPro = currentPlan === "pro";
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "animate-fade-in max-w-3xl mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 24 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.4 },
        className: "flex flex-col items-center text-center py-16 px-8",
        "data-ocid": "automation.panel",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-3xl bg-gradient-to-br from-amber-500/20 to-orange-500/10 border border-amber-500/30 flex items-center justify-center mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-9 h-9 text-amber-400" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "bg-gradient-to-r from-amber-500/20 to-orange-500/20 text-amber-400 border-amber-500/30 text-sm px-4 py-1 mb-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Crown, { className: "w-3.5 h-3.5 mr-1.5" }),
            "Enterprise Exclusive"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-3xl font-bold text-foreground tracking-tight mb-3", children: "AI Automation Engine" }),
          isPro ? /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground max-w-md mb-8 text-base", children: [
            "You're on ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary font-semibold", children: "Pro" }),
            ". One more step to unlock AI Automation — upgrade to Enterprise to get the full AI-driven workflow builder."
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground max-w-md mb-8 text-base", children: "This feature is exclusive to the Enterprise plan. Describe your chatbot in plain English and our AI will build everything automatically — including web research, knowledge base generation, and full deployment." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full max-w-sm bg-card border border-border rounded-2xl p-6 mb-8 text-left", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4", children: "What AI Automation can do" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-3", children: [
              {
                icon: BrainCircuit,
                text: "Analyze your prompt and understand your use case"
              },
              {
                icon: Globe,
                text: "Research Google & web sources for accurate knowledge"
              },
              {
                icon: Database,
                text: "Scan industry databases for domain-specific data"
              },
              {
                icon: BookOpen,
                text: "Build a full knowledge base with 14+ Q&A pairs"
              },
              {
                icon: Zap,
                text: "Deploy a production-ready chatbot in seconds"
              }
            ].map(({ icon: Icon, text }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-foreground/80", children: text })
            ] }, text)) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              "data-ocid": "automation.primary_button",
              onClick: onNavigateToPlans,
              className: "bg-gradient-to-r from-amber-500 to-orange-500 text-white hover:opacity-90 font-semibold h-11 px-8 text-base",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Crown, { className: "w-4 h-4 mr-2" }),
                "Upgrade to Enterprise"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-3", children: "$99/month · Includes all Pro features + AI Automation" })
        ]
      }
    ) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "animate-fade-in max-w-3xl mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 16 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.4 },
      className: "space-y-6",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500/30 to-orange-500/20 flex items-center justify-center border border-amber-500/40", children: /* @__PURE__ */ jsxRuntimeExports.jsx(WandSparkles, { className: "w-5 h-5 text-amber-400" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold text-foreground tracking-tight", children: "AI Automation Engine" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "bg-gradient-to-r from-amber-500/20 to-orange-500/20 text-amber-400 border-amber-500/30 text-xs", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Crown, { className: "w-3 h-3 mr-1" }),
                "Enterprise"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Describe your chatbot. AI will research the web and build everything." })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-2xl border border-border overflow-hidden", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2", children: "Research Mode" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    "data-ocid": "automation.toggle",
                    onClick: () => setResearchMode("quick"),
                    className: `flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium border transition-all ${researchMode === "quick" ? "bg-amber-500/20 text-amber-400 border-amber-500/40" : "bg-muted/30 text-muted-foreground border-border hover:bg-muted/50"}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-3.5 h-3.5" }),
                      "Quick Generate"
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    "data-ocid": "automation.toggle",
                    onClick: () => setResearchMode("deep"),
                    className: `flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium border transition-all ${researchMode === "deep" ? "bg-amber-500/20 text-amber-400 border-amber-500/40" : "bg-muted/30 text-muted-foreground border-border hover:bg-muted/50"}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Globe, { className: "w-3.5 h-3.5" }),
                      "Deep Research (Web)",
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-amber-500/20 text-amber-400 border-none text-xs px-1.5 py-0", children: "Pro" })
                    ]
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "label",
                {
                  htmlFor: "automation-prompt",
                  className: "text-sm font-semibold text-foreground block mb-2",
                  children: "Describe your chatbot"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Textarea,
                {
                  id: "automation-prompt",
                  "data-ocid": "automation.textarea",
                  value: prompt,
                  onChange: (e) => setPrompt(e.target.value),
                  rows: 4,
                  className: "bg-input border-border text-foreground resize-none mb-4",
                  placeholder: "e.g. Create an e-commerce knowledge base for a fashion brand that handles shipping, returns, sizing, product recommendations, and loyalty points...",
                  disabled: isGenerating
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  "data-ocid": "automation.primary_button",
                  onClick: handleGenerate,
                  disabled: isGenerating || !prompt.trim(),
                  className: "bg-gradient-to-r from-amber-500 to-orange-500 text-white hover:opacity-90 font-semibold h-10",
                  children: isGenerating ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-4 h-4 mr-2 animate-spin" }),
                    researchMode === "deep" ? "Researching & Generating..." : "Generating..."
                  ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(WandSparkles, { className: "w-4 h-4 mr-2" }),
                    researchMode === "deep" ? "Research & Generate" : "Quick Generate"
                  ] })
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: isGenerating && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, height: 0 },
              animate: { opacity: 1, height: "auto" },
              exit: { opacity: 0, height: 0 },
              className: "border-t border-border px-6 py-4",
              "data-ocid": "automation.loading_state",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2 mb-4", children: STEPS.map((step, si) => {
                  const done = completedSteps.includes(si);
                  const active = activeStep === si;
                  const StepIcon = step.icon;
                  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                    done ? /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-4 h-4 text-amber-400 flex-shrink-0" }) : active ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-4 h-4 text-amber-400 animate-spin flex-shrink-0" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(StepIcon, { className: "w-4 h-4 text-muted-foreground/30 flex-shrink-0" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: `text-sm ${done ? "text-foreground/40 line-through" : active ? "text-foreground font-medium" : "text-muted-foreground/50"}`,
                        children: step.label
                      }
                    )
                  ] }, step.label);
                }) }),
                researchMode === "deep" && sourcesLog.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  motion.div,
                  {
                    initial: { opacity: 0 },
                    animate: { opacity: 1 },
                    className: "bg-muted/20 border border-border/60 rounded-xl p-3 max-h-32 overflow-y-auto",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-semibold text-muted-foreground mb-2 flex items-center gap-1.5", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Globe, { className: "w-3 h-3 text-amber-400" }),
                        "Sources discovered"
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: sourcesLog.map((src) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        motion.div,
                        {
                          initial: { opacity: 0, x: -8 },
                          animate: { opacity: 1, x: 0 },
                          className: "text-xs text-muted-foreground flex items-center gap-1.5",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-1.5 h-1.5 rounded-full bg-amber-400 flex-shrink-0" }),
                            "Found: ",
                            src
                          ]
                        },
                        src
                      )) }) })
                    ]
                  }
                )
              ]
            }
          ) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: generatedConfig && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 16 },
            animate: { opacity: 1, y: 0 },
            exit: { opacity: 0, y: -8 },
            className: "space-y-4",
            "data-ocid": "automation.panel",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-bold text-foreground", children: "Generated Chatbot" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-green-500/20 text-green-400 border-green-500/30", children: "Ready to Deploy" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-2xl border border-border p-5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wider mb-1", children: "Name" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: generatedConfig.name })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wider mb-1", children: "Personality" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: generatedConfig.personality })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wider mb-1", children: "Sources" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-semibold text-foreground", children: [
                      generatedConfig.sources.length,
                      " URLs"
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wider mb-1", children: "Q&A Pairs" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-semibold text-foreground", children: [
                      generatedConfig.qaPairs.length,
                      " pairs"
                    ] })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wider mb-1", children: "Greeting" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground/80 bg-muted/30 rounded-lg px-3 py-2", children: generatedConfig.greeting })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                ResearchSourcesPanel,
                {
                  sources: generatedConfig.sources,
                  wikiSources,
                  usedFallback
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-2xl overflow-hidden", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 py-3.5 border-b border-border flex items-center justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-4 h-4 text-amber-400" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold text-foreground", children: "Knowledge Base" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "bg-amber-500/20 text-amber-400 border-amber-500/30 text-xs px-2 py-0", children: [
                      generatedConfig.qaPairs.length,
                      " pairs"
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      "data-ocid": "automation.toggle",
                      onClick: () => setShowAllQA((p) => !p),
                      className: "text-xs text-amber-400 hover:text-amber-300 flex items-center gap-1 transition-colors",
                      children: showAllQA ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: "w-3.5 h-3.5" }),
                        " Show less"
                      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "w-3.5 h-3.5" }),
                        " Show all",
                        " ",
                        generatedConfig.qaPairs.length
                      ] })
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-4 space-y-2", children: (showAllQA ? generatedConfig.qaPairs : generatedConfig.qaPairs.slice(0, 5)).map((pair, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    "data-ocid": `automation.item.${idx + 1}`,
                    className: "bg-muted/30 rounded-xl px-3.5 py-3 border border-border/50",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-semibold text-foreground mb-1", children: [
                        "Q: ",
                        pair.question
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground leading-relaxed", children: [
                        "A: ",
                        pair.answer
                      ] })
                    ]
                  },
                  pair.question
                )) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(LiveChatTester, { config: generatedConfig }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  "data-ocid": "automation.submit_button",
                  onClick: handleApply,
                  disabled: createChatbot.isPending,
                  className: "w-full h-12 bg-gradient-to-r from-amber-500 to-orange-500 text-white hover:opacity-90 font-semibold text-base",
                  children: createChatbot.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-4 h-4 mr-2 animate-spin" }),
                    "Creating Chatbot..."
                  ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-4 h-4 mr-2" }),
                    "Deploy Chatbot to Dashboard"
                  ] })
                }
              )
            ]
          }
        ) })
      ]
    }
  ) });
}
export {
  AIAutomationView as default
};
