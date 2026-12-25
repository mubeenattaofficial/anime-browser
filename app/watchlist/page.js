"use client"
import { useState, useEffect } from "react"
import Navbar from "@/components/navbar"
import { Trash2, Bookmark } from "lucide-react"
import Link from "next/link"
import AnimeCard from "@/components/animeCard"

export default function watchlist() {

    const [list, setList] = useState([]);
    useEffect(() => {
        const saved = JSON.parse(localStorage.getItem("watchlist") ?? "[]")
        setList(saved);
    }, []);

    function remove(id) {

        const next = list.filter((a) => a.mal_id !== id)
        localStorage.setItem("watchlist", JSON.stringify(next));
        setList(next);
    }

    return (
        <>
            <Navbar />
            <section className="bg-zinc-900 min-h-screen px-8 pb-16">
                {/* Header */}
                <div className="py-10 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white">
                        My{" "}
                        <span className="bg-linear-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
                            Watchlist
                        </span>
                    </h1>
                    <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-linear-to-r from-purple-500 to-pink-500" />
                    <p className="mt-3 text-sm text-zinc-400">{list.length} anime saved</p>

                </div>

                {list.length > 0 ? (
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {list.map((a) => (
                            <div key={a.mal_id} className="group relative">
                                <AnimeCard anime={a} />

                                {/* Remove button, appears on hover */}
                                <button
                                    aria-label="Remove"
                                    className="absolute right-1 top-10 cursor-pointer rounded-full bg-black/60 p-2 text-white opacity-0 transition duration-300 hover:bg-red-500 group-hover:opacity-100"
                                    onClick={() => remove(a.mal_id)}
                                >
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="mx-auto mt-10 flex max-w-md flex-col items-center rounded-2xl border border-white/10 bg-[#151521] p-10 text-center">
                        <div className="rounded-full bg-purple-500/20 p-4">
                            <Bookmark className="text-purple-300" size={32} />
                        </div>
                        <h2 className="mt-4 text-xl font-semibold text-white">
                            Your watchlist is empty
                        </h2>
                        <p className="mt-2 text-sm text-zinc-400">
                            Save anime from their detail page and they'll show up here.
                        </p>
                        <Link
                            href="/browse"
                            className="mt-6 rounded-full bg-linear-to-r from-amber-500 to-orange-500 px-6 py-3 font-bold text-black shadow-lg shadow-amber-500/30 transition duration-300 hover:-translate-y-1 hover:brightness-110"
                        >
                            Browse Anime
                        </Link>
                    </div>
                )}
            </section>
        </>
    )
}