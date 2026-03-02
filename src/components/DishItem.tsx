"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Menu3D } from "./Menu3D";
import type { Dish } from "@/data/mockData";
import Image from "next/image";

interface DishItemProps {
    dish: Dish;
    onClick: (dish: Dish) => void;
}

export function DishItem({ dish, onClick }: DishItemProps) {
    const ref = useRef<HTMLLIElement>(null);

    // Detect if the element is near the center of the viewport
    // We use a margin to effectively test only the middle vertical 30% of the screen
    const isInView = useInView(ref, {
        margin: "-35% 0px -35% 0px",
    });

    return (
        <motion.li
            ref={ref}
            onClick={() => onClick(dish)}
            className="flex flex-col items-center justify-center w-full min-h-[70vh] cursor-pointer snap-center relative"
            animate={{
                scale: isInView ? 1.5 : 0.8,
                opacity: isInView ? 1 : 0.4,
            }}
            transition={{
                type: "spring",
                stiffness: 150,
                damping: 20
            }}
        >
            {/* Display Image if it exists, otherwise Fallback to 3D Model Placeholder */}
            {dish.imageUrl ? (
                <div className="w-64 h-64 mb-12 relative rounded-full overflow-hidden border-4 border-white/10 shadow-2xl">
                    <Image
                        src={dish.imageUrl}
                        alt={dish.name}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                </div>
            ) : (
                <div className="w-40 h-40 mb-12">
                    <Menu3D color={dish.imageColor} isFocused={isInView} />
                </div>
            )}

            {/* Text Info */}
            <div className="text-center absolute bottom-[10%] w-full pointer-events-none">
                <h2 className="text-xl font-bold text-white tracking-tight">{dish.name}</h2>
                <p className="text-lg font-medium text-white/70">${dish.price.toFixed(2)}</p>
            </div>
        </motion.li>
    );
}
