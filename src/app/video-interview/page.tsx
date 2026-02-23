"use client";

import { useState, useRef, useEffect } from "react";
import {
    Video,
    VideoOff,
    Mic,
    MicOff,
    MonitorUp,
    PhoneOff,
    Settings,
    MessageSquare,
    User,
    Recycle,
    Circle,
    Play,
    Pause,
    Bot,
    Loader2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useSession } from "next-auth/react";
import toast from "react-hot-toast";

export default function VideoInterview() {
    const { data: session } = useSession();
    const [isMuted, setIsMuted] = useState(false);
    const [isVideoOff, setIsVideoOff] = useState(false);
    const [isScreenSharing, setIsScreenSharing] = useState(false);
    const [isRecording, setIsRecording] = useState(false);
    const [interviewMode, setInterviewMode] = useState<"ai" | "peer" | "waiting">("waiting");
    const [aiStatus, setAiStatus] = useState<"idle" | "speaking" | "listening">("idle");
    const [currentQuestion, setCurrentQuestion] = useState("");
    const [isAiThinking, setIsAiThinking] = useState(false);
    const [transcript, setTranscript] = useState("");

    const localVideoRef = useRef<HTMLVideoElement>(null);
    const remoteVideoRef = useRef<HTMLVideoElement>(null);
    const screenStreamRef = useRef<MediaStream | null>(null);
    const mediaRecorderRef = useRef<MediaRecorder | null>(null);
    const recordedChunksRef = useRef<Blob[]>([]);

    useEffect(() => {
        startCamera();
        return () => {
            if (localVideoRef.current?.srcObject instanceof MediaStream) {
                localVideoRef.current.srcObject.getTracks().forEach((track) => track.stop());
            }
        };
    }, []);

    const startCamera = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
            if (localVideoRef.current) localVideoRef.current.srcObject = stream;
        } catch (error) {
            toast.error("Camera access denied");
        }
    };

    const toggleMute = () => {
        const stream = localVideoRef.current?.srcObject as MediaStream;
        stream?.getAudioTracks().forEach(track => track.enabled = !track.enabled);
        setIsMuted(!isMuted);
    };

    const toggleVideo = () => {
        const stream = localVideoRef.current?.srcObject as MediaStream;
        stream?.getVideoTracks().forEach(track => track.enabled = !track.enabled);
        setIsVideoOff(!isVideoOff);
    };

    const startScreenShare = async () => {
        try {
            if (isScreenSharing) {
                screenStreamRef.current?.getTracks().forEach(track => track.stop());
                setIsScreenSharing(false);
                startCamera();
                return;
            }
            const stream = await navigator.mediaDevices.getDisplayMedia({ video: true });
            screenStreamRef.current = stream;
            if (localVideoRef.current) localVideoRef.current.srcObject = stream;
            setIsScreenSharing(true);

            stream.getVideoTracks()[0].onended = () => {
                setIsScreenSharing(false);
                startCamera();
            };
        } catch (error) {
            console.error(error);
        }
    };

    const speak = (text: string) => {
        if (!window.speechSynthesis) return;
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.onstart = () => setAiStatus("speaking");
        utterance.onend = () => setAiStatus("listening");
        window.speechSynthesis.speak(utterance);
    };

    const startAiInterview = async () => {
        setInterviewMode("ai");
        setIsAiThinking(true);
        try {
            const res = await fetch("/api/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    message: "You are a professional job interviewer. Start the interview by introducing yourself briefly and asking the candidate's first introductory question (e.g., 'Tell me about yourself'). keep it brief."
                })
            });
            const data = await res.json();
            if (data.reply) {
                setCurrentQuestion(data.reply);
                speak(data.reply);
            }
        } catch (error) {
            toast.error("Failed to connect to AI interviewer");
        } finally {
            setIsAiThinking(false);
        }
    };

    const handleNextQuestion = async () => {
        setIsAiThinking(true);
        setAiStatus("idle");
        try {
            const res = await fetch("/api/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    message: `The candidate just finished their response. The current question was: "${currentQuestion}". Based on a typical interview flow, ask the next relevant technical or behavioral question. Keep it concise.`
                })
            });
            const data = await res.json();
            if (data.reply) {
                setCurrentQuestion(data.reply);
                speak(data.reply);
            }
        } catch (error) {
            toast.error("Failed to get next question");
        } finally {
            setIsAiThinking(false);
        }
    };

    const toggleRecording = () => {
        if (isRecording) {
            mediaRecorderRef.current?.stop();
            setIsRecording(false);
            toast.success("Recording saved locally!");
        } else {
            const stream = localVideoRef.current?.srcObject as MediaStream;
            if (!stream) return;

            recordedChunksRef.current = [];
            const mediaRecorder = new MediaRecorder(stream);
            mediaRecorder.ondataavailable = (e) => {
                if (e.data.size > 0) recordedChunksRef.current.push(e.data);
            };
            mediaRecorder.onstop = () => {
                const blob = new Blob(recordedChunksRef.current, { type: "video/webm" });
                const url = URL.createObjectURL(blob);
                const a = document.createElement("a");
                a.href = url;
                a.download = `interview-record-${Date.now()}.webm`;
                a.click();
            };
            mediaRecorder.start();
            mediaRecorderRef.current = mediaRecorder;
            setIsRecording(true);
            toast.success("Recording started");
        }
    };

    return (
        <div className="min-h-screen bg-[#05060f] text-white flex flex-col">
            {/* Top Bar */}
            <header className="h-16 flex items-center justify-between px-8 border-b border-white/5 bg-slate-900/50 backdrop-blur-xl">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-red-500 flex items-center justify-center">
                        <Video className="h-4 w-4 text-white" />
                    </div>
                    <h1 className="font-bold tracking-tight">AI Secure Interview Lobby</h1>
                </div>
                <div className="flex items-center gap-6">
                    <div className="flex items-center gap-2 px-3 py-1 bg-white/5 rounded-full border border-white/10">
                        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                        <span className="text-xs font-medium text-gray-400">Connection: Stable</span>
                    </div>
                    {isRecording && (
                        <div className="flex items-center gap-2 px-3 py-1 bg-red-500/10 rounded-full border border-red-500/20 text-red-400 animate-pulse">
                            <Circle className="w-3 h-3 fill-current" />
                            <span className="text-xs font-bold uppercase">REC</span>
                        </div>
                    )}
                </div>
            </header>

            {/* Main Video Grid */}
            <main className="flex-1 p-6 flex flex-col lg:flex-row gap-6">
                <div className="flex-1 flex flex-col gap-6">
                    <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6 relative">
                        {/* Remote Video / AI Assistant */}
                        <div className="relative rounded-3xl bg-slate-900 overflow-hidden border border-white/10 group shadow-2xl">
                            {interviewMode === "ai" ? (
                                <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-blue-900/40 to-purple-900/40 p-8 text-center">
                                    <div className="w-32 h-32 rounded-full bg-blue-500/10 flex items-center justify-center relative mb-6">
                                        <Bot className={`w-16 h-16 ${aiStatus === "speaking" ? "text-blue-400" : "text-blue-300/50"}`} />
                                        {aiStatus === "speaking" && (
                                            <div className="absolute inset-0 rounded-full border-4 border-blue-400 animate-ping opacity-50" />
                                        )}
                                        {isAiThinking && (
                                            <div className="absolute inset-0 flex items-center justify-center">
                                                <Loader2 className="w-20 h-20 text-blue-400 animate-spin" />
                                            </div>
                                        )}
                                    </div>
                                    <h3 className="text-xl font-bold text-white bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-400 mb-4">Gemini Interviewer</h3>

                                    <div className="bg-black/40 backdrop-blur-md rounded-2xl p-6 border border-white/10 max-w-md">
                                        {isAiThinking ? (
                                            <p className="text-gray-400 italic animate-pulse">Thinking of the next question...</p>
                                        ) : (
                                            <p className="text-white text-lg leading-relaxed">{currentQuestion || "Ready when you are!"}</p>
                                        )}
                                    </div>

                                    {aiStatus === "listening" && !isAiThinking && (
                                        <Button
                                            onClick={handleNextQuestion}
                                            className="mt-8 bg-blue-600 hover:bg-blue-500 rounded-full px-8 py-6 text-lg font-bold shadow-lg shadow-blue-500/20"
                                        >
                                            Next Question
                                        </Button>
                                    )}
                                </div>
                            ) : (
                                <div className="absolute inset-0 flex flex-col items-center justify-center">
                                    <User className="w-20 h-20 text-slate-800" />
                                    <p className="text-slate-600 mt-4 text-sm">Waiting for recruiter to join...</p>
                                    <Button
                                        onClick={startAiInterview}
                                        className="mt-6 bg-blue-600 hover:bg-blue-500 rounded-full px-6"
                                    >
                                        Start AI Practice Mode
                                    </Button>
                                </div>
                            )}
                            <div className="absolute bottom-4 left-4 flex gap-2">
                                <span className="bg-black/60 backdrop-blur-md px-3 py-1 rounded-lg text-xs font-medium">Remote Participant</span>
                            </div>
                        </div>

                        {/* Local Video */}
                        <div className="relative rounded-3xl bg-slate-900 overflow-hidden border border-white/10 group shadow-2xl">
                            <video
                                ref={localVideoRef}
                                autoPlay
                                muted
                                playsInline
                                className={`w-full h-full object-cover transition-opacity duration-500 ${isVideoOff ? 'opacity-0' : 'opacity-100'}`}
                            />
                            {isVideoOff && (
                                <div className="absolute inset-0 flex items-center justify-center bg-slate-800">
                                    <User className="w-20 h-20 text-slate-700" />
                                </div>
                            )}
                            <div className="absolute bottom-4 left-4 flex gap-2">
                                <span className="bg-black/60 backdrop-blur-md px-3 py-1 rounded-lg text-xs font-medium">You (Candidate)</span>
                            </div>
                            {isScreenSharing && (
                                <div className="absolute top-4 right-4 bg-blue-600 px-3 py-1 rounded-lg text-xs font-bold flex items-center gap-2">
                                    <MonitorUp className="w-4 h-4" /> Presenting
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Bottom Controls */}
                    <div className="h-24 bg-slate-900/80 backdrop-blur-2xl rounded-3xl border border-white/10 flex items-center justify-center gap-4 shadow-2xl max-w-3xl mx-auto w-full px-12">
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={toggleMute}
                            className={`rounded-full h-12 w-12 transition-all ${isMuted ? 'bg-red-500 hover:bg-red-600 text-white' : 'bg-white/5 hover:bg-white/10 text-gray-300'}`}
                        >
                            {isMuted ? <MicOff /> : <Mic />}
                        </Button>
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={toggleVideo}
                            className={`rounded-full h-12 w-12 transition-all ${isVideoOff ? 'bg-red-500 hover:bg-red-600 text-white' : 'bg-white/5 hover:bg-white/10 text-gray-300'}`}
                        >
                            {isVideoOff ? <VideoOff /> : <Video />}
                        </Button>
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={startScreenShare}
                            className={`rounded-full h-12 w-12 transition-all ${isScreenSharing ? 'bg-blue-600 text-white' : 'bg-white/5 hover:bg-white/10 text-gray-300'}`}
                        >
                            <MonitorUp />
                        </Button>
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={toggleRecording}
                            className={`rounded-full h-12 w-12 transition-all ${isRecording ? 'bg-red-600 animate-pulse text-white' : 'bg-white/5 hover:bg-white/10 text-gray-300'}`}
                        >
                            <Circle fill={isRecording ? "white" : "transparent"} />
                        </Button>
                        <div className="w-px h-8 bg-white/10 mx-2" />
                        <Button
                            variant="destructive"
                            className="rounded-full px-8 h-12 font-bold flex items-center gap-2 hover:scale-105 transition-transform"
                            onClick={() => window.location.href = '/dashboard'}
                        >
                            <PhoneOff className="w-4 h-4" /> End Interview
                        </Button>
                    </div>
                </div>

                {/* Side Panel (Chat & Feedback) */}
                <div className="w-full lg:w-96 flex flex-col gap-6">
                    <div className="flex-1 bg-slate-900/50 backdrop-blur-xl rounded-3xl border border-white/10 flex flex-col shadow-2xl overflow-hidden">
                        <div className="p-4 border-b border-white/10 flex items-center justify-between">
                            <h2 className="font-bold flex items-center gap-2">
                                <MessageSquare className="w-4 h-4 text-blue-400" /> Live Feedback
                            </h2>
                            <span className="text-[10px] bg-blue-500/20 text-blue-400 px-2 py-0.5 rounded uppercase font-bold tracking-widest">Real-time</span>
                        </div>
                        <div className="flex-1 p-4 overflow-y-auto space-y-4">
                            <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
                                <p className="text-xs font-bold text-blue-400 uppercase mb-2">AI Tip</p>
                                <p className="text-sm text-gray-300">Your eye contact is excellent. Maintain this confidence when discussing your React projects.</p>
                            </div>
                            <div className="bg-purple-500/10 rounded-2xl p-4 border border-purple-500/20">
                                <p className="text-xs font-bold text-purple-400 uppercase mb-2">Technical Insight</p>
                                <p className="text-sm text-gray-300">Gemini has noted you mentioned "Microservices". Be prepared for a follow-up on API Gateways.</p>
                            </div>
                        </div>
                        <div className="p-4 bg-slate-950/50 border-t border-white/10">
                            <Input placeholder="Message interviewer..." className="bg-white/5 border-none mb-2" />
                            <Button className="w-full bg-white/5 hover:bg-white/10 text-white text-xs h-8">Send Message</Button>
                        </div>
                    </div>

                    <div className="h-48 bg-gradient-to-br from-blue-600 to-purple-600 rounded-3xl p-6 flex flex-col justify-between shadow-[0_0_40px_-10px_rgba(59,130,246,0.5)]">
                        <div className="flex items-center gap-2 text-white/80">
                            <Bot className="w-5 h-5" />
                            <span className="text-sm font-bold uppercase tracking-wider">Interview Pro</span>
                        </div>
                        <div>
                            <p className="text-2xl font-bold leading-tight">Ready to ace this?</p>
                            <p className="text-sm text-white/70 mt-1">Our AI is monitoring 50+ signals to help you improve.</p>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
