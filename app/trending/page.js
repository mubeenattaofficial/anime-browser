import Navbar from "@/components/navbar";
import TrendingCard from "@/components/trendingCard";
import Link from "next/link";

import { fetchTopRatedAnime } from "@/lib/api";

export default async function Trending() {
    const animeList = await fetchTopRatedAnime(30);

    return (
        <>
            <Navbar />
            <section className="bg-zinc-900">
                <div className="py-8 text-center">
                    <h1 className="font-heading text-4xl md:text-5xl font-bold tracking-tight text-white">
                        Top Rated{" "}
                        <span className="block py-2 bg-linear-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
                            Right Now
                        </span>
                    </h1>
                    <div className="mx-auto mt-2 h-1 w-16 rounded-full bg-linear-to-r from-purple-500 to-pink-500" />
                    <p className="mt-3 text-sm text-zinc-400">
                        Explore what's Trending right now.
                    </p>
                </div>

                <div className="flex flex-col gap-4 px-4 sm:px-8 pb-10">
                    {animeList
                        .sort((a, b) => a.popularity - b.popularity)
                        .map((a, i) => (
                            <TrendingCard key={a.mal_id} anime={a} rank={i + 1} />
                        ))}
                </div>
            </section>
        </>
    )
}