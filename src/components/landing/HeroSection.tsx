"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, Zap, TrendingUp } from "lucide-react";
import Link from "next/link";

export function HeroSection() {
    return (
        <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
            {/* Background Elements */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-background to-background z-0" />
            <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-primary/20 rounded-full blur-[100px] animate-pulse-slow" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-[100px] animate-pulse-slow delay-1000" />

            {/* Grid Pattern */}
            <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" />

            <div className="container relative z-10 px-4 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="max-w-4xl mx-auto"
                >
                    <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 rounded-full px-3 py-1 mb-8 backdrop-blur-sm">
                        <span className="flex h-2 w-2 rounded-full bg-accent animate-pulse"></span>
                        <span className="text-sm font-medium text-slate-300">The Future of AI workflows is here</span>
                    </div>

                    <h1 className="text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-slate-500 mb-6 leading-tight">
                        Unlock the True Power of <br />
                        <span className="text-primary">Artificial Intelligence</span>
                    </h1>

                    <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
                        Buy high-quality prompts to supercharge your efficiency, or sell your best prompts to a global audience. ThePacks is the marketplace for the AI generation.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
                        <Link href="/login?intent=buyer">
                            <Button variant="glowing" size="lg" className="group">
                                Explore Market <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                            </Button>
                        </Link>
                        <Link href="/login?intent=seller">
                            <Button variant="outline" size="lg">
                                Start Selling
                            </Button>
                        </Link>
                    </div>
                </motion.div>

                {/* Floating Stats/Elements */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5, duration: 1 }}
                    className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto"
                >
                    <div className="bg-white/5 border border-white/10 p-4 rounded-xl backdrop-blur-sm">
                        <div className="flex items-center space-x-3 mb-2">
                            <div className="p-2 bg-primary/20 rounded-lg">
                                <Zap className="h-5 w-5 text-primary" />
                            </div>
                            <div className="text-left">
                                <p className="text-2xl font-bold text-white">10x</p>
                                <p className="text-xs text-slate-400">Faster Workflows</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white/5 border border-white/10 p-4 rounded-xl backdrop-blur-sm">
                        <div className="flex items-center space-x-3 mb-2">
                            <div className="p-2 bg-secondary/20 rounded-lg">
                                <TrendingUp className="h-5 w-5 text-secondary" />
                            </div>
                            <div className="text-left">
                                <p className="text-2xl font-bold text-white">$50k+</p>
                                <p className="text-xs text-slate-400">Creator Earnings</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white/5 border border-white/10 p-4 rounded-xl backdrop-blur-sm">
                        <div className="flex items-center space-x-3 mb-2">
                            <div className="p-2 bg-accent/20 rounded-lg">
                                <Sparkles className="h-5 w-5 text-accent" />
                            </div>
                            <div className="text-left">
                                <p className="text-2xl font-bold text-white">5000+</p>
                                <p className="text-xs text-slate-400">Premium Prompts</p>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Decorative gradient at bottom */}
            <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-background to-transparent z-20" />
        </section>
    );
}

import { Sparkles } from "lucide-react";
