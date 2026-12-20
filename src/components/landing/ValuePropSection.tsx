"use client";

import { motion } from "framer-motion";
import { Search, DollarSign, Clock, ShieldCheck } from "lucide-react";

export function ValuePropSection() {
    const features = [
        {
            role: "For Buyers",
            title: "Supercharge Your Output",
            description: "Don't waste hours engineering the perfect prompt. Buy proven, high-quality prompts and get results instantly.",
            icon: <Clock className="h-8 w-8 text-secondary" />,
            items: ["Verified Quality", "Instant Access", "Diverse Categories"]
        },
        {
            role: "For Sellers",
            title: "Monetize Your Expertise",
            description: "You've mastered the art of AI communication. Now turn that skill into a recurring income stream.",
            icon: <DollarSign className="h-8 w-8 text-primary" />,
            items: ["High Commission", "Global Reach", "Secure Payments"]
        }
    ];

    return (
        <section className="py-24 relative bg-background">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
                        Why Choose ThePacks?
                    </h2>
                    <p className="text-slate-400 max-w-2xl mx-auto">
                        Whether you're looking to save time or make money, we've built the ultimate ecosystem for the AI economy.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {features.map((feature, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.2 }}
                            className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-colors group"
                        >
                            <div className="flex items-center justify-between mb-6">
                                <span className="text-sm font-semibold tracking-wider uppercase text-slate-500">{feature.role}</span>
                                <div className="p-3 bg-white/5 rounded-xl group-hover:scale-110 transition-transform duration-300">
                                    {feature.icon}
                                </div>
                            </div>

                            <h3 className="text-2xl font-bold text-white mb-4">{feature.title}</h3>
                            <p className="text-slate-400 mb-8 leading-relaxed">
                                {feature.description}
                            </p>

                            <ul className="space-y-3">
                                {feature.items.map((item, i) => (
                                    <li key={i} className="flex items-center text-slate-300">
                                        <ShieldCheck className="h-5 w-5 text-accent mr-3" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
