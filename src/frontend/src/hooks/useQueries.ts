import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Chatbot, KnowledgeBaseEntry } from "../backend";
import { useActor } from "./useActor";

export function useGetCallerUserProfile() {
  const { actor, isFetching: actorFetching } = useActor();
  const query = useQuery({
    queryKey: ["currentUserProfile"],
    queryFn: async () => {
      if (!actor) throw new Error("Actor not available");
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });
  return {
    ...query,
    isLoading: actorFetching || query.isLoading,
    isFetched: !!actor && query.isFetched,
  };
}

export function useSaveUserProfile() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (name: string) => {
      if (!actor) throw new Error("Actor not available");
      await actor.saveCallerUserProfile({ name });
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["currentUserProfile"] }),
  });
}

export function useGetChatbots() {
  const { actor, isFetching } = useActor();
  return useQuery<Chatbot[]>({
    queryKey: ["chatbots"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllChatbots();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateChatbot() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (args: {
      name: string;
      personality: string;
      initialGreeting: string;
      fallbackMessage: string;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.createChatbot(
        args.name,
        args.personality,
        args.initialGreeting,
        args.fallbackMessage,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["chatbots"] }),
  });
}

export function useUpdateChatbot() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (args: {
      id: bigint;
      name: string;
      personality: string;
      initialGreeting: string;
      fallbackMessage: string;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.updateChatbot(
        args.id,
        args.name,
        args.personality,
        args.initialGreeting,
        args.fallbackMessage,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["chatbots"] }),
  });
}

export function useDeleteChatbot() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Actor not available");
      return actor.deleteChatbot(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["chatbots"] }),
  });
}

export function useToggleChatbotStatus() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Actor not available");
      return actor.toggleChatbotStatus(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["chatbots"] }),
  });
}

export function useGetKnowledgeBase() {
  const { actor, isFetching } = useActor();
  return useQuery<KnowledgeBaseEntry[]>({
    queryKey: ["knowledgeBase"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllKnowledgeBaseEntries();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddKnowledgeEntry() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (args: {
      chatbotId: bigint;
      question: string;
      answer: string;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.createKnowledgeBaseEntry(
        args.chatbotId,
        args.question,
        args.answer,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["knowledgeBase"] }),
  });
}

export function useSendChatMessage() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: async (args: { chatbotId: bigint; message: string }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.handleChatbotMessage(args.chatbotId, args.message);
    },
  });
}
