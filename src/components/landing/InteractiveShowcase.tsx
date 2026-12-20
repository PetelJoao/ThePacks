"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Code, Image as ImageIcon, MessageSquare } from "lucide-react";

const examples = [
    {
        id: "midjourney",
        label: "Image Generation",
        icon: <ImageIcon className="w-4 h-4 mr-2" />,
        prompt: "/imagine prompt: futuristic cyberpunk city with neon lights, rain-slicked streets, flying cars, volumetric fog, cinematic lighting, photorealistic --ar 16:9 --v 5.2",
        result: "Generates high-fidelity cyberpunk environments suitable for concept art and game assets."
    },
    {
        id: "gpt4",
        label: "Coding Assistant",
        icon: <Code className="w-4 h-4 mr-2" />,
        prompt: "Act as a senior React engineer. Review the following code snippet for performance optimization and accessibility compliance. Provide a refactored version using modern hooks.",
        result: "Returns a detailed code review with specific improvements and a highly optimized refactored solution."
    },
    {
        id: "copywriting",
        label: "Marketing Copy",
        icon: <MessageSquare className="w-4 h-4 mr-2" />,
        prompt: "Write a high-converting email subject line and body for a SaaS product launch targeting enterprise CTOs. Focus on ROI and security features.",
        result: "Produces a persuasive, professional email sequence tailored to C-level executives with high open rates."
    }
];

export function InteractiveShowcase() {
    const [activeTab, setActiveTab] = useState(examples[0].id);

    return (
        <section className="py-24 bg-background/50 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4 text-white">
                        See What's Possible
                    </h2>
                    <p className="text-slate-400">
                        Explore the caliber of prompts available on ThePacks.
                    </p>
                </div>

                <div className="max-w-4xl mx-auto">
                    <div className="flex flex-wrap justify-center gap-2 mb-8">
                        {examples.map((ex) => (
                            <button
                                key={ex.id}
                                onClick={() => setActiveTab(ex.id)}
                                className={`flex items-center px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ${activeTab === ex.id
                                        ? "bg-white/10 text-white border border-white/20 shadow-[0_0_15px_rgba(255,255,255,0.1)]"
                                        : "text-slate-500 hover:text-slate-300 hover:bg-white/5"
                                    }`}
                            >
                                {ex.icon}
                                {ex.label}
                            </button>
                        ))}
                    </div>

                    <AnimatePresence mode="wait">
                        {examples.map((ex) => (
                            ex.id === activeTab && (
                                <motion.div
                                    key={ex.id}
                                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: -10, scale: 0.98 }}
                                    transition={{ duration: 0.3 }}
                                    className="bg-black/40 border border-white/10 rounded-2xl p-8 backdrop-blur-xl relative overflow-hidden"
                                >
                                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-accent to-secondary" />

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                        <div>
                                            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Input Prompt</h4>
                                            <div className="bg-slate-900/50 rounded-lg p-4 font-mono text-sm text-slate-300 min-h-[120px] border border-white/5">
                                                {ex.prompt}
                                            </div>
                                        </div>
                                        <div>
                                            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Expected Result</h4>
                                            <div className="bg-slate-900/50 rounded-lg p-4 text-sm text-slate-300 min-h-[120px] border border-white/5 flex items-center">
                                                <p>{ex.result}</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="mt-8 text-center">
                                        <Button variant="outline" size="sm">Try this Prompt</Button>
                                    </div>
                                </motion.div>
                            )
                        ))}
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
}
