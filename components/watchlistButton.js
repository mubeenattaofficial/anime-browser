"use client"
import { Plus, CheckCircle2, } from "lucide-react"
import { useState, useEffect } from "react"
import Link from "next/link";

export default function WatchlistBtn({ anime }) {

    const [added, setAdded] = useState(false);
    useEffect(() => {
        const list = JSON.parse(localStorage.getItem("watchlist") ?? "[]");
        const exists = list.some((a) => a.mal_id === anime.mal_id);
        setAdded(exists);
    }, [anime.mal_id]);

    function handleAdd() {
        const list = JSON.parse(localStorage.getItem("watchlist") ?? "[]");
        const exists = list.some((a) => a.mal_id === anime.mal_id)


        if (exists) return;

        const next = [...list, {
            mal_id: anime.mal_id,
            title: anime.title,
            images: anime.images,
            score: anime.score,
            year: anime.year,
        },]
        localStorage.setItem("watchlist", JSON.stringify(next));
        setAdded(true);
    }

    return (
        <>
            <button className="mt-11 w-70 inline-flex justify-center gap-2 rounded-full bg-linear-to-r from-amber-500 to-orange-500 px-6 py-3 text-base font-bold text-black shadow-lg shadow-amber-500/30 cursor-pointer transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-amber-500/50 hover:brightness-110 active:translate-y-0 active:scale-95"
                onClick={handleAdd}>
                {added ? <CheckCircle2 size={20} /> : <Plus size={20} />}
                {added ?
                    <p>Added</p>

                    : <p>Add To Watchlist</p>}
            </button >

        </>
    )
}