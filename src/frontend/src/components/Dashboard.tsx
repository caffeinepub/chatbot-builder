import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import type { Chatbot } from "../backend";
import { useGetChatbots } from "../hooks/useQueries";
import ChatbotConfig from "./ChatbotConfig";
import ChatbotsTable from "./ChatbotsTable";
import CreateChatbotModal from "./CreateChatbotModal";
import LiveChatPreview from "./LiveChatPreview";
import QuickActions from "./QuickActions";

interface Props {
  onOpenKnowledge: (chatbot: Chatbot) => void;
}

export default function Dashboard({ onOpenKnowledge }: Props) {
  const [createOpen, setCreateOpen] = useState(false);
  const [selectedChatbot, setSelectedChatbot] = useState<Chatbot | null>(null);
  const [editChatbot, setEditChatbot] = useState<Chatbot | null>(null);
  const { data: chatbots = [], isLoading } = useGetChatbots();

  const handleSelect = (bot: Chatbot) => {
    setSelectedChatbot((prev) => (prev?.id === bot.id ? null : bot));
  };

  const handleEdit = (bot: Chatbot) => {
    setSelectedChatbot(bot);
    setEditChatbot(bot);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="space-y-6"
    >
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground tracking-tight">
            My Chatbots
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Build, configure, and deploy AI chatbots to any platform.
          </p>
        </div>
        <Button
          data-ocid="dashboard.primary_button"
          onClick={() => setCreateOpen(true)}
          className="bg-primary text-primary-foreground hover:opacity-90 font-medium gap-2"
        >
          <Plus className="w-4 h-4" />
          Create New Chatbot
        </Button>
      </div>

      {/* Chatbots table */}
      <ChatbotsTable
        chatbots={chatbots}
        isLoading={isLoading}
        selectedId={selectedChatbot?.id ?? null}
        onSelect={handleSelect}
        onEdit={handleEdit}
      />

      {/* 3-col section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <ChatbotConfig chatbot={editChatbot ?? selectedChatbot} />
        <LiveChatPreview chatbot={selectedChatbot} />
        <QuickActions
          chatbot={selectedChatbot}
          onOpenKnowledge={() =>
            selectedChatbot && onOpenKnowledge(selectedChatbot)
          }
        />
      </div>

      <CreateChatbotModal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
      />
    </motion.div>
  );
}
