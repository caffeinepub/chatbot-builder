# ChatBot Builder

## Current State
Dashboard, Knowledge Base (manual Q&A), Integrations, Settings. Free plan only.

## Requested Changes (Diff)

### Add
- Plans view: 3-tier pricing (Free/Pro/Enterprise) with feature lists.
- Document Upload (Pro): AI Document Import tab in KnowledgeBaseView. Upload file, simulate AI processing, auto-generate Q&A entries.
- AI Automation view (Enterprise): prompt input, multi-step animated workflow generation, summary card, Apply & Create Chatbot button.
- Sidebar nav: AI Automation (Wand icon) and Plans (Star icon).

### Modify
- AppSidebar: new nav items, update View type.
- App.tsx: new view routing for automation and plans.
- SettingsView: wire Upgrade button to Plans view.
- KnowledgeBaseView: add tabs for Manual vs AI Document Import.

### Remove
- Nothing.

## Implementation Plan
1. PlansView.tsx: 3-column pricing cards with feature lists and CTA.
2. AIAutomationView.tsx: prompt input, animated stages, result summary, Apply button wired to createChatbot.
3. KnowledgeBaseView.tsx: add Tabs with Manual Entry and AI Document Import panels.
4. AppSidebar.tsx + App.tsx: wire new views.
5. SettingsView.tsx: navigate to Plans on upgrade click.
