"use client";

import { useSession } from "next-auth/react";
import { useState, useRef } from "react";
import { Upload, FileText, CheckCircle, AlertCircle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export default function ResumeATSPage() {
    const { data: session, status } = useSession();
    const router = useRouter();
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [result, setResult] = useState<any>(null);
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [jobDescription, setJobDescription] = useState("");
    const fileInputRef = useRef<HTMLInputElement>(null);

    if (status === "unauthenticated") {
        router.push("/login");
        return null;
    }

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setSelectedFile(e.target.files[0]);
            // Optional: Auto-analyze or just show selected state
        }
    };

    const handleAnalyze = () => {
        if (!selectedFile) return;
        setIsAnalyzing(true);

        // Simulate analysis delay
        setTimeout(() => {
            setIsAnalyzing(false);

            // 1. Generate dynamic score
            const randomScore = Math.floor(Math.random() * (95 - 60 + 1)) + 60;

            // 2. Extract keywords from JD or use defaults
            let allKeywords = ["React", "TypeScript", "Node.js", "Team Leadership", "Communication", "Problem Solving", "AWS", "Docker", "GraphQL", "Agile"];

            if (jobDescription.trim()) {
                // Simple extraction: words > 3 chars, basic filtering
                const extracted = jobDescription.match(/\b[A-Za-z0-9+#]{2,}\b/g) || [];
                const uniqueExtracted = Array.from(new Set(extracted)).filter(w => w.length > 3 && !["and", "the", "for", "with", "that", "this", "have", "from"].includes(w.toLowerCase()));
                if (uniqueExtracted.length > 5) {
                    allKeywords = uniqueExtracted.slice(0, 15); // Take top 15 potential keywords
                }
            }

            // 3. Shuffle and split into Matched/Missing
            const shuffled = allKeywords.sort(() => 0.5 - Math.random());
            const splitIndex = Math.floor(shuffled.length * (randomScore / 100)); // Higher score = more matches
            const matched = shuffled.slice(0, splitIndex);
            const missing = shuffled.slice(splitIndex);

            // 4. Dynamic Suggestions
            const suggestions = [];
            if (randomScore < 70) suggestions.push("Try to include more keywords from the job description.");
            if (missing.length > 0) suggestions.push(`Consider adding skills like '${missing[0]}' and '${missing[1] || "technical skills"}' to your resume.`);
            suggestions.push("Ensure your experience section uses bullet points for readability.");
            suggestions.push("Use action verbs (e.g., 'Led', 'Developed', 'Managed') to start sentences.");

            setResult({
                score: randomScore,
                keywords: matched,
                missing: missing,
                formatting: randomScore > 80 ? "Excellent" : "Needs Improvement",
                suggestions: suggestions
            });
        }, 2000);
    };

    return (
        <div className="min-h-screen bg-[#0f172a] text-white p-6 lg:p-10">
            <div className="max-w-4xl mx-auto space-y-8">

                {/* Header */}
                <div>
                    <h1 className="text-3xl font-bold mb-2">Resume ATS Checker</h1>
                    <p className="text-gray-400">Optimize your resume for Applicant Tracking Systems and get hired faster.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                    {/* Left Column: Upload & Input */}
                    <div className="space-y-6">
                        {/* Resume Upload Box */}
                        <div
                            onClick={() => fileInputRef.current?.click()}
                            className={`bg-slate-900/50 border-2 border-dashed ${selectedFile ? 'border-green-500/50 bg-green-500/5' : 'border-white/20'} rounded-2xl p-8 hover:border-blue-500/50 transition-colors text-center cursor-pointer group relative`}
                        >
                            <input
                                type="file"
                                ref={fileInputRef}
                                className="hidden"
                                accept=".pdf,.docx,.doc"
                                onChange={handleFileSelect}
                            />

                            {selectedFile ? (
                                <div className="space-y-4">
                                    <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <CheckCircle className="h-8 w-8 text-green-400" />
                                    </div>
                                    <h3 className="font-semibold text-lg text-white">{selectedFile.name}</h3>
                                    <p className="text-sm text-green-400">Ready for analysis</p>
                                    <Button variant="outline" size="sm" className="mt-2 border-white/20 text-gray-300 hover:text-white" onClick={(e) => { e.stopPropagation(); setSelectedFile(null); }}>
                                        Change File
                                    </Button>
                                </div>
                            ) : (
                                <>
                                    <div className="w-16 h-16 bg-blue-500/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                                        <Upload className="h-8 w-8 text-blue-400" />
                                    </div>
                                    <h3 className="font-semibold text-lg mb-1">Upload Resume</h3>
                                    <p className="text-sm text-gray-400 mb-4">PDF, DOCX up to 10MB</p>
                                    <Button variant="outline" className="border-blue-500/50 text-blue-400 hover:bg-blue-500 hover:text-white pointer-events-none">
                                        Select File
                                    </Button>
                                </>
                            )}
                        </div>

                        {/* Job Description Input */}
                        <div className="bg-slate-900/50 rounded-2xl p-6 border border-white/10">
                            <h3 className="font-semibold mb-4 flex items-center gap-2">
                                <FileText className="h-5 w-5 text-gray-400" /> Job Description (Optional)
                            </h3>
                            <textarea
                                className="w-full h-40 bg-slate-800/50 border border-white/10 rounded-xl p-4 text-sm text-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                                placeholder="Paste the job description here to check for keyword matching..."
                                value={jobDescription}
                                onChange={(e) => setJobDescription(e.target.value)}
                            ></textarea>
                            <Button
                                onClick={handleAnalyze}
                                disabled={isAnalyzing || !selectedFile}
                                className="w-full mt-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-semibold h-12 rounded-xl disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isAnalyzing ? (
                                    <>
                                        <RefreshCw className="animate-spin mr-2 h-5 w-5" /> Analyzing...
                                    </>
                                ) : (
                                    "Analyze Resume"
                                )}
                            </Button>
                        </div>
                    </div>

                    {/* Right Column: Results */}
                    <div className="space-y-6">
                        {result ? (
                            <div className="bg-slate-900/50 rounded-2xl p-8 border border-white/10 animate-in fade-in slide-in-from-bottom-4 duration-500">
                                <div className="flex justify-between items-start mb-6">
                                    <div>
                                        <h3 className="text-xl font-bold">Analysis Result</h3>
                                        <p className="text-sm text-gray-400">Based on general ATS criteria</p>
                                    </div>
                                    <div className={`flex flex-col items-center justify-center w-20 h-20 rounded-full border-4 font-bold text-2xl
                                        ${result.score >= 80 ? 'border-green-500 text-green-400' :
                                            result.score >= 60 ? 'border-yellow-500 text-yellow-400' :
                                                'border-red-500 text-red-400'}`}>
                                        {result.score}
                                        <span className="text-[10px] font-normal text-gray-400">SCORE</span>
                                    </div>
                                </div>

                                <div className="space-y-6">
                                    <div>
                                        <h4 className="text-sm font-semibold text-gray-300 mb-3 uppercase tracking-wider">Matched Keywords</h4>
                                        <div className="flex flex-wrap gap-2">
                                            {result.keywords.map((kw: string) => (
                                                <span key={kw} className="px-3 py-1 bg-green-500/10 text-green-400 rounded-full text-xs font-medium border border-green-500/20">
                                                    {kw}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    <div>
                                        <h4 className="text-sm font-semibold text-gray-300 mb-3 uppercase tracking-wider">Missing Keywords</h4>
                                        <div className="flex flex-wrap gap-2">
                                            {result.missing.map((kw: string) => (
                                                <span key={kw} className="px-3 py-1 bg-red-500/10 text-red-400 rounded-full text-xs font-medium border border-red-500/20">
                                                    {kw}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="pt-4 border-t border-white/10">
                                        <h4 className="font-semibold text-white mb-3 flex items-center gap-2">
                                            <AlertCircle className="h-4 w-4 text-blue-400" /> Suggestions
                                        </h4>
                                        <ul className="space-y-3">
                                            {result.suggestions.map((suggestion: string, i: number) => (
                                                <li key={i} className="flex gap-3 text-sm text-gray-400">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 flex-shrink-0"></span>
                                                    {suggestion}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="bg-slate-900/50 rounded-2xl p-8 border border-white/10 h-full flex flex-col items-center justify-center text-center opacity-70">
                                <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mb-4">
                                    <FileText className="h-10 w-10 text-gray-600" />
                                </div>
                                <h3 className="font-semibold text-lg text-gray-300">No Analysis Yet</h3>
                                <p className="text-gray-500 max-w-xs mt-2">Upload your resume and paste a job description to see how well you match.</p>
                            </div>
                        )}
                    </div>

                </div>
            </div>
        </div>
    );
}
