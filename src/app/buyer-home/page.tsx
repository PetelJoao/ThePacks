import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { LogOut, PackageSearch, PenTool, Sparkles, TrendingUp, Search } from 'lucide-react'

export default async function BuyerDashboard() {
    const supabase = await createClient()

    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
        redirect('/login')
    }

    // Fetch buyer data
    const { data: profile } = await supabase
        .from('profiles')
        .select('*, buyer_profiles(*)')
        .eq('id', user.id)
        .single()

    if (!profile || profile.role !== 'buyer') {
        redirect('/onboarding')
    }

    const buyerData = profile.buyer_profiles?.[0] || {}

    return (
        <div className="min-h-screen bg-background text-white">
            {/* Minimal Dashboard Header */}
            <header className="border-b border-white/10 bg-background/50 backdrop-blur-md sticky top-0 z-50">
                <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                    <Link href="/" className="flex items-center space-x-2">
                        <Sparkles className="h-5 w-5 text-blue-500 animate-pulse" />
                        <span className="font-bold tracking-tight">ThePacks</span>
                    </Link>
                    <nav className="hidden md:flex items-center space-x-6 text-sm">
                        <Link href="/marketplace" className="text-slate-300 hover:text-white transition-colors">Marketplace</Link>
                        <Link href="#" className="text-slate-300 hover:text-white transition-colors">Minhas Compras</Link>
                    </nav>
                    <div className="flex items-center space-x-4">
                        <div className="h-8 w-8 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold text-sm">
                            {profile.full_name?.charAt(0).toUpperCase() || 'U'}
                        </div>
                        <form action="/auth/signout" method="post">
                            <button type="submit" className="text-slate-400 hover:text-white hidden sm:flex">
                                <LogOut className="h-4 w-4" />
                            </button>
                        </form>
                    </div>
                </div>
            </header>

            <main className="container mx-auto px-4 py-12">
                {/* Greeting */}
                <div className="mb-12">
                    <h1 className="text-3xl md:text-5xl font-bold mb-4">
                        Bem-vindo de volta, <span className="text-blue-400">{profile.full_name?.split(' ')[0] || 'Explorador'}</span>
                    </h1>
                    <p className="text-xl text-slate-400">
                        Sua área principal para descobrir e gerenciar pacotes para <span className="text-white">{buyerData.professional_area || 'projetos criativos'}</span>.
                    </p>
                </div>

                {/* Quick Stats Grid */}
                <div className="grid md:grid-cols-3 gap-6 mb-16">
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-slate-400 font-medium">Prompts Comprados</h3>
                            <PackageSearch className="h-5 w-5 text-slate-500" />
                        </div>
                        <p className="text-3xl font-bold">0</p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-slate-400 font-medium">Área de Interesse</h3>
                            <PenTool className="h-5 w-5 text-slate-500" />
                        </div>
                        <p className="text-xl font-bold truncate">{buyerData.professional_area || 'Geral'}</p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-slate-400 font-medium">Última Compra</h3>
                            <TrendingUp className="h-5 w-5 text-slate-500" />
                        </div>
                        <p className="text-lg font-medium text-slate-500">Nenhuma compra ainda</p>
                    </div>
                </div>

                {/* Call to Actions */}
                <div className="flex flex-col sm:flex-row gap-4 mb-16">
                    <Link href="/marketplace" className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-6 py-4 text-sm font-medium text-white transition-colors hover:bg-blue-700">
                        <Search className="mr-2 h-4 w-4" /> Explorar Marketplace
                    </Link>
                </div>

                {/* Recommendations (Placeholder) */}
                <div>
                    <h2 className="text-2xl font-bold mb-6">Recomendados para Você</h2>
                    <div className="rounded-2xl border border-white/10 border-dashed bg-white/5 p-12 text-center text-slate-500">
                        <Sparkles className="h-8 w-8 mx-auto mb-4 opacity-50" />
                        <p>Nenhuma recomendação baseada no seu perfil ainda. Explore a loja para moldarmos seu gosto!</p>
                    </div>
                </div>
            </main>
        </div>
    )
}
