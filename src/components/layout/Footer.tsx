import { Sparkles, Twitter, Github, Linkedin, Instagram } from "lucide-react";
import Link from "next/link";

export function Footer() {
    return (
        <footer className="border-t border-white/10 bg-background pt-16 pb-8">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
                    <div className="md:col-span-1">
                        <Link href="/" className="flex items-center space-x-2 mb-4">
                            <Sparkles className="h-5 w-5 text-primary" />
                            <span className="text-lg font-bold text-white">ThePacks</span>
                        </Link>
                        <p className="text-slate-400 text-sm leading-relaxed">
                            The premier marketplace for high-quality AI prompts. Elevate your efficiency and unlock new possibilities.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-semibold text-white mb-4">Platform</h4>
                        <ul className="space-y-2 text-sm text-slate-400">
                            <li><Link href="#" className="hover:text-primary transition-colors">Browse Packs</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">Sell Prompts</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">Categories</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">Pricing</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold text-white mb-4">Resources</h4>
                        <ul className="space-y-2 text-sm text-slate-400">
                            <li><Link href="#" className="hover:text-primary transition-colors">Prompt Guide</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">Blog</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">Community</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">Help Center</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold text-white mb-4">Legal</h4>
                        <ul className="space-y-2 text-sm text-slate-400">
                            <li><Link href="#" className="hover:text-primary transition-colors">Terms of Service</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">Cookie Policy</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center">
                    <p className="text-slate-500 text-xs text-center md:text-left mb-4 md:mb-0">
                        © {new Date().getFullYear()} ThePacks. All rights reserved.
                    </p>
                    <div className="flex space-x-6">
                        <Link href="#" className="text-slate-400 hover:text-white transition-colors"><Twitter className="h-4 w-4" /></Link>
                        <Link href="#" className="text-slate-400 hover:text-white transition-colors"><Github className="h-4 w-4" /></Link>
                        <Link href="#" className="text-slate-400 hover:text-white transition-colors"><Linkedin className="h-4 w-4" /></Link>
                        <Link href="#" className="text-slate-400 hover:text-white transition-colors"><Instagram className="h-4 w-4" /></Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
