'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { submitBuyerProfile } from './actions'
import { Loader2, Briefcase, Target, ArrowRight } from 'lucide-react'

export default function BuyerOnboarding() {
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setIsLoading(true)
        setError(null)

        try {
            const formData = new FormData(e.currentTarget)
            const result = await submitBuyerProfile(formData)

            if (result?.error) {
                setError(result.error)
            }
            // If successful, it will redirect via server action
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
                    <h1 className="text-3xl font-bold text-white mb-2">Completar Perfil de Comprador</h1>
                    <p className="text-slate-400">Conte-nos mais sobre você para recomendarmos os melhores Prompts.</p>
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
                                className="w-full rounded-xl border border-white/10 bg-zinc-900/50 px-4 py-3 text-sm text-white focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                                placeholder="Seu nome"
                            />
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="area" className="text-sm font-medium text-slate-300">Área Profissional</label>
                            <div className="relative">
                                <Briefcase className="absolute left-3 top-3.5 h-4 w-4 text-slate-500" />
                                <select
                                    id="area"
                                    name="area"
                                    required
                                    className="w-full appearance-none rounded-xl border border-white/10 bg-zinc-900/50 pl-10 pr-4 py-3 text-sm text-white focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                                >
                                    <option value="" disabled selected>Selecione sua área</option>
                                    <option value="Marketing">Marketing / Publicidade</option>
                                    <option value="Development">TI / Desenvolvimento</option>
                                    <option value="Design">Design / Criatividade</option>
                                    <option value="Business">Gestão / Empreendedorismo</option>
                                    <option value="Education">Educação / Pesquisa</option>
                                    <option value="Other">Outro</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label htmlFor="objective" className="text-sm font-medium text-slate-300">Objetivo principal com a Inteligência Artificial</label>
                        <div className="relative">
                            <Target className="absolute left-3 top-3.5 h-4 w-4 text-slate-500" />
                            <textarea
                                id="objective"
                                name="objective"
                                rows={3}
                                required
                                className="w-full resize-none rounded-xl border border-white/10 bg-zinc-900/50 pl-10 pr-4 py-3 text-sm text-white focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                                placeholder="Ex: Automatizar a criação de conteúdo para minhas redes sociais..."
                            />
                        </div>
                    </div>

                    <div className="flex items-start mb-6">
                        <div className="flex h-5 items-center">
                            <input
                                id="terms"
                                name="terms"
                                type="checkbox"
                                required
                                className="h-4 w-4 rounded border-gray-300 bg-zinc-900 text-blue-600 focus:ring-blue-500"
                            />
                        </div>
                        <div className="ml-3 text-sm">
                            <label htmlFor="terms" className="font-medium text-slate-300">
                                Aceitar os Termos e Condições
                            </label>
                            <p className="text-slate-500">Você concorda com as políticas da ThePacks para compradores.</p>
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full flex items-center justify-center rounded-xl bg-blue-600 px-6 py-4 text-sm font-medium text-white transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-background disabled:opacity-50"
                    >
                        {isLoading ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : null}
                        Concluir Cadastro <ArrowRight className="ml-2 h-4 w-4" />
                    </button>
                </form>
            </motion.div>
        </div>
    )
}
