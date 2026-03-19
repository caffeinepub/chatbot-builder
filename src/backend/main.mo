import Text "mo:core/Text";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import Iter "mo:core/Iter";
import Array "mo:core/Array";
import Order "mo:core/Order";
import Principal "mo:core/Principal";
import AccessControl "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";

actor {
  // Initialize the access control state
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  public type UserProfile = {
    name : Text;
  };

  let userProfiles = Map.empty<Principal, UserProfile>();

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  public type ChatbotStatus = {
    #active;
    #draft;
  };

  public type Chatbot = {
    id : Nat;
    owner : Principal;
    name : Text;
    personality : Text;
    initialGreeting : Text;
    fallbackMessage : Text;
    status : ChatbotStatus;
    conversationCount : Nat;
  };

  module Chatbot {
    public func compare(chatbot1 : Chatbot, chatbot2 : Chatbot) : Order.Order {
      Nat.compare(chatbot1.id, chatbot2.id);
    };
  };

  public type KnowledgeBaseEntry = {
    entryId : Nat;
    chatbotId : Nat;
    question : Text;
    answer : Text;
  };

  module KnowledgeBaseEntry {
    public func compare(entry1 : KnowledgeBaseEntry, entry2 : KnowledgeBaseEntry) : Order.Order {
      switch (Nat.compare(entry1.chatbotId, entry2.chatbotId)) {
        case (#equal) { Nat.compare(entry1.entryId, entry2.entryId) };
        case (order) { order };
      };
    };

    public func compareByChatbotId(entry1 : KnowledgeBaseEntry, entry2 : KnowledgeBaseEntry) : Order.Order {
      Nat.compare(entry1.chatbotId, entry2.chatbotId);
    };
  };

  let nextChatbotId = Map.singleton<Nat, Nat>(0, 1);
  let nextEntryId = Map.singleton<Nat, Nat>(0, 1);

  let chatbots = Map.empty<Nat, Chatbot>();
  let knowledgeBase = Map.empty<Nat, KnowledgeBaseEntry>();

  // Used by frontend to filter knowledge base entries by chatbotId
  public query ({ caller }) func getAllKnowledgeBaseEntries() : async [KnowledgeBaseEntry] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view knowledge base entries");
    };
    knowledgeBase.values().toArray().sort();
  };

  // Used by frontend to filter chatbots by owner
  public query ({ caller }) func getAllChatbots() : async [Chatbot] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view chatbots");
    };
    chatbots.values().toArray().sort();
  };

  // CRUD for Chatbots
  public shared ({ caller }) func createChatbot(name : Text, personality : Text, initialGreeting : Text, fallbackMessage : Text) : async Chatbot {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can create chatbots");
    };

    let chatbotId = switch (nextChatbotId.get(0)) {
      case (null) { Runtime.trap("Next chatbot id not found") };
      case (?id) { id };
    };

    let chatbot : Chatbot = {
      id = chatbotId;
      owner = caller;
      name;
      personality;
      initialGreeting;
      fallbackMessage;
      status = #draft;
      conversationCount = 0;
    };

    nextChatbotId.add(0, chatbotId + 1);
    chatbots.add(chatbotId, chatbot);
    chatbot;
  };

  public shared ({ caller }) func updateChatbot(id : Nat, name : Text, personality : Text, initialGreeting : Text, fallbackMessage : Text) : async Chatbot {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can update chatbots");
    };

    let chatbot = switch (chatbots.get(id)) {
      case (null) { Runtime.trap("Chatbot not found") };
      case (?chatbot) {
        if (chatbot.owner != caller and not AccessControl.isAdmin(accessControlState, caller)) {
          Runtime.trap("Unauthorized: Only owner can update this chatbot");
        };
        chatbot;
      };
    };

    let updatedChatbot : Chatbot = {
      id = chatbot.id;
      owner = chatbot.owner;
      name;
      personality;
      initialGreeting;
      fallbackMessage;
      status = chatbot.status;
      conversationCount = chatbot.conversationCount;
    };

    chatbots.add(id, updatedChatbot);
    updatedChatbot;
  };

  public shared ({ caller }) func deleteChatbot(id : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can delete chatbots");
    };

    let chatbot = switch (chatbots.get(id)) {
      case (null) { Runtime.trap("Chatbot not found") };
      case (?chatbot) {
        if (chatbot.owner != caller and not AccessControl.isAdmin(accessControlState, caller)) {
          Runtime.trap("Unauthorized: Only owner can delete this chatbot");
        };
      };
    };
    chatbots.remove(id);
  };

  public shared ({ caller }) func toggleChatbotStatus(id : Nat) : async Chatbot {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can toggle chatbot status");
    };

    let chatbot = switch (chatbots.get(id)) {
      case (null) { Runtime.trap("Chatbot not found") };
      case (?chatbot) {
        if (chatbot.owner != caller and not AccessControl.isAdmin(accessControlState, caller)) {
          Runtime.trap("Unauthorized: Only owner can toggle status");
        };
        chatbot;
      };
    };

    let newStatus = switch (chatbot.status) {
      case (#active) { #draft };
      case (#draft) { #active };
    };

    let updatedChatbot : Chatbot = {
      id = chatbot.id;
      owner = chatbot.owner;
      name = chatbot.name;
      personality = chatbot.personality;
      initialGreeting = chatbot.initialGreeting;
      fallbackMessage = chatbot.fallbackMessage;
      status = newStatus;
      conversationCount = chatbot.conversationCount;
    };

    chatbots.add(id, updatedChatbot);
    updatedChatbot;
  };

  // CRUD for KnowledgeBaseEntry
  public shared ({ caller }) func createKnowledgeBaseEntry(chatbotId : Nat, question : Text, answer : Text) : async KnowledgeBaseEntry {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can create knowledge base entries");
    };

    let chatbot = switch (chatbots.get(chatbotId)) {
      case (null) { Runtime.trap("Chatbot not found") };
      case (?chatbot) {
        if (chatbot.owner != caller and not AccessControl.isAdmin(accessControlState, caller)) {
          Runtime.trap("Unauthorized: Only chatbot owner can create entries");
        };
      };
    };

    let entryId = switch (nextEntryId.get(0)) {
      case (null) { Runtime.trap("Next entry id not found") };
      case (?id) { id };
    };

    let entry : KnowledgeBaseEntry = {
      entryId;
      chatbotId;
      question;
      answer;
    };

    nextEntryId.add(0, entryId + 1);
    knowledgeBase.add(entryId, entry);
    entry;
  };

  // Chat Simulation
  public shared ({ caller }) func handleChatbotMessage(chatbotId : Nat, userMessage : Text) : async Text {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can interact with chatbots");
    };

    let chatbot = switch (chatbots.get(chatbotId)) {
      case (null) { Runtime.trap("Chatbot not found") };
      case (?chatbot) { chatbot };
    };

    if (chatbot.status != #active) {
      Runtime.trap("Chatbot is not active");
    };

    // Match user message with knowledge base entries
    let matchingEntry = knowledgeBase.values().toArray().find(
      func(entry) {
        entry.chatbotId == chatbotId and Text.equal(entry.question.toLower(), userMessage.toLower());
      }
    );

    switch (matchingEntry) {
      case (null) { chatbot.fallbackMessage };
      case (?entry) { entry.answer };
    };
  };
};
