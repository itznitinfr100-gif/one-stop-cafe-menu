"use client";

import { useState, useEffect } from "react";
import { useMenuData } from "@/hooks/useMenuData";
import { Plus, Trash2, Edit2, LogOut } from "lucide-react";
import type { Dish } from "@/data/mockData";
import { CATEGORIES } from "@/data/mockData";
import Link from "next/link";
import Image from "next/image";

import { supabase } from "@/lib/supabase";

export default function AdminPage() {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const { dishes, fetchDishes } = useMenuData();

    // Check existing session
    useEffect(() => {
        supabase.auth.getSession().then(({ data: { session } }) => {
            if (session) setIsAuthenticated(true);
        });
    }, []);

    // Modal state
    const [isEditing, setIsEditing] = useState(false);
    const [currentDish, setCurrentDish] = useState<Partial<Dish>>({});
    const [isUploading, setIsUploading] = useState(false);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        const { error } = await supabase.auth.signInWithPassword({
            email,
            password,
        });

        if (error) {
            alert("Login failed: " + error.message);
        } else {
            setIsAuthenticated(true);
        }
    };

    const handleLogout = async () => {
        await supabase.auth.signOut();
        setIsAuthenticated(false);
    };

    const handleDelete = async (id: string) => {
        if (confirm("Are you sure you want to delete this dish?")) {
            const { error } = await supabase.from('dishes').delete().eq('id', id);
            if (error) {
                alert("Error deleting dish: " + error.message);
            } else {
                fetchDishes();
            }
        }
    };

    const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        try {
            setIsUploading(true);
            if (!e.target.files || e.target.files.length === 0) return;
            const file = e.target.files[0];
            const fileExt = file.name.split('.').pop();
            const fileName = `${Math.random()}.${fileExt}`;
            const filePath = `${fileName}`;

            const { error: uploadError } = await supabase.storage
                .from('dish-images')
                .upload(filePath, file);

            if (uploadError) throw uploadError;

            const { data } = supabase.storage.from('dish-images').getPublicUrl(filePath);
            setCurrentDish(prev => ({ ...prev, imageUrl: data.publicUrl }));
        } catch (error) {
            alert('Error uploading image: ' + (error instanceof Error ? error.message : String(error)));
        } finally {
            setIsUploading(false);
        }
    };

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!currentDish.name || !currentDish.price || !currentDish.category) {
            alert("Please fill all required fields");
            return;
        }

        const payload = {
            name: currentDish.name,
            category: currentDish.category,
            price: currentDish.price,
            description: currentDish.description,
            dietaryTags: currentDish.dietaryTags || [],
            imageColor: currentDish.imageColor || "#ffffff",
            imageUrl: currentDish.imageUrl || null
        };

        if (currentDish.id) {
            // Edit
            const { error } = await supabase.from('dishes').update(payload).eq('id', currentDish.id);
            if (error) alert("Error updating dish: " + error.message);
        } else {
            // Add
            const { error } = await supabase.from('dishes').insert([payload]);
            if (error) alert("Error adding dish: " + error.message);
        }

        setIsEditing(false);
        setCurrentDish({});
        fetchDishes();
    };

    if (!isAuthenticated) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen bg-black px-4">
                <form onSubmit={handleLogin} className="w-full max-w-sm p-8 bg-zinc-900 rounded-2xl border border-white/10 shadow-2xl flex flex-col gap-6">
                    <h1 className="text-2xl font-bold text-white text-center">Owner Portal</h1>
                    <input
                        type="email"
                        required
                        placeholder="Owner Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full p-3 rounded-lg bg-black text-white border border-white/20 focus:outline-none focus:border-white transition-colors"
                    />
                    <input
                        type="password"
                        required
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full p-3 rounded-lg bg-black text-white border border-white/20 focus:outline-none focus:border-white transition-colors"
                    />
                    <button type="submit" className="w-full py-3 rounded-lg bg-white text-black font-bold hover:bg-zinc-200 transition-colors">
                        Login
                    </button>
                </form>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-black p-4 md:p-8">
            <div className="max-w-4xl mx-auto flex flex-col gap-6">

                <header className="flex justify-between items-center bg-zinc-900 p-6 rounded-2xl border border-white/10">
                    <div>
                        <h1 className="text-2xl font-bold text-white">Menu Management</h1>
                        <p className="text-zinc-400 text-sm mt-1">Changes sync instantly to the mobile view.</p>
                    </div>
                    <div className="flex gap-4">
                        <Link href="/" className="px-4 py-2 bg-white/10 text-white rounded-lg hover:bg-white/20 transition-colors hidden sm:block">
                            View App
                        </Link>
                        <button
                            onClick={handleLogout}
                            className="p-2 sm:px-4 sm:py-2 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30 transition-colors flex items-center gap-2"
                        >
                            <LogOut className="w-4 h-4" />
                            <span className="hidden sm:inline">Logout</span>
                        </button>
                    </div>
                </header>

                <div className="bg-zinc-900 border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
                    <div className="p-4 border-b border-white/10 flex justify-between items-center">
                        <h2 className="text-xl font-bold text-white">All Dishes</h2>
                        <button
                            onClick={() => {
                                setCurrentDish({ category: "All", price: 0, dietaryTags: [], imageColor: "#ffffff" });
                                setIsEditing(true);
                            }}
                            className="flex items-center gap-2 bg-white text-black px-4 py-2 rounded-lg font-bold hover:bg-zinc-200 transition-colors"
                        >
                            <Plus className="w-4 h-4" /> Add Dish
                        </button>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm text-zinc-300">
                            <thead className="bg-white/5 text-zinc-400 uppercase">
                                <tr>
                                    <th className="px-6 py-4">Name</th>
                                    <th className="px-6 py-4">Category</th>
                                    <th className="px-6 py-4">Price</th>
                                    <th className="px-6 py-4 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {dishes.map((dish) => (
                                    <tr key={dish.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                                        <td className="px-6 py-4 font-medium text-white flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full border border-white/20" style={{ backgroundColor: dish.imageColor }} />
                                            {dish.name}
                                        </td>
                                        <td className="px-6 py-4">{dish.category}</td>
                                        <td className="px-6 py-4">${dish.price.toFixed(2)}</td>
                                        <td className="px-6 py-4 text-right flex justify-end gap-2">
                                            <button
                                                onClick={() => { setCurrentDish(dish); setIsEditing(true); }}
                                                className="p-2 text-zinc-400 hover:text-white transition-colors"
                                            >
                                                <Edit2 className="w-4 h-4" />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(dish.id)}
                                                className="p-2 text-red-500 hover:text-red-400 transition-colors"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                                {dishes.length === 0 && (
                                    <tr>
                                        <td colSpan={4} className="px-6 py-8 text-center text-zinc-500">
                                            No dishes found. Add some!
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Editor Modal */}
            {isEditing && (
                <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
                    <form onSubmit={handleSave} className="bg-zinc-900 border border-white/10 rounded-2xl p-6 w-full max-w-lg flex flex-col gap-4 shadow-2xl">
                        <h2 className="text-2xl font-bold text-white mb-2">
                            {currentDish.id ? "Edit Dish" : "Add Dish"}
                        </h2>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="col-span-2">
                                <label className="block text-sm font-medium text-zinc-400 mb-1">Name</label>
                                <input required type="text" value={currentDish.name || ""} onChange={e => setCurrentDish({ ...currentDish, name: e.target.value })} className="w-full p-2.5 rounded-lg bg-black text-white border border-white/20" />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-zinc-400 mb-1">Category</label>
                                <select value={currentDish.category || "All"} onChange={e => setCurrentDish({ ...currentDish, category: e.target.value })} className="w-full p-2.5 rounded-lg bg-black text-white border border-white/20">
                                    {CATEGORIES.map(c => c !== "All" && <option key={c} value={c}>{c}</option>)}
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-zinc-400 mb-1">Price ($)</label>
                                <input required type="number" step="0.01" value={currentDish.price || ""} onChange={e => setCurrentDish({ ...currentDish, price: parseFloat(e.target.value) })} className="w-full p-2.5 rounded-lg bg-black text-white border border-white/20" />
                            </div>

                            <div className="col-span-2">
                                <label className="block text-sm font-medium text-zinc-400 mb-1">Description</label>
                                <textarea required rows={3} value={currentDish.description || ""} onChange={e => setCurrentDish({ ...currentDish, description: e.target.value })} className="w-full p-2.5 rounded-lg bg-black text-white border border-white/20 resize-none" />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-zinc-400 mb-1">Dietary Tags (comma separated)</label>
                                <input type="text" value={currentDish.dietaryTags?.join(", ") || ""} onChange={e => setCurrentDish({ ...currentDish, dietaryTags: e.target.value.split(",").map(s => s.trim()).filter(Boolean) })} className="w-full p-2.5 rounded-lg bg-black text-white border border-white/20" placeholder="Spicy, Vegan..." />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-zinc-400 mb-1">3D Object Color Hex</label>
                                <div className="flex gap-2">
                                    <input type="color" value={currentDish.imageColor || "#ffffff"} onChange={e => setCurrentDish({ ...currentDish, imageColor: e.target.value })} className="w-12 h-11 p-1 rounded-lg bg-black border border-white/20 cursor-pointer" />
                                    <input type="text" value={currentDish.imageColor || "#ffffff"} onChange={e => setCurrentDish({ ...currentDish, imageColor: e.target.value })} className="flex-1 p-2.5 rounded-lg bg-black text-white border border-white/20 uppercase" />
                                </div>
                            </div>

                            <div className="col-span-2">
                                <label className="block text-sm font-medium text-zinc-400 mb-1">Real Dish Photo</label>
                                <div className="flex gap-4 items-center">
                                    {currentDish.imageUrl && (
                                        <div className="w-16 h-16 relative rounded-xl border border-white/20 overflow-hidden shrink-0">
                                            <Image src={currentDish.imageUrl} alt="Preview" fill className="object-cover" />
                                        </div>
                                    )}
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={handleImageUpload}
                                        disabled={isUploading}
                                        className="w-full p-2.5 rounded-lg bg-black text-white border border-white/20 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-bold file:bg-white file:text-black hover:file:bg-zinc-200"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="flex justify-end gap-3 mt-4">
                            <button type="button" onClick={() => setIsEditing(false)} className="px-6 py-2.5 rounded-lg font-medium text-white hover:bg-white/10 transition-colors">
                                Cancel
                            </button>
                            <button type="submit" className="px-6 py-2.5 rounded-lg font-bold bg-white text-black hover:bg-zinc-200 transition-colors">
                                Save Dish
                            </button>
                        </div>
                    </form>
                </div>
            )}
        </div>
    );
}
