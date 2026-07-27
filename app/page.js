"use client"

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { Button } from '@/components/ui/button';
import { useUser } from "@stackframe/stack";
import { 
    Mic, BookOpen, Brain, Sparkles, Trophy, Users, Target, Zap, 
    ChevronRight, CheckCircle2, Star, Volume2, ShieldCheck, AudioLines, Sparkle,
    ArrowRight, MessageSquare, Headphones, Award, Speech, BarChart3, ChevronDown, Check, Github
} from 'lucide-react';

export default function LandingPage() {
    const user = useUser();
    const router = useRouter();
    const [activeCoach, setActiveCoach] = useState(0);
    const [openFaq, setOpenFaq] = useState(null);

    // Auto-redirect authenticated users directly to the dashboard if they are logging in
    useEffect(() => {
        if (user && typeof window !== "undefined") {
            const isInitiating = sessionStorage.getItem('initiating_login');
            const referrer = document.referrer || "";
            // Route straight to dashboard if flag is set, or if they are returning from the login handler
            if (isInitiating === 'true' || referrer.includes('/handler/sign-in') || referrer.includes('/handler/sign-up')) {
                sessionStorage.removeItem('initiating_login');
                router.replace('/dashboard');
            }
        }
    }, [user, router]);

    const handleGetStarted = () => {
        if (typeof window !== "undefined") {
            sessionStorage.setItem('initiating_login', 'true');
        }
        router.push('/dashboard');
    };

    const coaches = [
        { name: "Ethan", role: "Executive & Business Coach", voice: "Helios (Authoritative)", avatar: "👨‍💼", image: "/Ethan.jpg", desc: "Specializes in boardroom presentations, technical mock interviews, and high-impact executive speech patterns." },
        { name: "Sofia", role: "Public Speaking & Keynote Coach", voice: "Luna (Encouraging)", avatar: "👩‍🏫", image: "/Sofia.jpg", desc: "Perfect for keynote rehearsals, confidence building, pacing control, and dynamic voice modulation." },
        { name: "Justin", role: "Debate & Rhetoric Specialist", voice: "Zeus (Analytical)", avatar: "👨‍⚖️", image: "/Justin.jpg", desc: "Master logical reasoning, spontaneous debate rebuttals, conversational flow, and rapid argumentation structure." },
        { name: "Amy", role: "Language & ESL Specialist", voice: "Stella (Warm)", avatar: "👩‍⚕️", image: "/Amy.jpg", desc: "Focuses on pronunciation accuracy, structural fluency, conversational speech, and active accent learning." },
        { name: "Brian", role: "Leadership & Presentation Master", voice: "Zeus (Clear)", avatar: "👨‍💻", image: "/Brian.jpg", desc: "Provides structured logic coaching, presentation delivery metrics, leadership posture, and professional storytelling." }
    ];

    const features = [
        { icon: Mic, title: "Sub-Second Audio Stream", desc: "A singular bi-directional WebSocket connection that streams audio in real-time with sub-second, conversation-like response times." },
        { icon: BookOpen, title: "Interactive Exercises", desc: "Toggle between Mock Interviews, Presentation Prep, Debate Labs, Language Learning, and soothing Meditation Sprints." },
        { icon: Brain, title: "Active Interruption", desc: "Speak naturally. The conversational engine detects voice overlays, kills speaker streams, and handles dynamic context shifts on-the-fly." },
        { icon: Trophy, title: "Gemini Feedback Summaries", desc: "Every call triggers a comprehensive diagnostic summary highlighting verbal pacing, fillers, grammar, and improvement steps." },
        { icon: Users, title: "Expert Aura Cast", desc: "Switch between custom AI expert personas, each matching specialized Aura model configurations for tailored feedback." },
        { icon: Target, title: "Protected Billing Sandbox", desc: "Dynamic character monitoring bills accounts in real-time, auto-suspending connections to prevent surprise token charges." }
    ];

    const steps = [
        { 
            icon: Users, 
            title: "Choose Your Coach", 
            desc: "Select from our roster of five specialized AI expert personas, each configured with unique voice models and professional focus areas.",
            preview: (
                <div className="bg-white rounded-2xl p-4 border border-border/80 shadow-sm w-full text-left space-y-3">
                    <div className="text-[10px] uppercase tracking-wider text-primary font-bold">Select Voice Profile</div>
                    <div className="space-y-2">
                        <div className="flex items-center gap-3 p-2 bg-primary/5 rounded-xl border border-primary/20">
                            <span className="text-xl">👩‍🏫</span>
                            <div>
                                <div className="text-xs font-bold text-[#1E1C1A]">Sofia (Luna Model)</div>
                                <div className="text-[9px] text-[#6B665E]">Public Speaking Specialist</div>
                            </div>
                            <Check size={12} className="ml-auto text-primary shrink-0" />
                        </div>
                        <div className="flex items-center gap-3 p-2 bg-[#FAF8F5] rounded-xl border border-border/40 opacity-60">
                            <span className="text-xl">👨‍💼</span>
                            <div>
                                <div className="text-xs font-bold text-[#1E1C1A]">Ethan (Helios Model)</div>
                                <div className="text-[9px] text-[#6B665E]">Executive Business Coach</div>
                            </div>
                        </div>
                    </div>
                </div>
            )
        },
        { 
            icon: Speech, 
            title: "Pick Practice Mode", 
            desc: "Choose from 10+ active scenarios including Mock Interviews, Keynote Rehearsals, Spontaneous Debates, or soothing Meditation.",
            preview: (
                <div className="bg-white rounded-2xl p-4 border border-border/80 shadow-sm w-full space-y-2.5">
                    <div className="text-[10px] uppercase tracking-wider text-accent font-bold">Choose Scenario</div>
                    <div className="grid grid-cols-2 gap-2">
                        <div className="p-2 border border-border/60 bg-[#FAF8F5] rounded-lg text-center text-[10px] font-bold text-[#1E1C1A]">Mock Interview</div>
                        <div className="p-2 border border-accent/30 bg-accent/5 rounded-lg text-center text-[10px] font-bold text-accent">Debate Lab</div>
                        <div className="p-2 border border-border/60 bg-[#FAF8F5] rounded-lg text-center text-[10px] font-bold text-[#1E1C1A]">Pitch Arena</div>
                        <div className="p-2 border border-border/60 bg-[#FAF8F5] rounded-lg text-center text-[10px] font-bold text-[#1E1C1A]">Storytelling</div>
                    </div>
                </div>
            )
        },
        { 
            icon: Mic, 
            title: "Speak Naturally", 
            desc: "Start a live audio session. Our real-time streaming agent listens, processes context, and speaks back instantly with sub-second lag.",
            preview: (
                <div className="bg-white rounded-2xl p-4 border border-border/80 shadow-sm w-full space-y-3">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
                            <span className="text-[9px] text-emerald-600 font-bold uppercase">Streaming live</span>
                        </div>
                        <span className="text-[9px] text-[#6B665E]">01:45</span>
                    </div>
                    <div className="flex items-end justify-center gap-1 h-8">
                        <span className="w-1 bg-primary rounded-full h-4 animate-pulse" style={{ animationDelay: '0.1s' }}></span>
                        <span className="w-1 bg-accent rounded-full h-8 animate-pulse" style={{ animationDelay: '0.3s' }}></span>
                        <span className="w-1 bg-primary rounded-full h-6 animate-pulse" style={{ animationDelay: '0.2s' }}></span>
                        <span className="w-1 bg-accent rounded-full h-3 animate-pulse" style={{ animationDelay: '0.4s' }}></span>
                        <span className="w-1 bg-primary rounded-full h-7 animate-pulse" style={{ animationDelay: '0.15s' }}></span>
                    </div>
                </div>
            )
        },
        { 
            icon: BarChart3, 
            title: "Review Insights", 
            desc: "After hanging up, receive structured AI performance feedback cards, transcripts, and custom notes to track your progress.",
            preview: (
                <div className="bg-white rounded-2xl p-4 border border-border/80 shadow-sm w-full text-left space-y-2.5">
                    <div className="text-[10px] uppercase tracking-wider text-purple-600 font-bold">Feedback Diagnostic</div>
                    <div className="space-y-1.5 text-[9px] text-[#1E1C1A]">
                        <div className="flex justify-between">
                            <span className="text-[#6B665E]">Pacing Control:</span>
                            <span className="font-bold text-emerald-600">Excellent (92)</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-[#6B665E]">Filler Words:</span>
                            <span className="font-bold text-amber-600">Moderate (5 "uh")</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-[#6B665E]">Grammar Accuracy:</span>
                            <span className="font-bold text-primary">Strong (98%)</span>
                        </div>
                    </div>
                </div>
            )
        }
    ];

    const useCases = [
        { badge: "Career Growth", title: "Ace Job Interviews", desc: "Simulate intense, industry-specific technical panels. Practice answering hard questions under pressure and get immediate feedback on your structured delivery." },
        { badge: "Leadership", title: "Deliver Keynote Speeches", desc: "Rehearse executive board presentations or public keynotes. Train on breathing pacing, eliminating filler words, and keeping your tone engaging." },
        { badge: "Fluency", title: "Master A New Language", desc: "Practice conversational fluency with friendly, encouraging native AI speakers who provide pronunciation reviews and syntax correction." },
        { badge: "Confidence", title: "Engage In Spontaneous Debates", desc: "Sharpen your logical reasoning and conversational reflexes by defending arguments against a sharp, analytical AI sparring partner." }
    ];

    const stats = [
        { value: "240ms", label: "Response Latency" },
        { value: "5 Expert", label: "Aura Voice Personas" },
        { value: "100%", label: "Bi-directional WebSocket" },
        { value: "Zero", label: "HTTP Connection Lag" }
    ];

    const faqs = [
        {
            q: "How does Vocal-Vista achieve sub-second response latency?",
            a: "Vocal-Vista establishes a direct, stateful bi-directional WebSocket connection between your browser and our speech-processing engine. Instead of buffering audio and making stitching requests, it streams voice chunks in real-time, allowing our AI models to respond instantly, mimicking a natural face-to-face conversation."
        },
        {
            q: "What AI models power the speech coach personalities?",
            a: "Our conversational logic is powered by highly tuned, low-latency LLMs, combined with top-tier speech synthesis technologies. Feedback analysis reports are structured and processed by Google's Gemini models, offering diagnostic feedback on pacing, structural alignment, and vocabulary."
        },
        {
            q: "Is my voice data and practice sessions secure?",
            a: "Absolutely. We prioritize your privacy. All voice streams are processed dynamically in-memory and are never stored or used to train public models. Once your session ends, the transient websocket data is destroyed, leaving only your personal dashboard summary reports and transcripts visible exclusively to you."
        },
        {
            q: "What types of communication modes are available?",
            a: "Vocal-Vista offers over 10 custom modes, classified into 'Lectures & Speeches' (Topic Based Lecture, Presentation Rehearsal, Meditation Sprints) and 'Prep & Feedback' (Technical Mock Interviews, Debate Sparring, Language Learning, and Storytelling)."
        }
    ];

    return (
        <div className="flex flex-col min-h-screen bg-background text-foreground selection:bg-primary/20 overflow-x-hidden">
            {/* Header */}
            <header className="sticky top-0 z-50 backdrop-blur-md bg-background/80 border-b border-border transition-all">
                <div className="max-w-7xl mx-auto flex justify-between items-center px-4 sm:px-6 py-4">
                    <Link href="/" className="flex items-center gap-3 group">
                        <div className="relative w-8 h-8 sm:w-10 sm:h-10 transition-transform group-hover:scale-110 shrink-0">
                            <Image 
                                src="/logo.svg" 
                                alt="Vocal Vista Logo" 
                                fill
                                className="object-contain"
                            />
                        </div>
                        <span className="text-lg sm:text-xl font-bold tracking-tight text-foreground whitespace-nowrap">
                            Vocal<span className="text-primary font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-primary to-indigo-500">Vista</span>
                        </span>
                    </Link>
                    <div className="flex items-center gap-2 sm:gap-4 shrink-0">
                        <a 
                            href="https://github.com/samolubukun/Vocal-Vista" 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="flex items-center gap-2 px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold border border-border/80 rounded-2xl bg-card hover:bg-accent/10 transition-all text-foreground hover:border-primary/50"
                            title="Star on GitHub"
                        >
                            <Github size={16} className="text-primary" />
                            <span className="hidden sm:inline">Star on GitHub</span>
                        </a>
                        {user ? (
                            <Button 
                                onClick={handleGetStarted}
                                className="px-4 sm:px-5 py-2 text-xs sm:text-sm bg-primary text-primary-foreground hover:bg-primary/90 rounded-2xl transition-all shadow-lg shadow-primary/25 font-bold flex items-center gap-1.5 cursor-pointer"
                            >
                                Open App
                                <ChevronRight size={14} />
                            </Button>
                        ) : (
                            <Button 
                                onClick={handleGetStarted}
                                className="px-4 sm:px-5 py-2 text-xs sm:text-sm bg-primary text-primary-foreground hover:bg-primary/90 rounded-2xl transition-all shadow-lg shadow-primary/25 font-bold cursor-pointer"
                            >
                                Start Coaching
                            </Button>
                        )}
                    </div>
                </div>
            </header>

            <main className="flex-1">
                {/* Hero Section - Dark Premium Theme inspired header background */}
                <section className="relative bg-[#1E2036] text-white py-20 lg:py-28 px-6 overflow-hidden border-b border-border/30">
                    <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
                    <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary/20 rounded-full filter blur-[100px] pointer-events-none"></div>
                    <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-accent/10 rounded-full filter blur-[100px] pointer-events-none"></div>
                    
                    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
                        {/* Left Column */}
                        <div className="lg:col-span-7 space-y-8 text-left">
                            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-serif tracking-tight leading-[1.05]">
                                Master your speaking with <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-indigo-400">Conversational Voice AI</span>
                            </h1>

                            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl leading-relaxed">
                                Meet your dynamic speech co-pilot. Practice mock interviews, public keynotes, and language flow with instant audio streams and Gemini feedback diagnostics.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4 pt-2">
                                <Button 
                                    className="w-full sm:w-auto px-8 py-6 text-base bg-primary text-primary-foreground hover:bg-primary/95 rounded-2xl 
                                    transition-all hover:scale-[1.02] shadow-lg shadow-primary/30 group font-bold cursor-pointer"
                                    onClick={handleGetStarted}
                                >
                                    {user ? "Open App" : "Start Session Free"}
                                    <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </Button>
                                <a 
                                    href="https://github.com/samolubukun/Vocal-Vista"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-full sm:w-auto px-8 py-4 text-base rounded-2xl border border-white/20 bg-white/5 hover:bg-white/10 text-white transition-all font-semibold cursor-pointer flex items-center justify-center gap-2.5"
                                >
                                    <Github size={20} />
                                    <span>GitHub Repository</span>
                                </a>
                            </div>
                        </div>

                        {/* Right Column: Connection Dashboard Mockup */}
                        <div className="lg:col-span-5 flex justify-center">
                            <div className="relative w-full max-w-md p-6 sm:p-8 bg-gradient-to-b from-[#282B4B] to-[#1E2036] rounded-[32px] border border-white/10 shadow-2xl overflow-hidden">
                                <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
                                <div className="relative flex flex-col items-center text-center space-y-6">
                                    <div className="relative">
                                        <div className="absolute inset-0 bg-primary/20 rounded-full blur-2xl animate-pulse"></div>
                                        <div className="relative w-24 h-24 bg-gradient-to-tr from-primary to-indigo-600 rounded-full flex items-center justify-center border-4 border-[#1C1B1A] shadow-xl">
                                            <AudioLines className="w-10 h-10 text-white animate-bounce" />
                                        </div>
                                    </div>

                                    <div className="space-y-1">
                                        <h3 className="font-bold text-lg text-white">VocalVista Live Agent</h3>
                                        <p className="text-[10px] text-emerald-400 font-bold tracking-wider uppercase animate-pulse flex items-center gap-1.5 justify-center">
                                            <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                                            Connected via WebSocket
                                        </p>
                                    </div>

                                    {/* Waveform Visualization */}
                                    <div className="flex items-end gap-1.5 h-14 justify-center w-full px-6 py-2 bg-white/5 rounded-2xl border border-white/10">
                                        <div className="w-1 bg-primary rounded-full h-8 animate-pulse" style={{ animationDelay: '0.1s' }}></div>
                                        <div className="w-1 bg-accent rounded-full h-12 animate-pulse" style={{ animationDelay: '0.3s' }}></div>
                                        <div className="w-1 bg-primary rounded-full h-10 animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                                        <div className="w-1 bg-accent rounded-full h-6 animate-pulse" style={{ animationDelay: '0.4s' }}></div>
                                        <div className="w-1 bg-primary rounded-full h-11 animate-pulse" style={{ animationDelay: '0.5s' }}></div>
                                    </div>

                                    <p className="text-sm italic text-muted-foreground">
                                        "Hi! I am your AI public speaking coach. Start speaking whenever you are ready."
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Stats Section bar */}
                <section className="bg-gradient-to-r from-primary/10 via-background to-primary/5 border-b border-border py-12">
                    <div className="max-w-7xl mx-auto px-6">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                            {stats.map((stat, index) => (
                                <div key={index} className="text-center space-y-2">
                                    <div className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-primary font-serif">
                                        {stat.value}
                                    </div>
                                    <div className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Interactive Grid: "To accomplish your goals..." */}
                <section className="py-20 lg:py-32 px-6 bg-background relative overflow-hidden">
                    <div className="max-w-7xl mx-auto space-y-16">
                        <div className="text-center max-w-3xl mx-auto space-y-4">
                            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-accent/10 rounded-full border border-accent/20">
                                <Target className="w-4 h-4 text-accent" />
                                <span className="text-xs font-bold text-accent uppercase tracking-wider">Goal Accomplishment</span>
                            </div>
                            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif tracking-tight">
                                Designed for real verbal improvement
                            </h2>
                            <p className="text-base sm:text-lg text-muted-foreground">
                                Everything you need to practice speaking under pressure, with contextual analytics and expert AI models.
                            </p>
                        </div>

                        {/* Interactive Feature Mockups Layout */}
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                            {/* Card 1: Interactive Conversation mock */}
                            <div className="bg-card p-8 rounded-[28px] border border-border shadow-sm flex flex-col justify-between hover:shadow-md hover:border-primary/30 transition-all group">
                                <div className="space-y-6">
                                    <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center">
                                        <MessageSquare className="w-6 h-6 text-primary" />
                                    </div>
                                    <div className="space-y-2">
                                        <h3 className="text-xl font-bold font-serif">Contextual AI Conversations</h3>
                                        <p className="text-muted-foreground text-sm leading-relaxed">
                                            Speak naturally. Vocal-Vista listens, waits for you to finish, and responds dynamically. It even supports active interruption detection.
                                        </p>
                                    </div>
                                </div>

                                {/* Mock UI preview */}
                                <div className="mt-8 p-4 bg-muted/20 border border-border rounded-2xl space-y-3">
                                    <div className="flex gap-2">
                                        <span className="w-6 h-6 rounded-full bg-primary/15 flex items-center justify-center text-[10px] shrink-0">👩‍🏫</span>
                                        <div className="p-2.5 bg-card border border-border/80 rounded-2xl rounded-tl-none text-xs text-foreground leading-normal">
                                            How do you handle disagreement in engineering boards?
                                        </div>
                                    </div>
                                    <div className="flex gap-2 justify-end">
                                        <div className="p-2.5 bg-primary text-primary-foreground rounded-2xl rounded-tr-none text-xs leading-normal">
                                            I focus on concrete metrics and design alternatives...
                                        </div>
                                        <span className="w-6 h-6 rounded-full bg-accent/25 flex items-center justify-center text-[10px] shrink-0">👤</span>
                                    </div>
                                </div>
                            </div>

                            {/* Card 2: Interactive Accent/Fluency drill mock */}
                            <div className="bg-card p-8 rounded-[28px] border border-border shadow-sm flex flex-col justify-between hover:shadow-md hover:border-accent/30 transition-all group">
                                <div className="space-y-6">
                                    <div className="w-12 h-12 bg-accent/10 rounded-2xl flex items-center justify-center">
                                        <Volume2 className="w-6 h-6 text-accent" />
                                    </div>
                                    <div className="space-y-2">
                                        <h3 className="text-xl font-bold font-serif">Dynamic Pronunciation Drills</h3>
                                        <p className="text-muted-foreground text-sm leading-relaxed">
                                            Practice pronunciation and verbal speed. Our system measures spoken patterns and breaks down pronunciation diagnostics down to the word level.
                                        </p>
                                    </div>
                                </div>

                                {/* Mock UI preview */}
                                <div className="mt-8 p-4 bg-muted/20 border border-border rounded-2xl space-y-2">
                                    <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Pronunciation Accuracy</div>
                                    <div className="flex flex-wrap gap-1">
                                        <span className="px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/25 rounded-md text-[10px] font-bold text-emerald-600">Masterful</span>
                                        <span className="px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/25 rounded-md text-[10px] font-bold text-emerald-600">presentation</span>
                                        <span className="px-2 py-0.5 bg-amber-500/10 border border-amber-500/25 rounded-md text-[10px] font-bold text-amber-600">delivery</span>
                                    </div>
                                    <div className="text-[9px] text-muted-foreground italic pt-1">Click any word to hear correct pronunciation reference.</div>
                                </div>
                            </div>

                            {/* Card 3: Stats Score tracker */}
                            <div className="bg-card p-8 rounded-[28px] border border-border shadow-sm flex flex-col justify-between hover:shadow-md hover:border-indigo-500/30 transition-all group">
                                <div className="space-y-6">
                                    <div className="w-12 h-12 bg-indigo-500/10 rounded-2xl flex items-center justify-center">
                                        <BarChart3 className="w-6 h-6 text-indigo-500" />
                                    </div>
                                    <div className="space-y-2">
                                        <h3 className="text-xl font-bold font-serif">Speech Diagnostics Dashboard</h3>
                                        <p className="text-muted-foreground text-sm leading-relaxed">
                                            Keep track of your speaking consistency, daily usage milestones, active streaks, and detailed report metrics from previous sessions.
                                        </p>
                                    </div>
                                </div>

                                {/* Mock UI preview */}
                                <div className="mt-8 p-4 bg-[#282B4B] border border-white/5 rounded-2xl text-white space-y-2">
                                    <div className="flex justify-between items-center text-[10px] font-bold">
                                        <span className="text-muted-foreground uppercase">Speaking Streak</span>
                                        <span className="text-amber-400">🔥 5 Days</span>
                                    </div>
                                    <div className="w-full bg-white/10 rounded-full h-1.5">
                                        <div className="bg-gradient-to-r from-primary to-indigo-500 h-1.5 rounded-full" style={{ width: '70%' }}></div>
                                    </div>
                                    <div className="text-[9px] text-muted-foreground text-right">Progress towards Executive Maestro Badge</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Coach Selection Spotlight */}
                <section className="py-20 lg:py-32 px-6 bg-muted/10 border-y border-border relative overflow-hidden">
                    <div className="max-w-7xl mx-auto space-y-16">
                        <div className="text-center max-w-3xl mx-auto space-y-4">
                            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-primary/10 rounded-full border border-primary/20">
                                <Users className="w-4 h-4 text-primary" />
                                <span className="text-xs font-bold text-primary uppercase tracking-wider">Meet the Experts</span>
                            </div>
                            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif tracking-tight">
                                Handcrafted AI Coaching Cast
                            </h2>
                            <p className="text-base sm:text-lg text-muted-foreground">
                                Select specialized coaches tailored to specific presentation, interview, or conversational requirements.
                            </p>
                        </div>

                        {/* Interactive Selector */}
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                            {/* Selector buttons */}
                            <div className="lg:col-span-5 space-y-4">
                                {coaches.map((coach, index) => (
                                    <button
                                        key={index}
                                        onClick={() => setActiveCoach(index)}
                                        className={`w-full text-left p-4 sm:p-5 rounded-2xl border transition-all duration-300 flex items-center gap-4 cursor-pointer
                                        ${activeCoach === index 
                                            ? 'bg-card border-primary shadow-md ring-1 ring-primary' 
                                            : 'bg-card/40 border-border hover:bg-card/80 hover:border-border/80'}`}
                                    >
                                        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-2xl shadow-sm shrink-0 border border-border">
                                            {coach.avatar}
                                        </div>
                                        <div className="space-y-0.5">
                                            <h3 className="font-bold text-base">{coach.name}</h3>
                                            <p className="text-xs text-muted-foreground font-medium">{coach.role}</p>
                                        </div>
                                    </button>
                                ))}
                            </div>

                            {/* Detailed Spotlight display Card */}
                            <div className="lg:col-span-7 bg-card p-8 sm:p-10 rounded-[32px] border border-border shadow-xl space-y-6 relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full filter blur-3xl pointer-events-none"></div>
                                <div className="flex flex-wrap items-center justify-between gap-4">
                                    <div className="space-y-1">
                                        <span className="text-[10px] font-bold uppercase tracking-wider text-primary">Active Spotlight Persona</span>
                                        <h3 className="text-2xl sm:text-3xl font-extrabold font-serif">{coaches[activeCoach].name}</h3>
                                    </div>
                                    <div className="px-3.5 py-1.5 bg-primary/5 rounded-full border border-primary/20 flex items-center gap-2">
                                        <Volume2 className="w-4 h-4 text-primary" />
                                        <span className="text-xs font-bold text-primary">{coaches[activeCoach].voice}</span>
                                    </div>
                                </div>
                                
                                <p className="text-base sm:text-lg text-[#6B665E] leading-relaxed">
                                    "{coaches[activeCoach].desc}"
                                </p>

                                <div className="border-t border-border pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                                    <div className="text-xs sm:text-sm text-muted-foreground font-medium">
                                        Active Coaching Model: <span className="font-bold text-foreground">GPT-4o Voice Engine</span>
                                    </div>
                                    <Button onClick={handleGetStarted} className="w-full sm:w-auto rounded-xl flex items-center justify-center gap-2 cursor-pointer">
                                        Choose {coaches[activeCoach].name}
                                        <ChevronRight size={16} />
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* How it Works with STACKED STICKY CARDS scrolling effect */}
                <section className="py-20 lg:py-32 px-6 bg-background relative overflow-hidden border-b border-border">
                    <div className="max-w-5xl mx-auto space-y-16">
                        <div className="text-center space-y-4">
                            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-indigo-500/10 rounded-full border border-indigo-500/20">
                                <Headphones className="w-4 h-4 text-indigo-500" />
                                <span className="text-xs font-bold text-indigo-500 uppercase tracking-wider">Simple Workflow</span>
                            </div>
                            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif tracking-tight">
                                How it works
                            </h2>
                        </div>

                        {/* Stacked Cards Container */}
                        <div className="relative space-y-8 md:space-y-12">
                            {steps.map((step, index) => {
                                return (
                                    <div 
                                        key={index} 
                                        className="relative md:sticky top-auto md:top-[var(--sticky-top)] rounded-[28px] overflow-hidden border border-border shadow-md bg-card grid grid-cols-1 md:grid-cols-2 transition-all duration-300"
                                        style={{ 
                                            '--sticky-top': `calc(100px + ${index * 30}px)`
                                        }}
                                    >
                                        {/* Left half: Description */}
                                        <div className="p-6 sm:p-8 md:p-12 bg-[#FAF8F5] relative flex flex-col justify-between items-start space-y-6 sm:space-y-8 min-h-[220px] sm:min-h-[280px] overflow-hidden">
                                            {/* Giant Serif Background Number - More visible */}
                                            <span className="text-[120px] sm:text-[150px] md:text-[200px] font-serif font-light text-primary/10 absolute right-4 sm:right-8 top-[-20px] sm:top-[-30px] select-none pointer-events-none z-0">
                                                {index + 1}
                                            </span>

                                            <div className="relative z-10 flex items-center gap-3">
                                                <span className="text-xs font-bold text-[#6C5CE7] tracking-wider font-mono">0{index + 1} / 04</span>
                                                <div className="w-12 h-[1px] bg-[#6C5CE7]/30"></div>
                                            </div>

                                            <div className="space-y-3 relative z-10 text-left">
                                                <h3 className="font-bold text-2xl sm:text-3xl font-serif text-[#1E1C1A]">{step.title}</h3>
                                                <p className="text-[#6B665E] text-sm sm:text-base leading-relaxed">{step.desc}</p>
                                            </div>
                                        </div>

                                        {/* Right half: Cool Lavender-Purple side containing Light Mockup Preview */}
                                        <div className="p-6 sm:p-8 bg-[#F1EEFE] flex items-center justify-center min-h-[200px] sm:min-h-[280px] border-t md:border-t-0 md:border-l border-border/60">
                                            <div className="w-full max-w-xs transform hover:scale-[1.03] transition-transform duration-300">
                                                {step.preview}
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </section>

                {/* Dynamic Practice Use Cases */}
                <section className="py-20 lg:py-32 px-6 bg-muted/10 border-t border-border relative overflow-hidden">
                    <div className="max-w-7xl mx-auto space-y-16">
                        <div className="text-center max-w-3xl mx-auto space-y-4">
                            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-accent/10 rounded-full border border-accent/20">
                                <Award className="w-4 h-4 text-accent" />
                                <span className="text-xs font-bold text-accent uppercase tracking-wider">Targeted Training</span>
                            </div>
                            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif tracking-tight">
                                Tailored to Your Speaking Goals
                            </h2>
                            <p className="text-base sm:text-lg text-muted-foreground">
                                Practice real-life scenarios and achieve concrete conversational outcomes.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {useCases.map((useCase, index) => (
                                <div 
                                    key={index}
                                    className="bg-card/40 hover:bg-card p-8 rounded-[32px] border border-border transition-all duration-300 shadow-sm flex flex-col justify-between space-y-6"
                                >
                                    <div className="space-y-4 text-left">
                                        <span className="inline-block px-3 py-1 bg-primary/10 rounded-full border border-primary/20 text-xs font-bold text-primary">
                                            {useCase.badge}
                                        </span>
                                        <h3 className="text-2xl font-bold font-serif">{useCase.title}</h3>
                                        <p className="text-[#6B665E] text-sm sm:text-base leading-relaxed">{useCase.desc}</p>
                                    </div>
                                    <div className="flex items-center gap-2 text-primary font-bold text-sm cursor-pointer hover:underline" onClick={handleGetStarted}>
                                        Explore Scenario
                                        <ArrowRight size={16} />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Frequently Asked Questions accordion */}
                <section className="py-20 lg:py-32 px-6 bg-background border-t border-border relative overflow-hidden">
                    <div className="max-w-4xl mx-auto space-y-16">
                        <div className="text-center space-y-4">
                            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-primary/10 rounded-full border border-primary/20">
                                <Brain className="w-4 h-4 text-primary" />
                                <span className="text-xs font-bold text-primary uppercase tracking-wider">FAQ</span>
                            </div>
                            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif tracking-tight">
                                Questions? We have answers.
                            </h2>
                            <p className="text-base sm:text-lg text-muted-foreground">
                                Find responses to common questions about real-time streaming, safety, and models.
                            </p>
                        </div>

                        <div className="space-y-4">
                            {faqs.map((faq, index) => (
                                <div 
                                    key={index} 
                                    className="border border-border bg-card rounded-2xl overflow-hidden transition-all duration-200"
                                >
                                    <button
                                        onClick={() => setOpenFaq(openFaq === index ? null : index)}
                                        className="w-full flex justify-between items-center p-6 text-left font-bold text-foreground cursor-pointer hover:bg-muted/5 transition-colors gap-4"
                                    >
                                        <span className="text-sm sm:text-base">{faq.q}</span>
                                        <ChevronDown 
                                            size={18} 
                                            className={`text-muted-foreground transition-transform duration-300 shrink-0 ${openFaq === index ? 'rotate-180 text-primary' : ''}`} 
                                        />
                                    </button>
                                    <div 
                                        className={`transition-all duration-300 ease-in-out overflow-hidden ${openFaq === index ? 'max-h-[200px] border-t border-border/60' : 'max-h-0'}`}
                                    >
                                        <div className="p-6 text-sm text-[#6B665E] leading-relaxed bg-muted/10 text-left">
                                            {faq.a}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Section Before the Footer: Bold split-grid callout block */}
                <section className="py-24 px-6 bg-[#1E2036] text-white border-t border-border/30 relative overflow-hidden">
                    <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
                    <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 items-start relative z-10">
                        {/* Left Column: Bold Statement */}
                        <div className="md:col-span-6 space-y-6 text-left relative">
                            {/* Top yellow/primary short line */}
                            <div className="w-16 h-1 bg-[#6C5CE7] mb-6"></div>
                            <h2 className="text-4xl sm:text-5xl font-serif font-light text-white leading-[1.25] tracking-tight">
                                VocalVista exists because active communication prep unlocks career growth. And we wanted everyone to have immediate access to world-class coaching.
                            </h2>
                        </div>

                        {/* Right Column: Context details & Call to action */}
                        <div className="md:col-span-6 space-y-6 text-left text-white md:pt-6">
                            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                                Most public speaking courses or general guidelines sell generic tips. They teach theory, posture checklists, and grammar templates.
                            </p>
                            
                            <div className="space-y-1">
                                <p className="text-muted-foreground text-sm font-sans">They sell theory.</p>
                                <h3 className="text-4xl font-serif italic text-[#00D2A0] mb-6">
                                    We build muscle memory.
                                </h3>
                            </div>

                            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed font-sans">
                                Practice with live audio feedback. Rehearse presentations, control breathing, eliminate filler words under pressure, and experience natural WebSocket streaming. That's <strong className="text-white">unlimited training sessions</strong> powered by low-latency voice engines, allowing you to <span className="px-1.5 py-0.5 bg-primary text-primary-foreground font-bold rounded">perfect your delivery</span>.
                            </p>

                            <div className="space-y-4 pt-6">
                                <Button 
                                    onClick={handleGetStarted}
                                    className="px-8 py-3 text-sm bg-primary text-primary-foreground hover:bg-primary/95 rounded-full transition-all font-bold cursor-pointer font-sans"
                                >
                                    Start free
                                </Button>
                                
                                <div>
                                    <Link 
                                        href="/dashboard"
                                        className="px-6 py-2 border border-white/25 rounded-full text-xs text-white hover:bg-white/5 transition-all inline-block font-sans"
                                    >
                                        Already convinced? Open your dashboard
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            {/* Footer */}
            <footer className="border-t border-border bg-card/50 py-16 px-6">
                <div className="max-w-3xl mx-auto flex flex-col items-center text-center space-y-6">
                    <div className="relative w-12 h-12">
                        <Image 
                            src="/logo.svg" 
                            alt="Vocal Vista Logo" 
                            fill
                            className="object-contain"
                        />
                    </div>
                    
                    <span className="text-xl font-bold tracking-tight text-foreground">
                        Vocal<span className="text-primary font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-primary to-indigo-500">Vista</span>
                    </span>

                    <p className="text-sm text-[#6B665E] max-w-md leading-relaxed">
                        Real-time AI voice coaching. Conversational flow practice with sub-second feedback.
                    </p>

                    <div className="flex items-center justify-center gap-4 text-xs font-semibold text-muted-foreground">
                        <a 
                            href="https://github.com/samolubukun/Vocal-Vista" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="flex items-center gap-1.5 hover:text-primary transition-colors"
                        >
                            <Github size={14} />
                            GitHub
                        </a>
                        <span>•</span>
                        <a 
                            href="https://github.com/samolubukun/Vocal-Vista/blob/main/CONTRIBUTING.md" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="hover:text-primary transition-colors"
                        >
                            Contributing
                        </a>
                        <span>•</span>
                        <a 
                            href="https://github.com/samolubukun/Vocal-Vista/blob/main/LICENSE" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="hover:text-primary transition-colors"
                        >
                            MIT License
                        </a>
                    </div>

                    <div className="w-16 h-px bg-border"></div>

                    <div className="space-y-3 text-[10px] font-semibold text-muted-foreground uppercase tracking-widest">
                        <p>© {new Date().getFullYear()} VOCALVISTA. ALL RIGHTS RESERVED.</p>
                        <p className="normal-case tracking-normal font-medium text-sm text-[#6B665E]">
                            Designed and developed by{" "}
                            <a 
                                href="https://samuelolubukun.netlify.app/" 
                                target="_blank" 
                                relative="noopener noreferrer" 
                                className="text-primary hover:underline font-bold transition-colors"
                            >
                                Samuel Olubukun
                            </a>
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
