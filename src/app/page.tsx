"use client";

import { useState } from "react";
import { Header } from "@/components/Header";
import { DishItem } from "@/components/DishItem";
import { DishModal } from "@/components/DishModal";
import { CATEGORIES, type Dish } from "@/data/mockData";
import { useMenuData } from "@/hooks/useMenuData";

export default function Home() {
  const { dishes } = useMenuData();
  const [selectedCategory, setSelectedCategory] = useState(CATEGORIES[0]);
  const [selectedDish, setSelectedDish] = useState<Dish | null>(null);

  const filteredDishes =
    selectedCategory === "All"
      ? dishes
      : dishes.filter((d) => d.category === selectedCategory);

  return (
    <div className="flex flex-col h-full w-full max-w-md mx-auto relative bg-black overflow-hidden">
      <Header
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />

      <main className="flex-1 overflow-y-auto scrollbar-hide snap-y snap-mandatory scroll-smooth relative">
        {/* Top/Bottom padding ensures first/last items can hit the center snap point */}
        <div className="h-[20vh]" />

        <ul className="flex flex-col w-full pb-[30vh]">
          {filteredDishes.map((dish) => (
            <DishItem
              key={`${selectedCategory}-${dish.id}`}
              dish={dish}
              onClick={setSelectedDish}
            />
          ))}
        </ul>
      </main>

      <DishModal
        dish={selectedDish}
        isOpen={!!selectedDish}
        onClose={() => setSelectedDish(null)}
      />
    </div>
  );
}
