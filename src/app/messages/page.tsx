"use client";

import { useSession } from "next-auth/react";
import { useState, useEffect, useRef } from "react";
import {
    Search,
    MoreVertical,
    Send,
    Phone,
    Video,
    Paperclip,
    Smile,
    Calendar,
    User as UserIcon,
    Loader2,
    Check,
    Smartphone
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import toast from "react-hot-toast";

// Types
interface Contact {
    _id: string;
    name: string;
    image?: string;
    role: string;
    lastMessage?: string;
    time?: Date | null;
    isAi?: boolean;
    company?: string;
}

interface Message {
    _id: string;
    senderId: string;
    receiverId: string;
    content: string;
    createdAt: string;
    isMe: boolean;
}

export default function MessagesPage() {
    const { data: session } = useSession();
    const [contacts, setContacts] = useState<Contact[]>([]);
    const [selectedContact, setSelectedContact] = useState<Contact | null>(null);
    const [messages, setMessages] = useState<any[]>([]);
    const [messageInput, setMessageInput] = useState("");
    const [isLoadingContacts, setIsLoadingContacts] = useState(true);
    const [isLoadingMessages, setIsLoadingMessages] = useState(false);
    const [isTyping, setIsTyping] = useState(false);
    const [showScheduleModal, setShowScheduleModal] = useState(false);
    const [scheduleData, setScheduleData] = useState({ date: "", time: "", mobile: "" });
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    // Fetch Contacts
    const fetchContacts = async () => {
        try {
            const res = await fetch("/api/messages/contacts");
            if (res.ok) {
                const data = await res.json();
                const aiContact: Contact = {
                    _id: "999",
                    name: "AI Career Assistant",
                    role: "AI Bot",
                    lastMessage: "How can I help you?",
                    image: "https://api.dicebear.com/7.x/bottts/svg?seed=Velora",
                    isAi: true,
                    company: "Velora AI"
                };
                setContacts([aiContact, ...data]);
                if (!selectedContact) {
                    setSelectedContact(aiContact);
                }
            }
        } catch (error) {
            console.error("Failed to fetch contacts", error);
        } finally {
            setIsLoadingContacts(false);
        }
    };

    // Fetch Messages
    const fetchMessages = async (contactId: string) => {
        if (contactId === "999") {
            setMessages([
                {
                    _id: "init",
                    senderId: "999",
                    content: "Hello! I'm your personal AI Career Coach. Ask me anything about job hunting, resume tips, or interview preparation!",
                    createdAt: new Date().toISOString(),
                    isMe: false
                }
            ]);
            return;
        }

        setIsLoadingMessages(true);
        try {
            const res = await fetch(`/api/messages?contactId=${contactId}`);
            if (res.ok) {
                const data = await res.json();
                setMessages(data.map((m: any) => ({
                    ...m,
                    isMe: m.senderId === session?.user?.id
                })));
            }
        } catch (error) {
            toast.error("Failed to load chat history");
        } finally {
            setIsLoadingMessages(false);
        }
    };

    useEffect(() => {
        if (session) fetchContacts();
    }, [session]);

    useEffect(() => {
        if (selectedContact) fetchMessages(selectedContact._id);
    }, [selectedContact?._id]);

    // Real-time Simulation (Polling)
    useEffect(() => {
        if (!selectedContact || selectedContact._id === "999") return;

        const interval = setInterval(() => {
            fetchMessages(selectedContact._id);
        }, 5000);

        return () => clearInterval(interval);
    }, [selectedContact?._id]);

    const handleSendMessage = async (contentOverride?: string, typeOverride: string = "text") => {
        const content = contentOverride || messageInput.trim();
        if (!content || !selectedContact) return;

        if (!contentOverride) setMessageInput("");

        const newMessage = {
            _id: Date.now().toString(),
            senderId: session?.user?.id,
            receiverId: selectedContact._id,
            content,
            type: typeOverride,
            createdAt: new Date().toISOString(),
            isMe: true
        };
        setMessages(prev => [...prev, newMessage]);

        if (selectedContact.isAi) {
            setIsTyping(true);
            try {
                const res = await fetch("/api/chat", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ message: content })
                });
                const data = await res.json();
                const aiMsg = {
                    _id: Date.now().toString() + "-ai",
                    senderId: "999",
                    content: data.reply || "I'm sorry, I'm having trouble thinking right now.",
                    createdAt: new Date().toISOString(),
                    isMe: false
                };
                setMessages(prev => [...prev, aiMsg]);
            } catch (error) {
                toast.error("AI Assistant failed to respond");
            } finally {
                setIsTyping(false);
            }
        } else {
            try {
                await fetch("/api/messages", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        receiverId: selectedContact._id,
                        content,
                        type: typeOverride
                    })
                });
            } catch (error) {
                toast.error("Failed to send message");
            }
        }
    };

    const handleScheduleInterview = async () => {
        if (!scheduleData.date || !scheduleData.time || !scheduleData.mobile) {
            toast.error("Please fill all scheduling details");
            return;
        }

        const inviteMsg = `🗓️ INTERVIEW INVITE: I would like to schedule an interview with you on ${scheduleData.date} at ${scheduleData.time}. Please confirm. My contact: ${scheduleData.mobile}`;

        await handleSendMessage(inviteMsg, "interview");
        setShowScheduleModal(false);
        toast.success("Interview invite sent!");
    };

    if (!session) return <div className="p-8 text-center text-white">Please log in to view messages.</div>;

    return (
        <div className="flex h-[calc(100vh-64px)] bg-[#0f172a] text-white overflow-hidden relative">
            {/* Sidebar (Contacts) */}
            <div className="w-full md:w-80 border-r border-white/10 flex flex-col bg-slate-900/50 backdrop-blur-md">
                <div className="p-4 border-b border-white/10">
                    <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                        Messages
                        {isLoadingContacts && <Loader2 className="w-4 h-4 animate-spin text-blue-400" />}
                    </h2>
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
                        <Input placeholder="Search..." className="pl-10 bg-slate-800 border-none text-white focus-visible:ring-1 focus-visible:ring-blue-500" />
                    </div>
                </div>
                <div className="flex-1 overflow-y-auto">
                    {contacts.map((contact) => (
                        <div
                            key={contact._id}
                            onClick={() => setSelectedContact(contact)}
                            className={`flex items-center gap-3 p-4 hover:bg-white/5 cursor-pointer transition-colors border-b border-white/5 ${selectedContact?._id === contact._id ? 'bg-blue-500/10 border-l-4 border-l-blue-500' : ''}`}
                        >
                            <div className="relative">
                                {contact.image ? (
                                    <img src={contact.image} alt={contact.name} className="w-10 h-10 rounded-full object-cover bg-white/10" />
                                ) : (
                                    <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center border border-white/10">
                                        <UserIcon className="w-5 h-5 text-gray-400" />
                                    </div>
                                )}
                                {contact.isAi && <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 rounded-full border-2 border-slate-900" />}
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex justify-between items-baseline mb-0.5">
                                    <h3 className={`font-semibold text-sm truncate ${contact.isAi ? 'text-blue-400' : 'text-white'}`}>{contact.name}</h3>
                                    {contact.time && <span className="text-[10px] text-gray-500">{new Date(contact.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>}
                                </div>
                                <p className="text-xs text-gray-400 truncate">{contact.lastMessage || "No messages yet"}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Chat Area */}
            <div className="flex-1 flex flex-col bg-[#0f172a] relative">
                {selectedContact ? (
                    <>
                        {/* Chat Header */}
                        <div className="h-16 border-b border-white/10 flex items-center justify-between px-6 bg-slate-900/50 backdrop-blur-md sticky top-0 z-10">
                            <div className="flex items-center gap-3">
                                {selectedContact.image ? (
                                    <img src={selectedContact.image} alt={selectedContact.name} className="w-10 h-10 rounded-full bg-white/10" />
                                ) : (
                                    <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center border border-white/10">
                                        <UserIcon className="w-5 h-5 text-gray-400" />
                                    </div>
                                )}
                                <div>
                                    <h3 className="font-bold flex items-center gap-2">
                                        {selectedContact.name}
                                        {selectedContact.isAi && <span className="px-1.5 py-0.5 bg-blue-500 text-[10px] rounded text-white font-normal uppercase">AI Bot</span>}
                                    </h3>
                                    <p className="text-xs text-blue-400 capitalize">{selectedContact.role} {selectedContact.company ? `• ${selectedContact.company}` : ''}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2 md:gap-4 text-gray-400">
                                {session.user.role === 'recruiter' && !selectedContact.isAi && (
                                    <Button
                                        onClick={() => setShowScheduleModal(true)}
                                        className="bg-green-600/10 hover:bg-green-600/20 text-green-400 border border-green-600/30 hidden md:flex items-center gap-2"
                                    >
                                        <Calendar className="h-4 w-4" /> Schedule
                                    </Button>
                                )}
                                <Button variant="ghost" size="icon" className="hover:text-white hover:bg-white/5"><Phone className="h-5 w-5" /></Button>
                                <Button variant="ghost" size="icon" className="hover:text-white hover:bg-white/5"><Video className="h-5 w-5" /></Button>
                                <Button variant="ghost" size="icon" className="hover:text-white hover:bg-white/5"><MoreVertical className="h-5 w-5" /></Button>
                            </div>
                        </div>

                        {/* Messages List */}
                        <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gradient-to-b from-transparent to-blue-900/5">
                            {isLoadingMessages ? (
                                <div className="flex justify-center py-20"><Loader2 className="w-8 h-8 animate-spin text-blue-500" /></div>
                            ) : (
                                messages.map((msg) => (
                                    <div key={msg._id} className={`flex ${msg.isMe ? 'justify-end' : 'justify-start'}`}>
                                        <div className={`max-w-[80%] rounded-2xl px-4 py-3 shadow-md ${msg.type === 'interview'
                                            ? 'bg-gradient-to-br from-green-600 to-emerald-700 text-white border-2 border-green-400/30'
                                            : msg.isMe
                                                ? 'bg-blue-600 text-white rounded-br-none'
                                                : 'bg-slate-800 text-gray-200 rounded-bl-none border border-white/5'
                                            }`}>
                                            {msg.type === 'interview' && (
                                                <div className="flex items-center gap-2 mb-2 pb-2 border-b border-white/20">
                                                    <Calendar className="w-4 h-4" />
                                                    <span className="text-xs font-bold uppercase tracking-wider">Interview invitation</span>
                                                </div>
                                            )}
                                            <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                                            <div className="flex items-center justify-end gap-1 mt-1">
                                                <p className={`text-[9px] ${msg.isMe || msg.type === 'interview' ? 'text-blue-100' : 'text-gray-500'}`}>
                                                    {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                </p>
                                                {msg.isMe && <Check className="w-3 h-3 text-blue-100" />}
                                            </div>
                                        </div>
                                    </div>
                                ))
                            )}
                            {isTyping && (
                                <div className="flex justify-start">
                                    <div className="bg-slate-800 text-gray-400 rounded-2xl rounded-bl-none px-4 py-3 text-sm flex items-center gap-1">
                                        <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce"></span>
                                        <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                                        <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                                    </div>
                                </div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Message Input */}
                        <div className="p-4 bg-slate-900/80 backdrop-blur-md border-t border-white/10 sticky bottom-0">
                            <div className="flex items-center gap-2 bg-slate-800 rounded-full px-4 py-2 border border-white/5 focus-within:border-blue-500/50 transition-all shadow-inner">
                                <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-400 hover:text-white hover:bg-transparent -ml-2"><Paperclip className="h-5 w-5" /></Button>
                                <input
                                    type="text"
                                    className="flex-1 bg-transparent border-none focus:outline-none text-sm text-white placeholder-gray-500 px-2"
                                    placeholder="Type a message..."
                                    value={messageInput}
                                    onChange={(e) => setMessageInput(e.target.value)}
                                    onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                                />
                                <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-400 hover:text-white hover:bg-transparent"><Smile className="h-5 w-5" /></Button>
                                <Button
                                    size="icon"
                                    disabled={!messageInput.trim()}
                                    className="h-9 w-9 bg-blue-600 hover:bg-blue-500 rounded-full text-white ml-2 shadow-lg shadow-blue-500/20 disabled:opacity-50 transition-all active:scale-95"
                                    onClick={() => handleSendMessage()}
                                >
                                    <Send className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>
                    </>
                ) : (
                    <div className="flex-1 flex flex-col items-center justify-center text-gray-500 p-8 text-center">
                        <div className="w-20 h-20 rounded-full bg-slate-800 flex items-center justify-center mb-6">
                            <svg className="w-10 h-10 text-slate-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-bold text-white mb-2">Your Conversations</h3>
                        <p className="max-w-xs">Select a contact from the sidebar to start messaging or ask the AI Assistant for career advice.</p>
                    </div>
                )}
            </div>

            {/* Schedule Modal */}
            {showScheduleModal && (
                <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
                    <div className="bg-slate-900 border border-white/10 rounded-3xl p-8 max-w-md w-full shadow-2xl animate-in zoom-in-95">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-3 bg-green-600/10 rounded-2xl text-green-400">
                                <Calendar className="w-6 h-6" />
                            </div>
                            <h3 className="text-2xl font-bold text-white">Schedule Interview</h3>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block">Interview Date</label>
                                <Input
                                    type="date"
                                    className="bg-slate-800 border-white/5 text-white"
                                    value={scheduleData.date}
                                    onChange={(e) => setScheduleData({ ...scheduleData, date: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block">Interview Time</label>
                                <Input
                                    type="time"
                                    className="bg-slate-800 border-white/5 text-white"
                                    value={scheduleData.time}
                                    onChange={(e) => setScheduleData({ ...scheduleData, time: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block flex items-center gap-2">
                                    <Smartphone className="w-3 h-3" /> Candidate's Mobile (for SMS)
                                </label>
                                <Input
                                    placeholder="+1 234 567 890"
                                    className="bg-slate-800 border-white/5 text-white"
                                    value={scheduleData.mobile}
                                    onChange={(e) => setScheduleData({ ...scheduleData, mobile: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="flex gap-3 mt-8">
                            <Button variant="ghost" className="flex-1 text-gray-400 hover:text-white hover:bg-white/5" onClick={() => setShowScheduleModal(false)}>Cancel</Button>
                            <Button className="flex-1 bg-green-600 hover:bg-green-500 text-white font-bold" onClick={handleScheduleInterview}>Send Invite</Button>
                        </div>
                        <p className="text-[10px] text-gray-600 mt-4 text-center italic">
                            Sending this invite will trigger a real-time SMS alert to the candidate's mobile number.
                        </p>
                    </div>
                </div>
            )}
        </div>
    );
}
