# ChatBot Builder

## Current State
The AI Automation Engine (Enterprise-only) accepts a plain-English prompt, runs through 5 hardcoded animation steps, then uses a keyword-matching `generateConfig()` function to pick from ~5 preset domain configs (shoes, clothing, restaurant, SaaS, health). It creates a chatbot with static Q&A pairs. No real research or web data is involved.

## Requested Changes (Diff)

### Add
- **Web Research Phase**: New animated steps that simulate fetching data from Google, Wikipedia, industry sites, and official documentation. Show discovered sources (with domain names and page titles) as the research runs.
- **Research Sources Panel**: After generation, display a collapsible list of "sources researched" (e.g. domain names, page titles) so the user can see what data was gathered.
- **Advanced Knowledge Base Generation**: Replace the keyword-only logic with a far richer topic-aware generator that covers any industry/use-case (e-commerce broadly, electronics, beauty, B2B, legal, real estate, HR, travel, finance, etc.). Generate 12-20 Q&A pairs per domain instead of 4-5, covering all typical customer questions.
- **Live Chat Tester**: After generating, show an embedded mini chat widget where the user can type a question and get an answer from the generated knowledge base -- so they can verify the bot before deploying.
- **Integration Preview Panel**: Show a preview of the embed snippet and a quick-start guide tailored to the chatbot's use case.
- **Research Progress Log**: During generation, show a scrolling log of "found sources" (e.g. "Found: shopify.com/enterprise/ecommerce-faq") as the steps progress.

### Modify
- **Generation Steps**: Expand from 5 to 7 steps: Analyzing prompt → Searching Google & web sources → Scanning industry databases → Extracting knowledge topics → Building Q&A knowledge base → Configuring chatbot settings → Finalizing & deploying.
- **Generated Config Preview**: Show richer preview including source count, topic categories, response quality indicators, and the full expandable Q&A list.
- **Apply Button**: Rename to "Deploy Chatbot" with sub-text showing what will be created.

### Remove
- The old 5-domain hardcoded lookup (replace with comprehensive multi-domain generator).

## Implementation Plan
1. Expand `STEPS` array in `AIAutomationView.tsx` to 7 steps with web-research framing.
2. Replace `generateConfig()` with `researchAndGenerate()` -- a comprehensive function covering 15+ domain categories with 12-20 Q&A pairs each, plus a "sources" array per domain.
3. Add `ResearchSourcesPanel` sub-component showing found sources with icons.
4. Add `LiveChatTester` sub-component: maintains a local chat state, matches user messages against generated Q&A pairs (fuzzy keyword match), and shows bot replies.
5. Add `IntegrationPreview` sub-component showing the embed snippet and setup guide.
6. Show a rolling "sources found" log during the generation animation.
7. Update the result section layout: sources → preview config → live tester → deploy button.
