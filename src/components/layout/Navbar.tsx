"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { Sparkles } from "lucide-react";

export function Navbar() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header
            className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled
                ? "bg-background/80 backdrop-blur-md border-b border-white/10 py-3"
                : "bg-transparent py-5"
                }`}
        >
            <div className="container mx-auto px-4 flex items-center justify-between">
                <Link href="/" className="flex items-center space-x-2">
                    <Sparkles className="h-6 w-6 text-primary animate-pulse" />
                    <span className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
                        ThePacks
                    </span>
                </Link>

                <nav className="hidden md:flex items-center space-x-8">
                    <Link href="/login?intent=buyer" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">
                        Marketplace
                    </Link>
                    <Link href="/login?intent=seller" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">
                        Sell Prompts
                    </Link>
                </nav>

                <div className="flex items-center space-x-4">
                    <Link href="/login" className="hidden sm:flex">
                        <Button variant="ghost" size="sm">
                            Log in
                        </Button>
                    </Link>
                    <Link href="/choose-role">
                        <Button variant="glowing" size="sm">
                            Get Started
                        </Button>
                    </Link>
                </div>
            </div>
        </header>
    );
}
