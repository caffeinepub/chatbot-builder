import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Edit2, MoreHorizontal, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { ChatbotStatus } from "../backend";
import type { Chatbot } from "../backend";
import { useDeleteChatbot } from "../hooks/useQueries";

interface Props {
  chatbots: Chatbot[];
  isLoading: boolean;
  selectedId: bigint | null;
  onSelect: (chatbot: Chatbot) => void;
  onEdit: (chatbot: Chatbot) => void;
}

const SKELETON_ROWS = ["sk-a", "sk-b", "sk-c"];

export default function ChatbotsTable({
  chatbots,
  isLoading,
  selectedId,
  onSelect,
  onEdit,
}: Props) {
  const [deleteTarget, setDeleteTarget] = useState<bigint | null>(null);
  const deleteMutation = useDeleteChatbot();

  const confirmDelete = () => {
    if (!deleteTarget) return;
    deleteMutation.mutate(deleteTarget, {
      onSuccess: () => toast.success("Chatbot deleted"),
      onError: () => toast.error("Failed to delete chatbot"),
      onSettled: () => setDeleteTarget(null),
    });
  };

  return (
    <>
      <div className="card-glow bg-card rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-border flex items-center justify-between">
          <h2 className="text-sm font-semibold text-foreground">My Chatbots</h2>
          <span className="text-xs text-muted-foreground">
            {chatbots.length} total
          </span>
        </div>
        <Table>
          <TableHeader>
            <TableRow className="border-border hover:bg-transparent">
              <TableHead className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Name
              </TableHead>
              <TableHead className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Status
              </TableHead>
              <TableHead className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Conversations
              </TableHead>
              <TableHead className="text-xs font-semibold text-muted-foreground uppercase tracking-wider text-right">
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              SKELETON_ROWS.map((id) => (
                <TableRow key={id} className="border-border">
                  <TableCell>
                    <Skeleton className="h-4 w-32 bg-muted" />
                  </TableCell>
                  <TableCell>
                    <Skeleton className="h-5 w-16 bg-muted rounded-full" />
                  </TableCell>
                  <TableCell>
                    <Skeleton className="h-4 w-10 bg-muted" />
                  </TableCell>
                  <TableCell>
                    <Skeleton className="h-7 w-7 bg-muted ml-auto" />
                  </TableCell>
                </TableRow>
              ))
            ) : chatbots.length === 0 ? (
              <TableRow className="border-border">
                <TableCell colSpan={4}>
                  <div
                    data-ocid="chatbots.empty_state"
                    className="text-center py-10 text-muted-foreground text-sm"
                  >
                    No chatbots yet. Create your first one!
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              chatbots.map((bot, idx) => (
                <TableRow
                  key={bot.id.toString()}
                  data-ocid={`chatbots.item.${idx + 1}`}
                  className={`border-border cursor-pointer transition-colors ${selectedId === bot.id ? "bg-accent/40" : "hover:bg-accent/20"}`}
                  onClick={() => onSelect(bot)}
                >
                  <TableCell className="font-medium text-foreground text-sm">
                    {bot.name}
                  </TableCell>
                  <TableCell>
                    {bot.status === ChatbotStatus.active ? (
                      <Badge className="bg-success text-success border-0 text-xs font-medium px-2 py-0.5">
                        Active
                      </Badge>
                    ) : (
                      <Badge className="bg-draft text-draft border-0 text-xs font-medium px-2 py-0.5">
                        Draft
                      </Badge>
                    )}
                  </TableCell>
                  <TableCell className="text-muted-foreground text-sm">
                    {bot.conversationCount.toString()}
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          data-ocid={`chatbots.edit_button.${idx + 1}`}
                          size="icon"
                          variant="ghost"
                          className="h-7 w-7 text-muted-foreground hover:text-foreground"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent
                        className="bg-popover border-border"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <DropdownMenuItem
                          className="text-foreground hover:bg-accent cursor-pointer"
                          onClick={() => onEdit(bot)}
                        >
                          <Edit2 className="w-3.5 h-3.5 mr-2" /> Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          className="text-destructive hover:bg-accent cursor-pointer"
                          onClick={() => setDeleteTarget(bot.id)}
                        >
                          <Trash2 className="w-3.5 h-3.5 mr-2" /> Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <AlertDialog
        open={!!deleteTarget}
        onOpenChange={(o) => !o && setDeleteTarget(null)}
      >
        <AlertDialogContent
          data-ocid="delete_chatbot.dialog"
          className="bg-card border-border"
        >
          <AlertDialogHeader>
            <AlertDialogTitle className="text-foreground">
              Delete Chatbot
            </AlertDialogTitle>
            <AlertDialogDescription className="text-muted-foreground">
              This action cannot be undone. The chatbot and all its data will be
              permanently deleted.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel
              data-ocid="delete_chatbot.cancel_button"
              className="border-border text-foreground"
            >
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              data-ocid="delete_chatbot.confirm_button"
              className="bg-destructive text-destructive-foreground hover:opacity-90"
              onClick={confirmDelete}
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
