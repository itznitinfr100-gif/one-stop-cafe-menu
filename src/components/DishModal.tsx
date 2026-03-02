"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import type { Dish } from "@/data/mockData";

interface DishModalProps {
    dish: Dish | null;
    isOpen: boolean;
    onClose: () => void;
}

export function DishModal({ dish, isOpen, onClose }: DishModalProps) {
    return (
        <AnimatePresence>
            {isOpen && dish && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm"
                    />

                    {/* Bottom Sheet */}
                    <motion.div
                        initial={{ y: "100%" }}
                        animate={{ y: 0 }}
                        exit={{ y: "100%" }}
                        transition={{ type: "spring", damping: 25, stiffness: 200 }}
                        className="fixed bottom-0 left-0 right-0 z-[70] bg-zinc-900 border-t border-white/10 rounded-t-3xl p-6 pb-safe flex flex-col gap-4 max-h-[85vh] mx-auto max-w-md"
                    >
                        <button
                            onClick={onClose}
                            className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors"
                        >
                            <X className="w-5 h-5 text-white" />
                        </button>

                        <div className="mt-4">
                            <h2 className="text-2xl font-bold text-white mb-2">{dish.name}</h2>
                            <div className="flex flex-wrap gap-2 mb-4">
                                {dish.dietaryTags.map((tag) => (
                                    <span
                                        key={tag}
                                        className="px-2.5 py-1 rounded-md text-xs font-semibold bg-white/10 text-white/80"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                            <p className="text-white/70 leading-relaxed mb-6">
                                {dish.description}
                            </p>

                            <div className="flex items-center justify-between mt-auto">
                                <span className="text-2xl font-bold text-white">
                                    ${dish.price.toFixed(2)}
                                </span>
                                <button
                                    onClick={() => {
                                        alert(`Added ${dish.name} to order!`);
                                        onClose();
                                    }}
                                    className="bg-white text-black font-bold py-3 px-8 rounded-full hover:scale-105 transition-transform active:scale-95"
                                >
                                    Add to Order
                                </button>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
