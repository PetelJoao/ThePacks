import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { LogOut, DollarSign, PackageSearch, TrendingUp, Sparkles, PlusCircle, Star } from 'lucide-react'

export default async function SellerDashboard() {
    const supabase = await createClient()

    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
        redirect('/login')
    }

    // Fetch seller data
    const { data: profile } = await supabase
        .from('profiles')
        .select('*, seller_profiles(*)')
        .eq('id', user.id)
        .single()

    if (!profile || profile.role !== 'seller') {
        // Redireciona buyers ou novatos
        if (profile?.role === 'buyer') redirect('/buyer-home')
        redirect('/onboarding')
    }

    const sellerData = profile.seller_profiles?.[0] || {}

    return (
        <div className="min-h-screen bg-background text-white">
            {/* Minimal Dashboard Header */}
            <header className="border-b border-white/10 bg-background/50 backdrop-blur-md sticky top-0 z-50">
                <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                    <Link href="/" className="flex items-center space-x-2">
                        <Sparkles className="h-5 w-5 text-primary animate-pulse" />
                        <span className="font-bold tracking-tight truncate max-w-[150px] sm:max-w-none">
                            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">ThePacks</span> Studio
                        </span>
                    </Link>
                    <nav className="hidden md:flex items-center space-x-6 text-sm">
                        <Link href="/seller-home" className="text-white border-b-2 border-primary py-5">Overview</Link>
                        <Link href="/sell" className="text-slate-300 hover:text-white transition-colors">Criar Novo</Link>
                        <Link href="/marketplace" className="text-slate-300 hover:text-white transition-colors">Dashboard Cliente</Link>
                    </nav>
                    <div className="flex items-center space-x-4">
                        <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary/30 to-accent/30 text-primary flex items-center justify-center font-bold text-sm">
                            {sellerData.brand_name?.charAt(0).toUpperCase() || profile.full_name?.charAt(0).toUpperCase() || 'S'}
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
                    <p className="text-primary font-medium tracking-wide uppercase text-sm mb-2">Central de Performance</p>
                    <h1 className="text-3xl md:text-5xl font-bold mb-4">
                        Olá, <span className="text-white">{sellerData.brand_name || profile.full_name}</span> 👋
                    </h1>
                </div>

                {/* Quick Stats Grid */}
                <div className="grid md:grid-cols-4 gap-4 mb-12">
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 relative overflow-hidden group hover:border-white/20 transition-colors">
                        <div className="absolute -right-4 -top-4 opacity-5 group-hover:opacity-10 transition-opacity">
                            <DollarSign className="w-32 h-32" />
                        </div>
                        <div className="flex items-center justify-between mb-4 relative z-10">
                            <h3 className="text-slate-400 flex items-center gap-2"><DollarSign className="h-4 w-4" /> Receita</h3>
                        </div>
                        <p className="text-3xl font-bold relative z-10">$0.00</p>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 relative overflow-hidden group hover:border-white/20 transition-colors">
                        <div className="absolute -right-4 -top-4 opacity-5 group-hover:opacity-10 transition-opacity">
                            <TrendingUp className="w-32 h-32" />
                        </div>
                        <div className="flex items-center justify-between mb-4 relative z-10">
                            <h3 className="text-slate-400 flex items-center gap-2"><TrendingUp className="h-4 w-4" /> Total Vendas</h3>
                        </div>
                        <p className="text-3xl font-bold relative z-10">0</p>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 relative overflow-hidden group hover:border-white/20 transition-colors">
                        <div className="absolute -right-4 -top-4 opacity-5 group-hover:opacity-10 transition-opacity">
                            <PackageSearch className="w-32 h-32" />
                        </div>
                        <div className="flex items-center justify-between mb-4 relative z-10">
                            <h3 className="text-slate-400 flex items-center gap-2"><PackageSearch className="h-4 w-4" /> Ativos</h3>
                        </div>
                        <p className="text-3xl font-bold relative z-10">0</p>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 relative overflow-hidden group hover:border-white/20 transition-colors">
                        <div className="absolute -right-4 -top-4 opacity-5 group-hover:opacity-10 transition-opacity">
                            <Star className="w-32 h-32" />
                        </div>
                        <div className="flex items-center justify-between mb-4 relative z-10">
                            <h3 className="text-slate-400 flex items-center gap-2"><Star className="h-4 w-4 text-yellow-500" /> Avaliação</h3>
                        </div>
                        <p className="text-3xl font-bold relative z-10">N/A</p>
                    </div>
                </div>

                {/* Call to Actions & Chart Space */}
                <div className="grid lg:grid-cols-3 gap-8 mb-16">
                    <div className="lg:col-span-2 rounded-2xl border border-white/10 border-dashed bg-white/5 p-12 text-center text-slate-500 flex flex-col items-center justify-center min-h-[300px]">
                        <TrendingUp className="h-8 w-8 mx-auto mb-4 opacity-50" />
                        <p>O gráfico de performance aparecerá aqui quando você ativar suas primeiras vendas.</p>
                    </div>

                    <div className="space-y-4">
                        <Link href="/sell" className="w-full flex items-center justify-center rounded-xl bg-gradient-to-r from-primary to-accent px-6 py-4 text-sm font-medium text-white transition-all hover:shadow-[0_0_20px_rgba(236,72,153,0.3)]">
                            <PlusCircle className="mr-2 h-5 w-5" /> Criar Novo Pack
                        </Link>
                        <button className="w-full flex items-center justify-center rounded-xl border border-white/10 bg-white/5 px-6 py-4 text-sm font-medium text-white transition-all hover:bg-white/10">
                            Ver Vendas Detalhadas
                        </button>
                        <button className="w-full flex items-center justify-center rounded-xl border border-white/10 bg-white/5 px-6 py-4 text-sm font-medium text-white transition-all hover:bg-white/10">
                            Editar Perfil da Loja
                        </button>
                    </div>
                </div>
            </main>
        </div>
    )
}
