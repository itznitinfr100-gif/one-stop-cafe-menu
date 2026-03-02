"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Menu3D } from "./Menu3D";
import type { Dish } from "@/data/mockData";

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
            {/* 3D Model Placeholder */}
            <div className="w-40 h-40 mb-12">
                <Menu3D color={dish.imageColor} isFocused={isInView} />
            </div>

            {/* Text Info */}
            <div className="text-center absolute bottom-[10%] w-full pointer-events-none">
                <h2 className="text-xl font-bold text-white tracking-tight">{dish.name}</h2>
                <p className="text-lg font-medium text-white/70">${dish.price.toFixed(2)}</p>
            </div>
        </motion.li>
    );
}
