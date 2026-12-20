'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { submitSellerProfile } from './actions'
import { Loader2, TrendingUp, Presentation, ArrowRight, Sparkles } from 'lucide-react'

export default function SellerOnboarding() {
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setIsLoading(true)
        setError(null)

        try {
            const formData = new FormData(e.currentTarget)
            const result = await submitSellerProfile(formData)

            if (result?.error) {
                setError(result.error)
            }
        } catch (err: any) {
            setError(err.message || 'Ocorreu um erro no cadastro.')
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="flex min-h-screen items-center justify-center bg-background px-4 py-12">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-2xl rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-sm"
            >
                <div className="mb-10 text-center">
                    <div className="inline-flex items-center justify-center h-12 w-12 rounded-xl bg-primary/20 text-primary mb-4">
                        <Sparkles className="h-6 w-6" />
                    </div>
                    <h1 className="text-3xl font-bold text-white mb-2">Perfil de Criador</h1>
                    <p className="text-slate-400">Configure sua marca e comece a rentabilizar seus prompts premium.</p>
                </div>

                {error && (
                    <div className="mb-6 rounded-lg bg-red-500/10 border border-red-500/20 p-4 text-sm text-red-400">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label htmlFor="fullName" className="text-sm font-medium text-slate-300">Nome Completo</label>
                            <input
                                id="fullName"
                                name="fullName"
                                type="text"
                                required
                                className="w-full rounded-xl border border-white/10 bg-zinc-900/50 px-4 py-3 text-sm text-white focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                                placeholder="Seu nome real"
                            />
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="brandName" className="text-sm font-medium text-slate-300">Nome da Marca / Estúdio (Público)</label>
                            <input
                                id="brandName"
                                name="brandName"
                                type="text"
                                required
                                className="w-full rounded-xl border border-white/10 bg-zinc-900/50 px-4 py-3 text-sm text-white focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                                placeholder="Ex: FlowPrompt Studio"
                            />
                        </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label htmlFor="niche" className="text-sm font-medium text-slate-300">Nicho Principal</label>
                            <input
                                id="niche"
                                name="niche"
                                type="text"
                                required
                                className="w-full rounded-xl border border-white/10 bg-zinc-900/50 px-4 py-3 text-sm text-white focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                                placeholder="Ex: Programação, Copywriting"
                            />
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="experience" className="text-sm font-medium text-slate-300">Experiência com IA (anos)</label>
                            <input
                                id="experience"
                                name="experience"
                                type="number"
                                min="0" max="10"
                                required
                                className="w-full rounded-xl border border-white/10 bg-zinc-900/50 px-4 py-3 text-sm text-white focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                                placeholder="0"
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label htmlFor="portfolio" className="text-sm font-medium text-slate-300">Link de Portfólio / Redes (Opcional)</label>
                        <input
                            id="portfolio"
                            name="portfolio"
                            type="url"
                            className="w-full rounded-xl border border-white/10 bg-zinc-900/50 px-4 py-3 text-sm text-white focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                            placeholder="https://..."
                        />
                    </div>

                    <div className="space-y-2">
                        <label htmlFor="description" className="text-sm font-medium text-slate-300">Descrição Profissional (Bio)</label>
                        <textarea
                            id="description"
                            name="description"
                            rows={3}
                            required
                            className="w-full resize-none rounded-xl border border-white/10 bg-zinc-900/50 px-4 py-3 text-sm text-white focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                            placeholder="Fale um pouco sobre você e o tipo de prompts que você cria..."
                        />
                    </div>

                    <div className="flex items-start mb-6">
                        <div className="flex h-5 items-center">
                            <input
                                id="terms"
                                name="terms"
                                type="checkbox"
                                required
                                className="h-4 w-4 rounded border-gray-300 bg-zinc-900 text-primary focus:ring-primary"
                            />
                        </div>
                        <div className="ml-3 text-sm">
                            <label htmlFor="terms" className="font-medium text-slate-300">
                                Aceitar os Termos de Criadores
                            </label>
                            <p className="text-slate-500">Eu concordo com as taxas da plataforma e diretrizes de qualidade.</p>
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full flex items-center justify-center rounded-xl bg-gradient-to-r from-primary to-accent px-6 py-4 text-sm font-medium text-white transition-all hover:shadow-[0_0_20px_rgba(236,72,153,0.4)] focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background disabled:opacity-50"
                    >
                        {isLoading ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : null}
                        Criar Conta de Vendedor <ArrowRight className="ml-2 h-4 w-4" />
                    </button>
                </form>
            </motion.div>
        </div>
    )
}
