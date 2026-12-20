'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { CheckCircle2, ArrowRight } from 'lucide-react'
import { Suspense } from 'react'

function SuccessContent() {
    const searchParams = useSearchParams()
    const type = searchParams.get('type')

    const isBuyer = type === 'buyer'

    const title = isBuyer ? "Tudo Pronto!" : "Conta Criada com Sucesso!"
    const message = isBuyer
        ? "Você agora está pronto para multiplicar sua produtividade com IA."
        : "Seu conhecimento agora pode gerar renda. Vamos construir seu império de prompts."
    const buttonText = "Ir para meu Dashboard"
    const redirectUrl = isBuyer ? '/buyer-home' : '/seller-home'

    return (
        <div className="flex min-h-screen items-center justify-center bg-background px-4">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="w-full max-w-md text-center p-8 rounded-3xl border border-white/10 bg-white/5 shadow-2xl backdrop-blur-sm"
            >
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                    className="mx-auto w-24 h-24 bg-green-500/20 rounded-full flex items-center justify-center mb-6"
                >
                    <CheckCircle2 className="h-12 w-12 text-green-400" />
                </motion.div>

                <h1 className="text-3xl font-bold text-white mb-4">{title}</h1>
                <p className="text-lg text-slate-400 mb-8">{message}</p>

                <Link
                    href={redirectUrl}
                    className={`w-full inline-flex items-center justify-center rounded-xl px-6 py-4 text-sm font-medium text-white transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-background ${isBuyer
                            ? "bg-blue-600 hover:bg-blue-700 focus:ring-blue-500"
                            : "bg-gradient-to-r from-primary to-accent hover:opacity-90 focus:ring-primary shadow-[0_0_20px_rgba(236,72,153,0.4)]"
                        }`}
                >
                    {buttonText} <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
            </motion.div>
        </div>
    )
}

export default function OnboardingSuccessPage() {
    return (
        <Suspense fallback={<div className="min-h-screen bg-background" />}>
            <SuccessContent />
        </Suspense>
    )
}
