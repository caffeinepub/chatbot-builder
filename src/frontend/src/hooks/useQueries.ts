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

export interface WikiSource {
  title: string;
  summary: string;
  url: string;
}

export function useResearchTopic() {
  return useMutation({
    mutationFn: async (query: string): Promise<WikiSource[]> => {
      // Search Wikipedia for the topic
      const searchUrl = `https://en.wikipedia.org/w/api.php?action=opensearch&search=${encodeURIComponent(query)}&limit=8&namespace=0&format=json&origin=*`;
      const searchRes = await fetch(searchUrl);
      const [, titles, , urls] = (await searchRes.json()) as [
        string,
        string[],
        string[],
        string[],
      ];

      if (!titles || titles.length === 0) return [];

      // Fetch summaries for top results in parallel
      const summaries = await Promise.all(
        titles.slice(0, 6).map(async (title, i) => {
          try {
            const summaryUrl = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`;
            const res = await fetch(summaryUrl);
            if (!res.ok) return null;
            const data = (await res.json()) as {
              title: string;
              extract: string;
              content_urls?: { desktop?: { page?: string } };
            };
            return {
              title: data.title,
              summary: data.extract || "",
              url:
                urls[i] ||
                `https://en.wikipedia.org/wiki/${encodeURIComponent(title)}`,
            };
          } catch {
            return null;
          }
        }),
      );

      return summaries.filter((s): s is WikiSource => s !== null);
    },
  });
}
