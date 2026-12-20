import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import { Sparkles, Tag, ArrowRight } from 'lucide-react'

export default async function MarketplacePage() {
    const supabase = await createClient()

    // Fetch all prompts from our newly created database table
    const { data: prompts, error } = await supabase
        .from('prompts')
        .select(`
      id,
      title,
      description,
      price,
      ai_model,
      created_at,
      profiles (
        username,
        avatar_url
      )
    `)
        .order('created_at', { ascending: false })

    return (
        <main className="min-h-screen pt-24 pb-16">
            <div className="container mx-auto px-4">

                {/* Marketplace Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
                    <div className="max-w-2xl">
                        <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400 mb-4">
                            Prompt Marketplace
                        </h1>
                        <p className="text-lg text-slate-400">
                            Discover, buy, and sell premium AI prompts crafted by experts. Enhance your workflows with just a few clicks.
                        </p>
                    </div>
                    <Link href="/sell" className="shrink-0 inline-flex items-center justify-center rounded-lg font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary/50 bg-gradient-to-r from-primary to-accent text-white shadow-[0_0_20px_rgba(139,92,246,0.5)] hover:shadow-[0_0_30px_rgba(236,72,153,0.6)] px-6 py-3 text-base">
                        <Sparkles className="mr-2 h-5 w-5" />
                        Sell a Prompt
                    </Link>
                </div>

                {/* Filters/Categories simple UI */}
                <div className="flex flex-wrap gap-3 border-b border-white/10 pb-6 mb-8">
                    <button className="px-4 py-2 rounded-full border border-white/20 bg-white/10 text-white text-sm font-medium hover:bg-white/20 transition-colors">
                        All Models
                    </button>
                    <button className="px-4 py-2 rounded-full border border-white/10 text-slate-400 text-sm font-medium hover:bg-white/5 hover:text-white transition-colors">
                        Midjourney
                    </button>
                    <button className="px-4 py-2 rounded-full border border-white/10 text-slate-400 text-sm font-medium hover:bg-white/5 hover:text-white transition-colors">
                        ChatGPT
                    </button>
                    <button className="px-4 py-2 rounded-full border border-white/10 text-slate-400 text-sm font-medium hover:bg-white/5 hover:text-white transition-colors">
                        Stable Diffusion
                    </button>
                </div>

                {/* Grid of Prompts */}
                {error ? (
                    <div className="p-8 text-center rounded-2xl border border-red-500/20 bg-red-500/10 text-red-400">
                        <p>Error loading prompts. Please make sure the database is correctly set up.</p>
                    </div>
                ) : !prompts || prompts.length === 0 ? (
                    <div className="p-16 text-center rounded-2xl border border-white/10 bg-white/5">
                        <Sparkles className="h-12 w-12 text-slate-500 mx-auto mb-4" />
                        <h3 className="text-xl font-medium text-white mb-2">No prompts found</h3>
                        <p className="text-slate-400 mb-6">Be the first to list a premium prompt on our marketplace.</p>
                        <Link href="/sell" className="text-primary hover:text-primary/80 font-medium inline-flex items-center">
                            Start Selling <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {prompts.map((prompt) => (
                            <Link href={`/marketplace/${prompt.id}`} key={prompt.id} className="group block">
                                <div className="flex flex-col h-full rounded-2xl border border-white/10 bg-white/5 p-5 transition-all duration-300 hover:border-primary/50 hover:bg-white/10 hover:-translate-y-1 hover:shadow-[0_10px_30px_-10px_rgba(139,92,246,0.2)]">

                                    <div className="flex justify-between items-start mb-4">
                                        <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-primary/20 text-primary-foreground border border-primary/30">
                                            {prompt.ai_model}
                                        </span>
                                        <span className="text-lg font-bold text-white">${prompt.price}</span>
                                    </div>

                                    <h3 className="text-xl font-semibold text-white mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                                        {prompt.title}
                                    </h3>

                                    <p className="text-slate-400 text-sm mb-6 flex-grow line-clamp-3">
                                        {prompt.description}
                                    </p>

                                    <div className="flex items-center pt-4 border-t border-white/10">
                                        <div className="h-8 w-8 rounded-full bg-gradient-to-br from-primary to-accent overflow-hidden mr-3 flex-shrink-0">
                                            {(() => {
                                                const profile = Array.isArray(prompt.profiles) ? prompt.profiles[0] : prompt.profiles;
                                                return profile?.avatar_url ? (
                                                    <img
                                                        src={profile.avatar_url}
                                                        alt={profile.username || 'Creator'}
                                                        className="h-full w-full object-cover"
                                                    />
                                                ) : (
                                                    <div className="h-full w-full flex items-center justify-center text-xs font-bold text-white uppercase">
                                                        {profile?.username?.[0] || 'U'}
                                                    </div>
                                                );
                                            })()}
                                        </div>
                                        <div className="flex flex-col overflow-hidden">
                                            <span className="text-sm font-medium text-white truncate">
                                                {(() => {
                                                    const profile = Array.isArray(prompt.profiles) ? prompt.profiles[0] : prompt.profiles;
                                                    return profile?.username || 'Unknown Creator';
                                                })()}
                                            </span>
                                            <span className="text-xs text-slate-500">
                                                Top Seller
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </main>
    )
}
