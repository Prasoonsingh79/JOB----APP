"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function LandingPage() {
  const { data: session } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (session) {
      router.push("/dashboard");
    }
  }, [session, router]);

  return (
    <div className="bg-[#0f172a] min-h-screen text-white overflow-x-hidden relative">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-900/10 rounded-l-[100px] -z-0"></div>

      {/* Hero Section */}
      <section className="relative z-10 pt-10 pb-20 lg:pt-20 lg:pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

            {/* Left Column: Content */}
            <div className="space-y-8">
              <h1 className="text-5xl lg:text-7xl font-bold leading-tight tracking-tight">
                The best jobsite <br />
                for your <span className="text-[#fbbf24] relative inline-block">
                  <span className="relative z-10">future</span>
                  <svg className="absolute -bottom-2 left-0 w-full h-3 text-[#fbbf24]" viewBox="0 0 100 10" preserveAspectRatio="none">
                    <path d="M0 5 Q 50 10 100 5 L 100 0 Q 50 5 0 0 Z" fill="currentColor" opacity="0.3" />
                  </svg>
                </span>
              </h1>

              <p className="text-gray-400 text-lg max-w-lg leading-relaxed">
                We help you to find the best job to build your future and build a better future of digital era.
              </p>

              <div className="flex flex-wrap items-center gap-6">
                <Link href="/jobs">
                  <Button size="lg" className="h-14 px-8 text-lg rounded-full bg-transparent border border-gray-600 hover:bg-gray-800 hover:border-gray-500 transition-all font-medium">
                    Get It Now
                  </Button>
                </Link>
                <Link href="/about" className="group flex items-center text-lg font-medium text-gray-300 hover:text-white transition-colors">
                  Learn more
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>

              <div className="pt-10">
                <p className="text-sm text-gray-500 mb-6 uppercase tracking-wider font-semibold">Supported by 3k+ companies</p>
                <div className="flex flex-wrap gap-8 items-center grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all duration-300">
                  {/* Company Logos (Using Text/Icons for demo) */}
                  <span className="text-2xl font-bold font-sans">Meta</span>
                  <span className="text-2xl font-bold font-serif">Google</span>
                  <span className="text-2xl font-bold font-mono">LinkedIn</span>
                  <span className="text-2xl font-bold italic">slack</span>
                </div>
              </div>
            </div>

            {/* Right Column: Visual Composition */}
            <div className="relative h-[600px] hidden lg:block">
              {/* Circular Background Lines */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] border border-gray-700/30 rounded-full animate-[spin_60s_linear_infinite]"></div>
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] border border-gray-700/30 rounded-full animate-[spin_40s_linear_infinite_reverse]"></div>

              {/* Images Grid */}
              <div className="relative w-full h-full">
                {/* Top Left Man */}
                <div className="absolute top-10 left-10 w-32 h-32 rounded-full overflow-hidden border-4 border-[#1e293b] shadow-2xl z-20 hover:scale-105 transition-transform duration-300">
                  <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80" alt="Professional" className="w-full h-full object-cover" />
                </div>

                {/* Top Right Woman (Large Pill) */}
                <div className="absolute top-0 right-10 w-48 h-64 rounded-[100px] overflow-hidden border-4 border-[#1e293b] shadow-2xl z-10 hover:scale-105 transition-transform duration-300">
                  <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80" alt="Professional" className="w-full h-full object-cover" />
                </div>

                {/* Bottom Center Woman (Large Pill) */}
                <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 w-56 h-72 rounded-[100px] overflow-hidden border-4 border-[#1e293b] shadow-2xl z-30 hover:scale-105 transition-transform duration-300">
                  <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80" alt="Professional" className="w-full h-full object-cover" />
                </div>

                {/* Bottom Right Man */}
                <div className="absolute bottom-20 right-5 w-36 h-36 rounded-full overflow-hidden border-4 border-[#1e293b] shadow-2xl z-20 hover:scale-105 transition-transform duration-300">
                  <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80" alt="Professional" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section with Distinct Styles */}
      <section className="bg-[#0f172a] py-16 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-gray-800">

            <div className="text-center px-4 font-sans">
              <h3 className="text-5xl font-bold text-white mb-2">1,9K<span className="text-[#fbbf24]">+</span></h3>
              <p className="text-gray-400 text-lg">Ready Job Vacancy</p>
            </div>

            <div className="text-center px-4 font-sans">
              <h3 className="text-5xl font-bold text-white mb-2">276K<span className="text-[#fbbf24]">+</span></h3>
              <p className="text-gray-400 text-lg">Job Seekers Active</p>
            </div>

            <div className="text-center px-4 font-sans">
              <h3 className="text-5xl font-bold text-white mb-2">3,4K<span className="text-[#fbbf24]">+</span></h3>
              <p className="text-gray-400 text-lg">Incorporated Company</p>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
