import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { Sparkles } from 'lucide-react'
import { submitPrompt } from './actions'

export default async function SellPromptPage() {
    const supabase = await createClient()

    // Check if user is logged in
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
        redirect('/login')
    }

    // Check if user profile exists, if not, they might need to complete setup, 
    // but we can trust the insert RLS to fail if they don't meet conditions.
    // For simplicity, we just allow the form if they are logged in.

    return (
        <main className="min-h-screen pt-24 pb-16">
            <div className="container mx-auto px-4 max-w-3xl">
                <div className="mb-10 text-center">
                    <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400 mb-4">
                        Sell Your Prompt
                    </h1>
                    <p className="text-lg text-slate-400">
                        Share your expertise and monetize your best AI prompts.
                    </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-6 md:p-8">
                    <form action={submitPrompt} className="space-y-6">

                        <div className="space-y-2">
                            <label htmlFor="title" className="text-sm font-medium text-slate-200">Prompt Title</label>
                            <input
                                id="title"
                                name="title"
                                type="text"
                                required
                                placeholder="e.g., Ultimate SEO Blog Post Generator"
                                className="w-full rounded-xl border border-white/10 bg-zinc-900/50 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                            />
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="description" className="text-sm font-medium text-slate-200">Description</label>
                            <textarea
                                id="description"
                                name="description"
                                required
                                rows={3}
                                placeholder="Briefly describe what this prompt does and who it is for..."
                                className="w-full rounded-xl border border-white/10 bg-zinc-900/50 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary resize-none"
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label htmlFor="price" className="text-sm font-medium text-slate-200">Price ($)</label>
                                <input
                                    id="price"
                                    name="price"
                                    type="number"
                                    min="0"
                                    step="0.01"
                                    required
                                    placeholder="2.99"
                                    className="w-full rounded-xl border border-white/10 bg-zinc-900/50 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                                />
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="ai_model" className="text-sm font-medium text-slate-200">AI Model</label>
                                <select
                                    id="ai_model"
                                    name="ai_model"
                                    required
                                    className="w-full rounded-xl border border-white/10 bg-zinc-900/50 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary appearance-none"
                                >
                                    <option value="ChatGPT">ChatGPT (GPT-4/3.5)</option>
                                    <option value="Midjourney">Midjourney</option>
                                    <option value="Claude">Claude</option>
                                    <option value="Stable Diffusion">Stable Diffusion</option>
                                    <option value="DALL-E">DALL-E 3</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="content" className="text-sm font-medium text-slate-200">The Actual Prompt Content (Hidden until purchase)</label>
                            <textarea
                                id="content"
                                name="content"
                                required
                                rows={6}
                                placeholder="Act as a professional SEO copywriter. Write a 1500 word blog post about..."
                                className="w-full rounded-xl border border-white/10 bg-zinc-900/50 px-4 py-3 text-sm text-primary placeholder-slate-600 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary font-mono resize-y"
                            />
                            <p className="text-xs text-slate-500">This content is kept secure and only revealed to buyers.</p>
                        </div>

                        <div className="pt-4 border-t border-white/10">
                            <button
                                type="submit"
                                className="w-full inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-primary to-accent px-6 py-4 text-sm font-semibold text-white transition-all hover:shadow-[0_0_20px_rgba(236,72,153,0.4)] focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-zinc-950"
                            >
                                <Sparkles className="mr-2 h-5 w-5" />
                                Publish Prompt to Marketplace
                            </button>
                        </div>

                    </form>
                </div>
            </div>
        </main>
    )
}
