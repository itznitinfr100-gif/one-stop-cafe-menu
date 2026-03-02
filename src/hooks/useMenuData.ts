"use client";

import { useState, useEffect } from "react";
import { Dish } from "@/data/mockData";
import { supabase } from "@/lib/supabase";

export function useMenuData() {
    const [dishes, setDishes] = useState<Dish[]>([]);
    const [loading, setLoading] = useState(true);

    // Load from Supabase
    useEffect(() => {
        fetchDishes();

        // Subscribe to real-time changes
        const channel = supabase
            .channel('schema-db-changes')
            .on(
                'postgres_changes',
                {
                    event: '*',
                    schema: 'public',
                    table: 'dishes',
                },
                (payload) => {
                    console.log('Real-time update:', payload);
                    fetchDishes(); // Re-fetch on any change to keep it simple and synced
                }
            )
            .subscribe();

        return () => {
            supabase.removeChannel(channel);
        };
    }, []);

    const fetchDishes = async () => {
        try {
            setLoading(true);
            const { data, error } = await supabase
                .from('dishes')
                .select('*')
                .order('name');

            if (error) throw error;
            if (data) setDishes(data as Dish[]);
        } catch (error) {
            console.error('Error fetching dishes:', error);
        } finally {
            setLoading(false);
        }
    };

    return { dishes, loading, fetchDishes };
}
