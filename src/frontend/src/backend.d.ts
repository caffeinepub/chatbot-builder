import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface KnowledgeBaseEntry {
    question: string;
    answer: string;
    entryId: bigint;
    chatbotId: bigint;
}
export interface Chatbot {
    id: bigint;
    personality: string;
    status: ChatbotStatus;
    initialGreeting: string;
    owner: Principal;
    conversationCount: bigint;
    name: string;
    fallbackMessage: string;
}
export interface UserProfile {
    name: string;
}
export enum ChatbotStatus {
    active = "active",
    draft = "draft"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createChatbot(name: string, personality: string, initialGreeting: string, fallbackMessage: string): Promise<Chatbot>;
    createKnowledgeBaseEntry(chatbotId: bigint, question: string, answer: string): Promise<KnowledgeBaseEntry>;
    deleteChatbot(id: bigint): Promise<void>;
    getAllChatbots(): Promise<Array<Chatbot>>;
    getAllKnowledgeBaseEntries(): Promise<Array<KnowledgeBaseEntry>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    handleChatbotMessage(chatbotId: bigint, userMessage: string): Promise<string>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    toggleChatbotStatus(id: bigint): Promise<Chatbot>;
    updateChatbot(id: bigint, name: string, personality: string, initialGreeting: string, fallbackMessage: string): Promise<Chatbot>;
}
