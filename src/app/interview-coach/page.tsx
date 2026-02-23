"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    MessageSquare,
    Send,
    User,
    Bot,
    Brain,
    Award,
    RefreshCcw,
    Sparkles,
    ChevronRight,
    Loader2
} from "lucide-react";
import toast from "react-hot-toast";

interface Message {
    role: "user" | "bot";
    content: string;
}

export default function InterviewCoach() {
    const [messages, setMessages] = useState<Message[]>([
        {
            role: "bot",
            content: "Hi! I'm your AI Interview Coach. I can help you practice for your next job interview. Which role or company are you preparing for today?"
        }
    ]);
    const [input, setInput] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [sessionStarted, setSessionStarted] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSendMessage = async (e?: React.FormEvent) => {
        e?.preventDefault();
        if (!input.trim() || isLoading) return;

        const userMessage = input.trim();
        setInput("");
        setMessages(prev => [...prev, { role: "user", content: userMessage }]);
        setIsLoading(true);

        try {
            const response = await fetch("/api/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    message: `Keep in mind you are an expert AI Interview Coach. The user is practicing for an interview. Help them prepare by asking relevant questions, giving feedback on their answers, and providing tips. Their current input is: ${userMessage}`
                }),
            });

            const data = await response.json();
            if (data.reply) {
                setMessages(prev => [...prev, { role: "bot", content: data.reply }]);
                if (!sessionStarted) setSessionStarted(true);
            } else {
                toast.error(data.error || "Failed to get response");
            }
        } catch (error) {
            toast.error("An error occurred. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950 pt-20 pb-10">
            <div className="max-w-4xl mx-auto px-4">
                {/* Header Section */}
                <div className="mb-8 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-sm font-medium mb-4"
                    >
                        <Sparkles className="w-4 h-4" />
                        AI-Powered Career Tools
                    </motion.div>
                    <h1 className="text-4xl font-bold text-neutral-900 dark:text-white mb-2">
                        AI Interview Coach
                    </h1>
                    <p className="text-neutral-600 dark:text-neutral-400">
                        Practice mock interviews and get instant feedback with our advanced AI.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                    {/* Sidebar / Stats */}
                    <div className="lg:col-span-1 space-y-4">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="p-5 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-sm"
                        >
                            <h3 className="text-sm font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider mb-4">
                                Interview Tips
                            </h3>
                            <ul className="space-y-3">
                                {[
                                    "Use the STAR method",
                                    "Keep it concise",
                                    "Show your impact",
                                    "Be authentic"
                                ].map((tip, i) => (
                                    <li key={i} className="flex items-center gap-2 text-sm text-neutral-700 dark:text-neutral-300">
                                        <Award className="w-4 h-4 text-yellow-500" />
                                        {tip}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1 }}
                            className="p-5 rounded-2xl bg-blue-600 shadow-lg shadow-blue-500/20 text-white"
                        >
                            <Brain className="w-8 h-8 mb-3" />
                            <h3 className="font-bold mb-1">Coach Smart Mode</h3>
                            <p className="text-xs text-blue-100">
                                The AI analyzes your tone and content for professional quality.
                            </p>
                        </motion.div>
                    </div>

                    {/* Chat Interface */}
                    <div className="lg:col-span-3">
                        <div className="flex flex-col h-[600px] bg-white dark:bg-neutral-900 rounded-3xl border border-neutral-200 dark:border-neutral-800 shadow-xl overflow-hidden">
                            {/* Chat Header */}
                            <div className="px-6 py-4 border-b border-neutral-100 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-800/50 flex justify-between items-center">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center">
                                        <Bot className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-neutral-900 dark:text-white text-sm">Coach Gemini</h3>
                                        <div className="flex items-center gap-1">
                                            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                                            <span className="text-[10px] text-neutral-500 uppercase font-bold tracking-tight">Active Session</span>
                                        </div>
                                    </div>
                                </div>
                                <button
                                    onClick={() => setMessages([{ role: "bot", content: "Hi! I'm your AI Interview Coach. I can help you practice for your next job interview. Which role or company are you preparing for today?" }])}
                                    className="p-2 rounded-lg hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-colors"
                                >
                                    <RefreshCcw className="w-4 h-4 text-neutral-500" />
                                </button>
                            </div>

                            {/* Chat Body */}
                            <div className="flex-1 overflow-y-auto p-6 space-y-6">
                                <AnimatePresence initial={false}>
                                    {messages.map((msg, i) => (
                                        <motion.div
                                            key={i}
                                            initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                            animate={{ opacity: 1, y: 0, scale: 1 }}
                                            className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                                        >
                                            <div
                                                className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm shadow-sm ${msg.role === "user"
                                                        ? "bg-blue-600 text-white rounded-tr-none"
                                                        : "bg-neutral-100 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200 rounded-tl-none border border-neutral-200 dark:border-neutral-700"
                                                    }`}
                                            >
                                                {msg.content}
                                            </div>
                                        </motion.div>
                                    ))}
                                    {isLoading && (
                                        <motion.div
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            className="flex justify-start"
                                        >
                                            <div className="bg-neutral-100 dark:bg-neutral-800 rounded-2xl rounded-tl-none px-4 py-3 border border-neutral-200 dark:border-neutral-700">
                                                <div className="flex gap-1">
                                                    <span className="w-1.5 h-1.5 bg-neutral-400 rounded-full animate-bounce" />
                                                    <span className="w-1.5 h-1.5 bg-neutral-400 rounded-full animate-bounce [animation-delay:0.2s]" />
                                                    <span className="w-1.5 h-1.5 bg-neutral-400 rounded-full animate-bounce [animation-delay:0.4s]" />
                                                </div>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                                <div ref={messagesEndRef} />
                            </div>

                            {/* Input Area */}
                            <div className="p-4 bg-neutral-50 dark:bg-neutral-800/30 border-t border-neutral-100 dark:border-neutral-800">
                                <form onSubmit={handleSendMessage} className="relative flex items-center gap-2">
                                    <input
                                        type="text"
                                        value={input}
                                        onChange={(e) => setInput(e.target.value)}
                                        placeholder="Type your response..."
                                        disabled={isLoading}
                                        className="flex-1 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 rounded-xl px-4 py-3 pr-12 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all disabled:opacity-50"
                                    />
                                    <button
                                        type="submit"
                                        disabled={!input.trim() || isLoading}
                                        className="absolute right-2 p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all disabled:opacity-50 disabled:scale-95 shadow-lg shadow-blue-500/20"
                                    >
                                        {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
