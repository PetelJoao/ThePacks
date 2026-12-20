'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Sparkles, ShoppingBag, ArrowRight } from 'lucide-react'

export default function OnboardingSelectionPage() {
    return (
        <div className="flex min-h-screen items-center justify-center bg-background px-4 py-12">
            <div className="w-full max-w-4xl">
                <div className="text-center mb-12">
                    <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-primary/20 text-primary mb-6 animate-pulse-slow">
                        <Sparkles className="h-8 w-8" />
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400 mb-4">
                        Como você quer usar a ThePacks?
                    </h1>
                    <p className="text-lg text-slate-400 max-w-2xl mx-auto">
                        Personalize sua experiência escolhendo seu objetivo principal. Você poderá explorar ambas as áreas depois.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                    {/* Buyer Option */}
                    <Link href="/register?intent=buyer">
                        <motion.div
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="h-full group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 transition-all hover:border-blue-500/50 hover:bg-white/10"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                            <div className="relative z-10 flex flex-col items-center text-center h-full">
                                <div className="h-16 w-16 mb-6 rounded-2xl bg-blue-500/20 text-blue-400 flex items-center justify-center">
                                    <ShoppingBag className="h-8 w-8" />
                                </div>
                                <h3 className="text-2xl font-semibold mb-3">Quero Comprar Prompts</h3>
                                <p className="text-slate-400 mb-8 flex-grow">
                                    Acelere sua produtividade adquirindo packs criados por especialistas em IA para suas necessidades.
                                </p>
                                <span className="inline-flex items-center text-blue-400 font-medium font-sm group-hover:text-blue-300">
                                    Configurar perfil de Comprador <ArrowRight className="ml-2 h-4 w-4" />
                                </span>
                            </div>
                        </motion.div>
                    </Link>

                    {/* Seller Option */}
                    <Link href="/register?intent=seller">
                        <motion.div
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="h-full group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 transition-all hover:border-primary/50 hover:bg-white/10"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                            <div className="relative z-10 flex flex-col items-center text-center h-full">
                                <div className="h-16 w-16 mb-6 rounded-2xl bg-primary/20 text-primary flex items-center justify-center">
                                    <Sparkles className="h-8 w-8" />
                                </div>
                                <h3 className="text-2xl font-semibold mb-3">Quero Vender Prompts</h3>
                                <p className="text-slate-400 mb-8 flex-grow">
                                    Monetize seu conhecimento. Crie packs de prompts e venda para um mercado global de criadores.
                                </p>
                                <span className="inline-flex items-center text-primary font-medium font-sm group-hover:text-primary/80">
                                    Configurar perfil de Vendedor <ArrowRight className="ml-2 h-4 w-4" />
                                </span>
                            </div>
                        </motion.div>
                    </Link>
                </div>
            </div>
        </div>
    )
}
