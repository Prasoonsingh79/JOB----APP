"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  Briefcase,
  Search,
  Zap,
  Shield,
  Globe,
  Users,
  TrendingUp,
  ArrowRight,
  Star,
  ChevronRight,
  FileText,
  MessageSquare,
  Target,
  Award,
  MapPin,
  DollarSign,
  CheckCircle2,
  Sparkles,
  Building2,
  Rocket,
} from "lucide-react";
import { useRef } from "react";

/* ─── Floating orb background ─────────────────────────────────────── */
const Orb = ({ className }: { className: string }) => (
  <div
    className={`absolute rounded-full blur-3xl opacity-20 pointer-events-none ${className}`}
  />
);

/* ─── Stat counter card ────────────────────────────────────────────── */
const StatCard = ({
  value,
  label,
  color,
}: {
  value: string;
  label: string;
  color: string;
}) => (
  <motion.div
    whileHover={{ scale: 1.05, y: -4 }}
    className="flex flex-col items-center p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm"
  >
    <span className={`text-4xl font-black ${color}`}>{value}</span>
    <span className="text-gray-400 text-sm mt-1 text-center">{label}</span>
  </motion.div>
);

/* ─── Feature card ─────────────────────────────────────────────────── */
const FeatureCard = ({
  icon: Icon,
  title,
  desc,
  iconColor,
  glow,
}: {
  icon: React.ElementType;
  title: string;
  desc: string;
  iconColor: string;
  glow: string;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    whileHover={{ y: -6, scale: 1.02 }}
    transition={{ duration: 0.4 }}
    className="relative group p-6 rounded-2xl bg-slate-900/60 border border-white/10 backdrop-blur-md hover:border-white/25 transition-all overflow-hidden"
  >
    <div
      className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${glow}`}
    />
    <div
      className={`relative z-10 inline-flex p-3 rounded-xl ${iconColor} bg-white/5 mb-4`}
    >
      <Icon className="h-6 w-6" />
    </div>
    <h3 className="relative z-10 text-lg font-bold text-white mb-2">{title}</h3>
    <p className="relative z-10 text-gray-400 text-sm leading-relaxed">{desc}</p>
  </motion.div>
);

/* ─── Job pill ─────────────────────────────────────────────────────── */
const JobPill = ({
  title,
  company,
  location,
  salary,
  tag,
  tagColor,
  delay,
}: {
  title: string;
  company: string;
  location: string;
  salary: string;
  tag: string;
  tagColor: string;
  delay: number;
}) => (
  <motion.div
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ delay }}
    whileHover={{ x: 6 }}
    className="flex items-center justify-between gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:border-white/25 hover:bg-white/10 transition-all cursor-pointer group"
  >
    <div className="flex items-center gap-4 min-w-0">
      <div className="w-10 h-10 shrink-0 rounded-lg bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center font-bold text-sm text-white">
        {company[0]}
      </div>
      <div className="min-w-0">
        <p className="font-semibold text-white text-sm truncate group-hover:text-blue-300 transition-colors">
          {title}
        </p>
        <div className="flex items-center gap-3 text-xs text-gray-500 mt-0.5">
          <span className="flex items-center gap-1">
            <Building2 className="h-3 w-3" />
            {company}
          </span>
          <span className="flex items-center gap-1">
            <MapPin className="h-3 w-3" />
            {location}
          </span>
        </div>
      </div>
    </div>
    <div className="flex items-center gap-3 shrink-0">
      <span className="hidden sm:flex items-center gap-1 text-xs text-gray-400">
        <DollarSign className="h-3 w-3" />
        {salary}
      </span>
      <span className={`text-xs font-semibold px-2 py-1 rounded-full ${tagColor}`}>
        {tag}
      </span>
      <ArrowRight className="h-4 w-4 text-gray-600 group-hover:text-white transition-colors" />
    </div>
  </motion.div>
);

/* ─── Testimonial card ─────────────────────────────────────────────── */
const TestimonialCard = ({
  quote,
  name,
  role,
  avatar,
  delay,
}: {
  quote: string;
  name: string;
  role: string;
  avatar: string;
  delay: number;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay }}
    className="p-6 rounded-2xl bg-slate-900/60 border border-white/10 backdrop-blur-md flex flex-col gap-4"
  >
    <div className="flex gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="h-4 w-4 text-yellow-400 fill-yellow-400" />
      ))}
    </div>
    <p className="text-gray-300 text-sm leading-relaxed italic">&ldquo;{quote}&rdquo;</p>
    <div className="flex items-center gap-3 mt-auto">
      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm">
        {avatar}
      </div>
      <div>
        <p className="font-semibold text-white text-sm">{name}</p>
        <p className="text-xs text-gray-500">{role}</p>
      </div>
    </div>
  </motion.div>
);

/* ══════════════════════════════════════════════════════════════════════
   Main Page
══════════════════════════════════════════════════════════════════════ */
export default function LandingPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <div className="relative min-h-screen text-white overflow-x-hidden">
      {/* ── Global background ── */}
      <div className="fixed inset-0 -z-10 bg-[#060b18]">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0f172a] via-[#1e1b4b] to-[#0f172a] opacity-90" />
        <Orb className="w-[600px] h-[600px] bg-blue-600 top-[-100px] left-[-100px]" />
        <Orb className="w-[400px] h-[400px] bg-purple-600 top-[200px] right-[-50px]" />
        <Orb className="w-[500px] h-[500px] bg-indigo-700 bottom-[100px] left-[30%]" />
      </div>

      {/* ════════════════════════════════════════════════════════════
          HERO
      ════════════════════════════════════════════════════════════ */}
      <section ref={heroRef} className="relative min-h-screen flex flex-col justify-center items-center text-center px-4 pt-24 pb-12">
        <motion.div style={{ y: heroY, opacity: heroOpacity }} className="max-w-5xl mx-auto">

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/30 text-blue-300 text-sm font-medium px-4 py-2 rounded-full mb-8"
          >
            <Sparkles className="h-4 w-4" />
            The Future of Job Search Is Here
            <Sparkles className="h-4 w-4" />
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl sm:text-6xl md:text-8xl font-black leading-none tracking-tight"
          >
            Find Your{" "}
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Dream Job
            </span>
            <br />
            Land It Fast.
          </motion.h1>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-6 text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed"
          >
            JobPortal connects top talent with world-class companies. AI-powered
            matching, ATS-optimized resumes, and real-time interviews — all in one
            cosmic dashboard.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link href="/register">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className="relative group px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 rounded-2xl text-white font-bold text-lg flex items-center gap-3 shadow-2xl shadow-blue-900/50 transition-all"
              >
                <Rocket className="h-5 w-5" />
                Get Started — It&apos;s Free
                <div className="absolute inset-0 rounded-2xl bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.button>
            </Link>
            <Link href="/jobs">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className="px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/20 hover:border-white/40 rounded-2xl text-white font-semibold text-lg flex items-center gap-3 transition-all"
              >
                <Search className="h-5 w-5" />
                Browse Jobs
              </motion.button>
            </Link>
          </motion.div>

          {/* Trust badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="mt-12 flex flex-wrap items-center justify-center gap-6 text-sm text-gray-500"
          >
            {["No credit card required", "10,000+ active jobs", "Trusted by 50K+ users"].map(
              (t) => (
                <span key={t} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-green-400 shrink-0" />
                  {t}
                </span>
              )
            )}
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-600 text-xs"
        >
          <div className="w-0.5 h-10 bg-gradient-to-b from-transparent to-gray-600 rounded" />
          Scroll
        </motion.div>
      </section>

      {/* ════════════════════════════════════════════════════════════
          STATS
      ════════════════════════════════════════════════════════════ */}
      <section className="relative py-16 px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard value="50K+" label="Registered Users" color="text-blue-400" />
          <StatCard value="10K+" label="Active Job Listings" color="text-purple-400" />
          <StatCard value="5K+" label="Companies Hiring" color="text-pink-400" />
          <StatCard value="98%" label="Placement Rate" color="text-green-400" />
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════
          FEATURES
      ════════════════════════════════════════════════════════════ */}
      <section className="relative py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-blue-400 font-semibold text-sm uppercase tracking-widest"
            >
              Why JobPortal?
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-black text-white mt-3"
            >
              Everything You Need to{" "}
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Succeed
              </span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-gray-400 mt-4 max-w-xl mx-auto"
            >
              We built a complete ecosystem so you never need another tool again.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <FeatureCard
              icon={Zap}
              title="AI-Powered Matching"
              desc="Our intelligent engine scans thousands of jobs and surfaces the ones that truly fit your skills and ambition — instantly."
              iconColor="text-yellow-400"
              glow="bg-gradient-to-br from-yellow-900/20 to-transparent"
            />
            <FeatureCard
              icon={FileText}
              title="ATS Resume Optimizer"
              desc="Beat applicant tracking systems with our resume analyzer that gives you a real score and tailored improvement tips."
              iconColor="text-blue-400"
              glow="bg-gradient-to-br from-blue-900/20 to-transparent"
            />
            <FeatureCard
              icon={MessageSquare}
              title="Live Recruiter Chat"
              desc="Connect directly with hiring managers in real time. No middlemen, no delays — just conversations that lead to offers."
              iconColor="text-green-400"
              glow="bg-gradient-to-br from-green-900/20 to-transparent"
            />
            <FeatureCard
              icon={Target}
              title="Interview Coach"
              desc="Practice with our AI interview coach, get instant feedback on your answers, and walk into every interview with confidence."
              iconColor="text-purple-400"
              glow="bg-gradient-to-br from-purple-900/20 to-transparent"
            />
            <FeatureCard
              icon={Shield}
              title="Verified Companies"
              desc="Every company on JobPortal is vetted and verified. No ghost listings, no scams — only legitimate opportunities."
              iconColor="text-pink-400"
              glow="bg-gradient-to-br from-pink-900/20 to-transparent"
            />
            <FeatureCard
              icon={Globe}
              title="Remote-First Global"
              desc="Whether you want to work from home or relocate anywhere in the world, our global job board has you covered."
              iconColor="text-cyan-400"
              glow="bg-gradient-to-br from-cyan-900/20 to-transparent"
            />
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════
          TRENDING JOBS PREVIEW
      ════════════════════════════════════════════════════════════ */}
      <section className="relative py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-pink-400 font-semibold text-sm uppercase tracking-widest"
            >
              Hot Right Now
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-black text-white mt-3"
            >
              Trending{" "}
              <span className="bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">
                Opportunities
              </span>
            </motion.h2>
          </div>

          <div className="space-y-3">
            <JobPill title="Senior Frontend Engineer" company="Stripe" location="Remote" salary="$180K" tag="Hot 🔥" tagColor="bg-red-500/20 text-red-300" delay={0.1} />
            <JobPill title="AI/ML Research Scientist" company="OpenAI" location="San Francisco" salary="$220K" tag="New ✨" tagColor="bg-blue-500/20 text-blue-300" delay={0.2} />
            <JobPill title="Product Manager" company="Notion" location="New York" salary="$150K" tag="Urgent" tagColor="bg-yellow-500/20 text-yellow-300" delay={0.3} />
            <JobPill title="DevOps / Cloud Engineer" company="Vercel" location="Remote" salary="$160K" tag="Hot 🔥" tagColor="bg-red-500/20 text-red-300" delay={0.4} />
            <JobPill title="Full Stack Developer" company="Linear" location="Berlin" salary="€120K" tag="New ✨" tagColor="bg-blue-500/20 text-blue-300" delay={0.5} />
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-10"
          >
            <Link href="/jobs">
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 px-8 py-4 border border-white/20 hover:border-white/40 bg-white/5 hover:bg-white/10 text-white font-semibold rounded-2xl transition-all"
              >
                View All Jobs <ChevronRight className="h-5 w-5" />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════
          HOW IT WORKS
      ════════════════════════════════════════════════════════════ */}
      <section className="relative py-24 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-green-400 font-semibold text-sm uppercase tracking-widest"
            >
              Simple Process
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-black text-white mt-3"
            >
              Get Hired in{" "}
              <span className="bg-gradient-to-r from-green-400 to-cyan-400 bg-clip-text text-transparent">
                3 Steps
              </span>
            </motion.h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Connector line */}
            <div className="hidden md:block absolute top-12 left-[calc(16.67%+24px)] right-[calc(16.67%+24px)] h-0.5 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 opacity-40" />

            {[
              { step: "01", title: "Create Profile", desc: "Sign up in 60 seconds. Build your profile and upload your resume for instant ATS analysis.", icon: Users, color: "from-blue-600 to-blue-400" },
              { step: "02", title: "Discover & Apply", desc: "Browse thousands of verified listings filtered by role, salary, location, and remote options.", icon: Search, color: "from-purple-600 to-purple-400" },
              { step: "03", title: "Land the Offer", desc: "Chat with recruiters, ace the AI-coached interview, and receive your offer letter — fast.", icon: Award, color: "from-pink-600 to-pink-400" },
            ].map(({ step, title, desc, icon: Icon, color }, i) => (
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="flex flex-col items-center text-center gap-4"
              >
                <div className={`w-24 h-24 rounded-3xl bg-gradient-to-br ${color} flex flex-col items-center justify-center shadow-2xl`}>
                  <span className="text-xs font-bold text-white/60 mb-1">{step}</span>
                  <Icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white">{title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════
          TESTIMONIALS
      ════════════════════════════════════════════════════════════ */}
      <section className="relative py-24 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-yellow-400 font-semibold text-sm uppercase tracking-widest"
            >
              Real Stories
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-black text-white mt-3"
            >
              Loved by{" "}
              <span className="bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
                Thousands
              </span>
            </motion.h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <TestimonialCard
              quote="I landed my dream SWE role at Stripe within 3 weeks of signing up. The ATS optimizer was a total game changer."
              name="Aditya Verma"
              role="Software Engineer @ Stripe"
              avatar="AV"
              delay={0.1}
            />
            <TestimonialCard
              quote="As a recruiter, I found 5 top-tier candidates in a single afternoon. The talent discovery is insanely good."
              name="Priya Sharma"
              role="Senior Recruiter @ Razorpay"
              avatar="PS"
              delay={0.2}
            />
            <TestimonialCard
              quote="The AI interview coach helped me stop fumbling answers. I went from 0 callbacks to 3 offers in a month."
              name="Rahul Mehta"
              role="Product Manager @ Notion"
              avatar="RM"
              delay={0.3}
            />
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════
          FOR RECRUITERS
      ════════════════════════════════════════════════════════════ */}
      <section className="relative py-24 px-4">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative rounded-3xl overflow-hidden border border-white/10 p-10 md:p-16 text-center bg-gradient-to-br from-blue-950/60 via-purple-950/60 to-indigo-950/60 backdrop-blur-md"
          >
            {/* Glow blobs inside */}
            <div className="absolute top-0 left-0 w-64 h-64 bg-blue-600/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-purple-600/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

            <div className="relative z-10">
              <span className="inline-flex items-center gap-2 bg-blue-500/15 border border-blue-500/30 text-blue-300 text-sm font-medium px-4 py-2 rounded-full mb-6">
                <TrendingUp className="h-4 w-4" /> For Recruiters & Companies
              </span>
              <h2 className="text-4xl md:text-5xl font-black text-white mt-2 mb-4">
                Find the{" "}
                <span className="bg-gradient-to-r from-blue-300 to-purple-300 bg-clip-text text-transparent">
                  Best Talent
                </span>{" "}
                Faster
              </h2>
              <p className="text-gray-300 max-w-xl mx-auto mb-10 leading-relaxed">
                Post jobs, search our talent pool, manage applications, and communicate
                with candidates — all from one powerful dashboard.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/register">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.97 }}
                    className="px-8 py-4 bg-white text-blue-900 font-bold rounded-2xl flex items-center gap-2 hover:bg-blue-50 transition-all shadow-xl"
                  >
                    <Briefcase className="h-5 w-5" />
                    Post a Job Free
                  </motion.button>
                </Link>
                <Link href="/login">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.97 }}
                    className="px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/20 text-white font-semibold rounded-2xl transition-all"
                  >
                    Recruiter Sign In
                  </motion.button>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════
          FINAL CTA
      ════════════════════════════════════════════════════════════ */}
      <section className="relative py-32 px-4 text-center">
        <Orb className="w-[700px] h-[400px] bg-purple-600 left-1/2 -translate-x-1/2 top-0" />
        <div className="relative z-10 max-w-3xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-black leading-tight text-white"
          >
            Your Next Chapter{" "}
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Starts Here.
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="text-gray-400 text-lg mt-6 mb-10"
          >
            Join 50,000+ professionals who found their dream jobs on JobPortal.
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link href="/register">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(99,102,241,0.5)" }}
                whileTap={{ scale: 0.97 }}
                className="px-10 py-5 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-black text-xl rounded-2xl flex items-center gap-3 transition-all shadow-2xl shadow-purple-900/40"
              >
                <Rocket className="h-6 w-6" />
                Launch Your Career
              </motion.button>
            </Link>
            <Link href="/login">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className="px-10 py-5 text-gray-300 hover:text-white font-semibold text-lg flex items-center gap-2 transition-all"
              >
                Already a member? Sign In <ArrowRight className="h-5 w-5" />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="relative border-t border-white/5 py-10 px-4 text-center text-gray-600 text-sm">
        <p>
          © {new Date().getFullYear()}{" "}
          <span className="text-white font-semibold">JobPortal</span>. Built with ❤️ to
          connect talent with opportunity.
        </p>
        <div className="flex items-center justify-center gap-6 mt-4">
          <Link href="/jobs" className="hover:text-gray-300 transition-colors">Browse Jobs</Link>
          <Link href="/register" className="hover:text-gray-300 transition-colors">Register</Link>
          <Link href="/login" className="hover:text-gray-300 transition-colors">Login</Link>
        </div>
      </footer>
    </div>
  );
}
