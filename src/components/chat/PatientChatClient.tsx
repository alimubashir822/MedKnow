"use client";

import { useState, useRef, useEffect } from "react";
import { Conversation, Organization } from "@/lib/initialData";
import { createConversationAction, sendPatientMessageAction } from "@/app/actions";
import { 
  Send, User, AlertTriangle, ArrowLeft, CheckCircle, 
  Plus, MessageSquare, ShieldAlert, Sparkles, BookOpen 
} from "lucide-react";

interface PatientChatClientProps {
  initialConversations: Conversation[];
  org: Organization;
}

export default function PatientChatClient({ initialConversations, org }: PatientChatClientProps) {
  const [conversations, setConversations] = useState<Conversation[]>(initialConversations);
  const [activeId, setActiveId] = useState<string | null>(
    initialConversations.length > 0 ? initialConversations[0].id : null
  );
  
  // States for new chat creation modal/form
  const [isStartingNew, setIsStartingNew] = useState(initialConversations.length === 0);
  const [patientName, setPatientName] = useState("");
  const [isCreating, setIsCreating] = useState(false);

  // States for sending messages
  const [input, setInput] = useState("");
  const [isSending, setIsSending] = useState(false);

  const chatEndRef = useRef<HTMLDivElement | null>(null);

  const activeConv = conversations.find(c => c.id === activeId);

  // Patient personalization simulation states
  const [profileLang, setProfileLang] = useState<string>("English");
  const [profileAge, setProfileAge] = useState<string>("adult");
  const [profileInsurance, setProfileInsurance] = useState<string>("None");

  // Auto scroll to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [activeConv?.messages, isSending]);

  // Handle start chat form submit
  const handleStartChat = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName.trim()) return;

    setIsCreating(true);
    try {
      const newId = await createConversationAction(patientName.trim(), 'WEB');
      
      // Update local state with new blank conversation
      const newConv: Conversation = {
        id: newId,
        patientName: patientName.trim(),
        platform: 'WEB',
        status: 'ACTIVE',
        organizationId: org.id,
        createdAt: new Date().toISOString(),
        messages: []
      };

      setConversations(prev => [newConv, ...prev]);
      setActiveId(newId);
      setIsStartingNew(false);
      setPatientName("");
    } catch (err) {
      console.error(err);
    } finally {
      setIsCreating(false);
    }
  };

  // Handle sending a message
  const handleSendMessage = async (textToSend?: string) => {
    const text = (textToSend || input).trim();
    if (!text || !activeId || isSending) return;

    if (!textToSend) setInput("");
    setIsSending(true);

    // Optimistically update UI with patient message
    const tempUserMsg = {
      id: `temp-${Date.now()}`,
      conversationId: activeId,
      role: 'USER' as const,
      content: text,
      createdAt: new Date().toISOString()
    };

    setConversations(prev => prev.map(c => {
      if (c.id === activeId) {
        return { ...c, messages: [...c.messages, tempUserMsg] };
      }
      return c;
    }));

    try {
      await sendPatientMessageAction(activeId, text, {
        language: profileLang,
        age: profileAge,
        insurance: profileInsurance !== "None" ? profileInsurance : undefined
      });
      
      // Fetch latest state from server actions (since it updates the persistent file DB)
      // Since it's stored in persistent JSON, we can simulate updating our local state
      // by running a simple fetch/refetch or reconstructing the response
      // For responsiveness, let's reload or reconstruct:
      // Since revalidatePath was called, if we had Server Components we'd trigger a router refresh.
      // But in a SPA layout we can fetch all conversations again via a simple server function,
      // or we can reload window/revalidate.
      // Let's reload window or just fetch updated list. Wait, let's write a small API or call action to get conversations!
      // Actually we can add a server action `getConversationsAction` to fetch latest conversations.
      // Let's check: we can reload the window, but that breaks UI transitions.
      // Let's implement a quick polling/fetching hack: we will fetch conversations using a client-side fetch or trigger a fast action:
      // Let's check how we can do it. Let's make window.location.reload() or we can write a function in server actions.
      // Let's define a fast custom server action `getConversationsAction` in actions.ts to return the conversations!
      // That is much cleaner. For now, let's reload the data.
      window.location.reload();
    } catch (err) {
      console.error(err);
      setIsSending(false);
    }
  };

  const getConfidenceColor = (score?: number) => {
    if (!score) return "text-muted-foreground";
    const val = score * 100;
    if (val >= 90) return "text-emerald-500 dark:text-emerald-400";
    if (val >= 70) return "text-amber-500 dark:text-amber-400";
    return "text-rose-500 dark:text-rose-400";
  };

  const suggestions = [
    "Do you accept Delta Dental?",
    "How much does a dental implant cost?",
    "What should I do before my root canal?",
    "Who is Dr. Sarah Jenkins?",
    "What are your opening hours?"
  ];

  return (
    <div className="flex-1 flex flex-col md:flex-row h-full max-w-7xl w-full mx-auto p-4 md:p-6 gap-6">
      
      {/* Sidebar: Chat List */}
      <div className={`w-full md:w-80 flex flex-col bg-card border border-border rounded-2xl shadow-sm overflow-hidden shrink-0 ${
        activeId && !isStartingNew ? "hidden md:flex" : "flex"
      }`}>
        <div className="p-4 border-b border-border flex items-center justify-between bg-muted/40">
          <div className="flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-primary" />
            <h2 className="font-bold text-foreground">Chat History</h2>
          </div>
          <button
            onClick={() => setIsStartingNew(true)}
            className="p-1.5 rounded-lg bg-primary text-primary-foreground hover:opacity-95 transition-opacity"
            title="Start New Conversation"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-2 space-y-1">
          {conversations.length === 0 ? (
            <div className="text-center p-8 text-xs text-muted-foreground">
              No conversations found.
            </div>
          ) : (
            conversations.map(conv => {
              const lastMsg = conv.messages[conv.messages.length - 1];
              const isActive = conv.id === activeId && !isStartingNew;
              return (
                <button
                  key={conv.id}
                  onClick={() => {
                    setActiveId(conv.id);
                    setIsStartingNew(false);
                  }}
                  className={`w-full p-3 rounded-xl text-left border transition-all duration-150 ${
                    isActive
                      ? "bg-primary/5 border-primary text-primary"
                      : "bg-transparent border-transparent hover:bg-muted/50 text-foreground"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-semibold text-xs truncate max-w-[120px]">
                      {conv.patientName}
                    </span>
                    <span className={`text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded ${
                      conv.status === 'ESCALATED'
                        ? "bg-rose-500/10 text-rose-500 border border-rose-500/20"
                        : conv.status === 'RESOLVED'
                        ? "bg-emerald-500/10 text-emerald-500 border border-emerald-500/20"
                        : "bg-blue-500/10 text-blue-500 border border-blue-500/20"
                    }`}>
                      {conv.status}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground truncate">
                    {lastMsg ? lastMsg.content : "New conversation started"}
                  </p>
                  <span className="text-[9px] text-muted-foreground block mt-1.5">
                    {new Date(conv.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </button>
              );
            })
          )}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className={`flex-1 flex flex-col bg-card border border-border rounded-2xl shadow-sm overflow-hidden ${
        !activeId || isStartingNew ? "flex" : "flex"
      }`}>
        
        {isStartingNew ? (
          /* Initial Screen: Start New Chat */
          <div className="flex-1 flex flex-col items-center justify-center p-6 text-center max-w-lg mx-auto space-y-6">
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary animate-float">
              <Sparkles className="w-8 h-8" />
            </div>
            
            <div className="space-y-2">
              <h1 className="text-2xl font-extrabold text-foreground">
                Chat with {org.name} AI Assistant
              </h1>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Our medical AI assistant can answer questions about accepted insurance, surgical preps, treatment recovery guidelines, doctor bios, and office pricing.
              </p>
            </div>

            <form onSubmit={handleStartChat} className="w-full max-w-sm space-y-3">
              <input
                type="text"
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                placeholder="Enter your name to start..."
                className="w-full p-3 rounded-xl border border-border bg-card text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                required
                disabled={isCreating}
              />
              <button
                type="submit"
                disabled={isCreating || !patientName.trim()}
                className="w-full p-3 rounded-xl bg-primary text-primary-foreground font-semibold hover:opacity-95 transition-all text-sm flex items-center justify-center gap-1.5"
              >
                {isCreating ? "Initializing..." : "Start Chatting"}
              </button>
            </form>
          </div>
        ) : (
          /* Active Chat Workspace */
          activeConv && (
            <>
              {/* Active Chat Header */}
              <div className="p-4 border-b border-border bg-muted/40 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setActiveId(null)}
                    className="md:hidden p-1 rounded-lg hover:bg-muted text-muted-foreground"
                  >
                    <ArrowLeft className="w-5 h-5" />
                  </button>
                  <div className="w-9 h-9 bg-primary/10 rounded-full flex items-center justify-center text-primary text-sm font-bold">
                    {activeConv.patientName[0].toUpperCase()}
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-foreground">{activeConv.patientName}</h3>
                    <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      Active Web Session
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full ${
                    activeConv.status === 'ESCALATED'
                      ? "bg-rose-500/10 text-rose-500 border border-rose-500/20"
                      : "bg-blue-500/10 text-blue-500 border border-blue-500/20"
                  }`}>
                    {activeConv.status}
                  </span>
                </div>
              </div>

              {/* Personalization Simulator Bar */}
              <div className="bg-slate-50 dark:bg-slate-900/40 p-3 px-4 border-b border-border flex flex-wrap gap-4 items-center justify-between text-xs font-semibold text-foreground">
                <div className="flex items-center gap-1.5 text-primary text-[10px] font-extrabold uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5" />
                  Simulate Patient Profile
                </div>
                
                <div className="flex flex-wrap gap-4 items-center">
                  <div className="flex items-center gap-1.5">
                    <span className="text-muted-foreground text-[10px]">Language:</span>
                    <div className="flex bg-muted p-0.5 rounded-lg border text-[10px]">
                      <button 
                        type="button" 
                        onClick={() => setProfileLang("English")} 
                        className={`px-2 py-1 rounded-md font-bold transition-all ${profileLang === "English" ? "bg-card text-foreground shadow-xs" : "text-muted-foreground"}`}
                      >
                        🇺🇸 EN
                      </button>
                      <button 
                        type="button" 
                        onClick={() => setProfileLang("Spanish")} 
                        className={`px-2 py-1 rounded-md font-bold transition-all ${profileLang === "Spanish" ? "bg-card text-foreground shadow-xs" : "text-muted-foreground"}`}
                      >
                        🇪🇸 ES
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <span className="text-muted-foreground text-[10px]">Age group:</span>
                    <div className="flex bg-muted p-0.5 rounded-lg border text-[10px]">
                      <button 
                        type="button" 
                        onClick={() => setProfileAge("adult")} 
                        className={`px-2 py-1 rounded-md font-bold transition-all ${profileAge === "adult" ? "bg-card text-foreground shadow-xs" : "text-muted-foreground"}`}
                      >
                        👤 Adult
                      </button>
                      <button 
                        type="button" 
                        onClick={() => setProfileAge("child")} 
                        className={`px-2 py-1 rounded-md font-bold transition-all ${profileAge === "child" ? "bg-card text-foreground shadow-xs" : "text-muted-foreground"}`}
                      >
                        🧸 Kid
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <span className="text-muted-foreground text-[10px]">Insurance:</span>
                    <select 
                      value={profileInsurance}
                      onChange={(e) => setProfileInsurance(e.target.value)}
                      className="p-1 px-1.5 bg-card border rounded-lg text-[10px] font-semibold animate-in fade-in"
                    >
                      <option value="None">None (Cash-pay)</option>
                      <option value="Delta Dental">Delta Dental</option>
                      <option value="MetLife">MetLife</option>
                      <option value="Aetna">Aetna</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Warning Banner for Human Escalation */}
              {activeConv.status === 'ESCALATED' && (
                <div className="bg-rose-50 border-y border-rose-100 dark:bg-rose-950/20 dark:border-rose-900/40 p-3.5 px-4 text-xs text-rose-600 dark:text-rose-400 flex items-start gap-2.5">
                  <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-rose-500" />
                  <div>
                    <span className="font-bold uppercase tracking-wider block mb-0.5">Human Assistance Required</span>
                    Our AI has marked this query for front desk escalation. A medical assistant is reviewing this conversation, or you can call us directly at <span className="font-bold">(555) 019-2834</span>.
                  </div>
                </div>
              )}

              {/* Chat Messages Log */}
              <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
                
                {/* Initial Welcome Bubble */}
                <div className="flex flex-col items-start space-y-1">
                  <span className="text-[10px] font-bold text-primary uppercase tracking-wider">
                    🤖 {org.name} AI
                  </span>
                  <div className="bg-muted rounded-2xl rounded-tl-none p-3.5 text-sm max-w-[85%] text-foreground font-medium border border-border/40 shadow-xs">
                    {org.welcomeMessage}
                  </div>
                </div>

                {activeConv.messages.map((msg) => {
                  const isUser = msg.role === 'USER';
                  return (
                    <div
                      key={msg.id}
                      className={`flex flex-col space-y-1.5 ${isUser ? "items-end" : "items-start"}`}
                    >
                      <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider flex items-center gap-1">
                        {isUser ? (
                          <>
                            <User className="w-3 h-3 text-muted-foreground" />
                            {activeConv.patientName}
                          </>
                        ) : (
                          <>
                            <span>🤖 Clinic Assistant</span>
                          </>
                        )}
                      </span>

                      <div className={`p-4 text-sm leading-relaxed max-w-[85%] font-medium rounded-2xl shadow-xs border ${
                        isUser
                          ? "bg-primary text-primary-foreground border-primary rounded-tr-none"
                          : "bg-card text-foreground border-border/60 rounded-tl-none"
                      }`}>
                        <p>{msg.content}</p>

                        {/* Citation block for assistant messages */}
                        {!isUser && (msg.citations || msg.confidenceScore) && (
                          <div className="border-t border-border/40 mt-3 pt-2.5 flex flex-wrap items-center justify-between text-[11px] text-muted-foreground gap-3">
                            {msg.citations && (
                              <div className="flex items-center gap-1">
                                <BookOpen className="w-3.5 h-3.5 text-primary shrink-0" />
                                <span className="font-semibold text-foreground bg-muted px-1.5 py-0.5 rounded text-[9px] uppercase border">
                                  Source
                                </span>
                                <span className="underline italic truncate max-w-[180px]">
                                  {msg.citations}
                                </span>
                              </div>
                            )}
                            
                            {msg.confidenceScore && (
                              <div className="flex items-center gap-1.5 ml-auto">
                                <span>Confidence score:</span>
                                <span className={`font-extrabold ${getConfidenceColor(msg.confidenceScore)}`}>
                                  {Math.round(msg.confidenceScore * 100)}%
                                </span>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}

                {isSending && (
                  <div className="flex flex-col items-start space-y-1.5">
                    <span className="text-[10px] font-bold text-primary uppercase tracking-wider">
                      🤖 Generating cited answer...
                    </span>
                    <div className="bg-muted rounded-2xl rounded-tl-none p-4 max-w-[85%] flex gap-1 items-center">
                      <span className="w-2 h-2 rounded-full bg-muted-foreground/40 animate-bounce" />
                      <span className="w-2 h-2 rounded-full bg-muted-foreground/40 animate-bounce delay-100" />
                      <span className="w-2 h-2 rounded-full bg-muted-foreground/40 animate-bounce delay-200" />
                    </div>
                  </div>
                )}
                
                <div ref={chatEndRef} />
              </div>

              {/* Suggestions bar */}
              {activeConv.messages.length === 0 && (
                <div className="p-3 border-t border-border bg-slate-50/50 dark:bg-slate-900/10">
                  <div className="flex flex-wrap gap-2">
                    {suggestions.map((s, i) => (
                      <button
                        key={i}
                        onClick={() => handleSendMessage(s)}
                        className="text-xs px-3 py-1.5 rounded-full border border-border bg-card hover:bg-primary/5 hover:border-primary text-muted-foreground hover:text-primary transition-all duration-150 focus:outline-none"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Input Action Form */}
              <div className="p-4 border-t border-border bg-muted/20">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSendMessage();
                  }}
                  className="flex gap-2"
                >
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Type your health or scheduling query here..."
                    className="flex-1 p-3 rounded-xl border border-border bg-card text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                    disabled={isSending}
                    required
                  />
                  <button
                    type="submit"
                    disabled={isSending || !input.trim()}
                    className="p-3 px-4 rounded-xl bg-primary text-primary-foreground font-bold hover:opacity-95 transition-opacity disabled:opacity-50 flex items-center justify-center shrink-0"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </div>
            </>
          )
        )}
      </div>

    </div>
  );
}
