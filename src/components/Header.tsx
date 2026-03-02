"use client";

import { CATEGORIES } from "@/data/mockData";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

interface HeaderProps {
    selectedCategory: string;
    onSelectCategory: (category: string) => void;
}

export function Header({ selectedCategory, onSelectCategory }: HeaderProps) {
    return (
        <header className="sticky top-0 z-50 w-full bg-black/80 backdrop-blur-md border-b border-white/10 pt-safe-top">
            <div className="px-4 py-4 flex flex-col gap-3">
                <h1 className="text-xl font-bold tracking-tight text-white">
                    One Stop International Cafe
                </h1>

                <div className="flex overflow-x-auto gap-2 pb-2 scrollbar-hide snap-x">
                    {CATEGORIES.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => onSelectCategory(cat)}
                            className={cn(
                                "px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300 snap-start",
                                selectedCategory === cat
                                    ? "bg-white text-black shadow-lg scale-105"
                                    : "bg-white/10 text-white/80 hover:bg-white/20"
                            )}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>
        </header>
    );
}
