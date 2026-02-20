"use client";

import { useState, useEffect } from "react";
import {
    Play,
    FileText,
    BookOpen,
    Code,
    Search,
    Filter,
    Clock,
    TrendingUp,
    Star,
    ExternalLink,
    Youtube,
    Download
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import toast from "react-hot-toast";

interface Material {
    _id: string;
    title: string;
    description: string;
    category: string;
    type: string;
    url: string;
    thumbnail?: string;
    duration?: string;
    difficulty: string;
    tags: string[];
    author?: string;
    views: number;
    likes: number;
}

export default function PreparationPage() {
    const [materials, setMaterials] = useState<Material[]>([]);
    const [filteredMaterials, setFilteredMaterials] = useState<Material[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedCategory, setSelectedCategory] = useState<string>("All");
    const [selectedType, setSelectedType] = useState<string>("All");
    const [selectedDifficulty, setSelectedDifficulty] = useState<string>("All");
    const [searchQuery, setSearchQuery] = useState("");

    const categories = ["All", "Technical", "Behavioral", "Resume", "Coding", "System Design", "HR", "Aptitude", "General"];
    const types = ["All", "video", "article", "pdf", "course", "practice"];
    const difficulties = ["All", "Beginner", "Intermediate", "Advanced"];

    useEffect(() => {
        fetchMaterials();
    }, []);

    useEffect(() => {
        filterMaterials();
    }, [selectedCategory, selectedType, selectedDifficulty, searchQuery, materials]);

    const fetchMaterials = async () => {
        try {
            const res = await fetch('/api/preparation');
            if (res.ok) {
                const data = await res.json();
                setMaterials(data.materials);
                setFilteredMaterials(data.materials);
            }
        } catch (error) {
            toast.error("Failed to load materials");
        } finally {
            setLoading(false);
        }
    };

    const filterMaterials = () => {
        let filtered = [...materials];

        if (selectedCategory !== "All") {
            filtered = filtered.filter(m => m.category === selectedCategory);
        }

        if (selectedType !== "All") {
            filtered = filtered.filter(m => m.type === selectedType);
        }

        if (selectedDifficulty !== "All") {
            filtered = filtered.filter(m => m.difficulty === selectedDifficulty);
        }

        if (searchQuery) {
            filtered = filtered.filter(m =>
                m.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                m.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                m.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
            );
        }

        setFilteredMaterials(filtered);
    };

    const getTypeIcon = (type: string) => {
        switch (type) {
            case 'video': return <Youtube className="h-5 w-5" />;
            case 'article': return <FileText className="h-5 w-5" />;
            case 'pdf': return <Download className="h-5 w-5" />;
            case 'course': return <BookOpen className="h-5 w-5" />;
            case 'practice': return <Code className="h-5 w-5" />;
            default: return <FileText className="h-5 w-5" />;
        }
    };

    const getDifficultyColor = (difficulty: string) => {
        switch (difficulty) {
            case 'Beginner': return 'text-green-400 bg-green-500/10 border-green-500/20';
            case 'Intermediate': return 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20';
            case 'Advanced': return 'text-red-400 bg-red-500/10 border-red-500/20';
            default: return 'text-gray-400 bg-gray-500/10 border-gray-500/20';
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-purple-950 animate-gradient-bg">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {/* Header */}
                <div className="mb-12">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-3 bg-blue-500/10 rounded-2xl border border-blue-500/20">
                            <BookOpen className="h-8 w-8 text-blue-400" />
                        </div>
                        <div>
                            <h1 className="text-4xl font-extrabold text-white">
                                Interview Preparation
                            </h1>
                            <p className="text-gray-400 mt-1">
                                Curated resources to ace your next interview
                            </p>
                        </div>
                    </div>
                </div>

                {/* Search and Filters */}
                <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20 mb-8">
                    {/* Search Bar */}
                    <div className="relative mb-6">
                        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                        <Input
                            type="text"
                            placeholder="Search materials, topics, or tags..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-12 h-12 bg-white/5 border-white/10 text-white placeholder:text-gray-500 rounded-xl"
                        />
                    </div>

                    {/* Filter Chips */}
                    <div className="space-y-4">
                        {/* Category Filter */}
                        <div>
                            <label className="text-sm font-medium text-gray-300 mb-2 flex items-center gap-2">
                                <Filter className="h-4 w-4" />
                                Category
                            </label>
                            <div className="flex flex-wrap gap-2">
                                {categories.map((cat) => (
                                    <button
                                        key={cat}
                                        onClick={() => setSelectedCategory(cat)}
                                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${selectedCategory === cat
                                                ? "bg-blue-500 text-white"
                                                : "bg-white/5 text-gray-300 hover:bg-white/10"
                                            }`}
                                    >
                                        {cat}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Type Filter */}
                        <div>
                            <label className="text-sm font-medium text-gray-300 mb-2 block">Type</label>
                            <div className="flex flex-wrap gap-2">
                                {types.map((t) => (
                                    <button
                                        key={t}
                                        onClick={() => setSelectedType(t)}
                                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all capitalize ${selectedType === t
                                                ? "bg-purple-500 text-white"
                                                : "bg-white/5 text-gray-300 hover:bg-white/10"
                                            }`}
                                    >
                                        {t}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Difficulty Filter */}
                        <div>
                            <label className="text-sm font-medium text-gray-300 mb-2 block">Difficulty</label>
                            <div className="flex flex-wrap gap-2">
                                {difficulties.map((d) => (
                                    <button
                                        key={d}
                                        onClick={() => setSelectedDifficulty(d)}
                                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${selectedDifficulty === d
                                                ? "bg-cyan-500 text-white"
                                                : "bg-white/5 text-gray-300 hover:bg-white/10"
                                            }`}
                                    >
                                        {d}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Results Count */}
                <div className="mb-6">
                    <p className="text-gray-400">
                        Showing <span className="text-white font-semibold">{filteredMaterials.length}</span> resources
                    </p>
                </div>

                {/* Materials Grid */}
                {filteredMaterials.length === 0 ? (
                    <div className="text-center py-20">
                        <BookOpen className="h-16 w-16 text-gray-600 mx-auto mb-4" />
                        <p className="text-gray-400 text-lg">No materials found. Try adjusting your filters.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredMaterials.map((material) => (
                            <div
                                key={material._id}
                                className="bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 overflow-hidden hover:border-blue-400/50 transition-all group"
                            >
                                {/* Thumbnail */}
                                {material.thumbnail && (
                                    <div className="relative h-48 bg-gradient-to-br from-blue-600/20 to-purple-600/20 overflow-hidden">
                                        <img
                                            src={material.thumbnail}
                                            alt={material.title}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                        />
                                        <div className="absolute top-3 left-3">
                                            <div className="px-3 py-1 bg-black/60 backdrop-blur-sm rounded-lg flex items-center gap-2 text-white text-sm">
                                                {getTypeIcon(material.type)}
                                                <span className="capitalize">{material.type}</span>
                                            </div>
                                        </div>
                                        {material.duration && (
                                            <div className="absolute bottom-3 right-3">
                                                <div className="px-3 py-1 bg-black/60 backdrop-blur-sm rounded-lg flex items-center gap-1 text-white text-sm">
                                                    <Clock className="h-4 w-4" />
                                                    {material.duration}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                )}

                                {/* Content */}
                                <div className="p-6">
                                    <div className="flex items-start justify-between mb-3">
                                        <span className="px-3 py-1 bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-medium rounded-lg">
                                            {material.category}
                                        </span>
                                        <span className={`px-3 py-1 border text-xs font-medium rounded-lg ${getDifficultyColor(material.difficulty)}`}>
                                            {material.difficulty}
                                        </span>
                                    </div>

                                    <h3 className="text-lg font-bold text-white mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors">
                                        {material.title}
                                    </h3>

                                    <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                                        {material.description}
                                    </p>

                                    {material.author && (
                                        <p className="text-gray-500 text-xs mb-4">
                                            By {material.author}
                                        </p>
                                    )}

                                    {/* Tags */}
                                    {material.tags && material.tags.length > 0 && (
                                        <div className="flex flex-wrap gap-2 mb-4">
                                            {material.tags.slice(0, 3).map((tag, idx) => (
                                                <span
                                                    key={idx}
                                                    className="px-2 py-1 bg-white/5 text-gray-400 text-xs rounded"
                                                >
                                                    #{tag}
                                                </span>
                                            ))}
                                        </div>
                                    )}

                                    {/* Stats */}
                                    <div className="flex items-center gap-4 mb-4 text-sm text-gray-400">
                                        <div className="flex items-center gap-1">
                                            <TrendingUp className="h-4 w-4" />
                                            {material.views || 0} views
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <Star className="h-4 w-4" />
                                            {material.likes || 0} likes
                                        </div>
                                    </div>

                                    {/* Action Button */}
                                    <a
                                        href={material.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="block"
                                    >
                                        <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white flex items-center justify-center gap-2 group">
                                            {material.type === 'video' ? 'Watch Now' : 'View Resource'}
                                            <ExternalLink className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                                        </Button>
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
