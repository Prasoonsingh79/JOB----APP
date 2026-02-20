"use client";

import { useSession } from "next-auth/react";
import { useState } from "react";
import { Search, MoreVertical, Send, Phone, Video, Paperclip, Smile } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

// Mock Data
const contacts = [
    { id: 999, name: "AI Career Assistant", company: "Velora AI", lastMessage: "How can I help you get hired?", time: "Now", avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=Velora", unread: 0, isAi: true },
    { id: 1, name: "Alice Smith", company: "Tech Corp", lastMessage: "Can we schedule a call?", time: "10:30 AM", avatar: "https://i.pravatar.cc/150?u=1", unread: 2 },
    { id: 2, name: "Bob Johnson", company: "StartUp Inc", lastMessage: "Your application looks great!", time: "Yesterday", avatar: "https://i.pravatar.cc/150?u=2", unread: 0 },
    { id: 3, name: "Charlie Brown", company: "Global Solutions", lastMessage: "Thanks for applying.", time: "Mon", avatar: "https://i.pravatar.cc/150?u=3", unread: 0 },
];

const initialMessages = [
    { id: 1, sender: "AI Career Assistant", text: "Hello! I'm your personal AI Career Coach. Ask me anything about job hunting, resume tips, or interview preparation!", time: "Now", isMe: false, contactId: 999 },
    { id: 2, sender: "Alice Smith", text: "Hi! We reviewed your profile and we're impressed.", time: "10:00 AM", isMe: false, contactId: 1 },
    { id: 3, sender: "Me", text: "Thank you, Alice! I'm very interested in the position.", time: "10:05 AM", isMe: true, contactId: 1 },
    { id: 4, sender: "Alice Smith", text: "Great! Can we schedule a call for tomorrow?", time: "10:30 AM", isMe: false, contactId: 1 },
];

export default function MessagesPage() {
    const { data: session } = useSession();
    const [selectedContact, setSelectedContact] = useState(contacts[0]);
    const [messageInput, setMessageInput] = useState("");
    const [chatHistory, setChatHistory] = useState(initialMessages);
    const [isTyping, setIsTyping] = useState(false);

    if (!session) return <div className="p-8 text-center text-white">Please log in to view messages.</div>;

    // Filter messages for the selected contact
    const currentChat = chatHistory.filter(msg => msg.contactId === selectedContact.id);

    const handleSendMessage = async () => {
        if (!messageInput.trim()) return;

        const newMessage = {
            id: Date.now(),
            sender: "Me",
            text: messageInput,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            isMe: true,
            contactId: selectedContact.id
        };

        setChatHistory(prev => [...prev, newMessage]);
        const currentMessage = messageInput; // Capture current input for API call
        setMessageInput("");

        // AI Logic
        if ((selectedContact as any).isAi) {
            setIsTyping(true);
            try {
                const response = await fetch('/api/chat', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ message: currentMessage })
                });

                const data = await response.json();

                let aiResponseText = data.reply;

                if (!response.ok) {
                    // console.error("AI Error:", data.error);
                    // Fallback if no key is present or error occurs
                    aiResponseText = "I'm currently offline. Please ensure the GEMINI_API_KEY is configured in your .env file to enable my brain.";
                }

                const aiMessage = {
                    id: Date.now() + 1,
                    sender: "AI Career Assistant",
                    text: aiResponseText,
                    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                    isMe: false,
                    contactId: selectedContact.id
                };
                setChatHistory(prev => [...prev, aiMessage]);
            } catch (error) {
                console.error("Chat Error:", error);
                const errorMessage = {
                    id: Date.now() + 1,
                    sender: "AI Career Assistant",
                    text: "Sorry, I encountered a network error. Please try again later.",
                    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                    isMe: false,
                    contactId: selectedContact.id
                };
                setChatHistory(prev => [...prev, errorMessage]);
            } finally {
                setIsTyping(false);
            }
        }
    };

    return (
        <div className="flex h-[calc(100vh-64px)] bg-[#0f172a] text-white overflow-hidden">
            {/* Sidebar (Contacts) */}
            <div className="w-full md:w-80 border-r border-white/10 flex flex-col bg-slate-900/50 backdrop-blur-md">
                <div className="p-4 border-b border-white/10">
                    <h2 className="text-xl font-bold mb-4">Messages</h2>
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
                        <Input placeholder="Search..." className="pl-10 bg-slate-800 border-none text-white focus-visible:ring-1 focus-visible:ring-blue-500" />
                    </div>
                </div>
                <div className="flex-1 overflow-y-auto">
                    {contacts.map((contact) => (
                        <div
                            key={contact.id}
                            onClick={() => setSelectedContact(contact)}
                            className={`flex items-center gap-3 p-4 hover:bg-white/5 cursor-pointer transition-colors border-b border-white/5 ${selectedContact.id === contact.id ? 'bg-blue-500/10 border-l-4 border-l-blue-500' : ''}`}
                        >
                            <div className="relative">
                                <img src={contact.avatar} alt={contact.name} className="w-10 h-10 rounded-full object-cover bg-white/10" />
                                {contact.unread > 0 && <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-[10px] flex items-center justify-center font-bold">{contact.unread}</span>}
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex justify-between items-baseline mb-0.5">
                                    <h3 className={`font-semibold text-sm truncate ${contact.id === 999 ? 'text-blue-400' : ''}`}>{contact.name}</h3>
                                    <span className="text-xs text-gray-500">{contact.time}</span>
                                </div>
                                <p className="text-xs text-gray-400 truncate">{contact.lastMessage}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Chat Area */}
            <div className="flex-1 flex flex-col bg-[#0f172a] relative">
                {/* Chat Header */}
                <div className="h-16 border-b border-white/10 flex items-center justify-between px-6 bg-slate-900/50 backdrop-blur-md">
                    <div className="flex items-center gap-3">
                        <img src={selectedContact.avatar} alt={selectedContact.name} className="w-10 h-10 rounded-full bg-white/10" />
                        <div>
                            <h3 className="font-bold flex items-center gap-2">
                                {selectedContact.name}
                                {(selectedContact as any).isAi && <span className="px-1.5 py-0.5 bg-blue-500 text-[10px] rounded text-white font-normal uppercase">AI Bot</span>}
                            </h3>
                            <p className="text-xs text-blue-400">{selectedContact.company}</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-4 text-gray-400">
                        <Button variant="ghost" size="icon" className="hover:text-white hover:bg-white/5"><Phone className="h-5 w-5" /></Button>
                        <Button variant="ghost" size="icon" className="hover:text-white hover:bg-white/5"><Video className="h-5 w-5" /></Button>
                        <Button variant="ghost" size="icon" className="hover:text-white hover:bg-white/5"><MoreVertical className="h-5 w-5" /></Button>
                    </div>
                </div>

                {/* Messages List */}
                <div className="flex-1 overflow-y-auto p-6 space-y-4">
                    {currentChat.map((msg) => (
                        <div key={msg.id} className={`flex ${msg.isMe ? 'justify-end' : 'justify-start'}`}>
                            <div className={`max-w-[70%] rounded-2xl px-4 py-3 ${msg.isMe ? 'bg-blue-600 text-white rounded-br-none' : 'bg-slate-800 text-gray-200 rounded-bl-none'}`}>
                                <p className="text-sm">{msg.text}</p>
                                <p className={`text-[10px] mt-1 ${msg.isMe ? 'text-blue-200' : 'text-gray-500'} text-right`}>{msg.time}</p>
                            </div>
                        </div>
                    ))}
                    {isTyping && (
                        <div className="flex justify-start animate-in fade-in slide-in-from-bottom-2">
                            <div className="bg-slate-800 text-gray-400 rounded-2xl rounded-bl-none px-4 py-3 text-sm flex items-center gap-1">
                                <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"></span>
                                <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-100"></span>
                                <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-200"></span>
                            </div>
                        </div>
                    )}
                </div>

                {/* Message Input */}
                <div className="p-4 bg-slate-900/50 border-t border-white/10">
                    <div className="flex items-center gap-2 bg-slate-800 rounded-full px-4 py-2 border border-white/5 focus-within:border-blue-500/50 transition-colors">
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-400 hover:text-white hover:bg-transparent -ml-2"><Paperclip className="h-5 w-5" /></Button>
                        <input
                            type="text"
                            className="flex-1 bg-transparent border-none focus:outline-none text-sm text-white placeholder-gray-500"
                            placeholder="Type a message..."
                            value={messageInput}
                            onChange={(e) => setMessageInput(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                        />
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-400 hover:text-white hover:bg-transparent"><Smile className="h-5 w-5" /></Button>
                        <Button
                            size="icon"
                            className="h-8 w-8 bg-blue-600 hover:bg-blue-500 rounded-full text-white ml-2"
                            onClick={handleSendMessage}
                        >
                            <Send className="h-4 w-4" />
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}
