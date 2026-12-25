import AnimeCard from "@/components/animeCard"

import { ChevronDown } from "lucide-react"
import Navbar from "@/components/navbar"
import { fetchPopularAnime, searchAnime } from "@/lib/api"
import Link from "next/link"

export default async function Browse({ searchParams }) {

    const { q } = await searchParams;
    const animeList = q ? await searchAnime(q) : await fetchPopularAnime()
    return (
        <>
            <Navbar />
            <section className="bg-zinc-900 min-h-screen">

                <div className="flex justify-between items-center px-8 py-5">
                    <div className="px-8">
                        <h1 className="font-heading text-4xl md:text-5xl font-bold tracking-tight text-white">
                            Browse{" "}
                            <span className="bg-linear-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
                                Anime
                            </span>
                        </h1>
                        <div className="mt-2 h-1 w-16 rounded-full bg-linear-to-r from-purple-500 to-pink-500" />
                        <p className="mt-3 text-sm text-zinc-400">
                            Explore popular titles from every genre.
                        </p>
                    </div>

                    <div className="relative mr-8">
                        <select className="appearance-none bg-blue-700 text-white rounded-full py-2 pl-4 pr-10 outline-none cursor-pointer hover:bg-blue-600">
                            <option>All genres</option>
                            <option>Action</option>
                            <option>Adventure</option>
                            <option>Thriller</option>
                        </select>
                        <ChevronDown
                            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                            size={18}
                        />
                    </div>


                </div>

                
                    { q && (
                        <div className="flex flex-col items-center pb-7">
                            <p className="text-xl text-white text-center font-bold font-heading pb-4">
                                Showing Results for
                                <span className="text-amber-500 capitalize block">"{q}"</span>
                            </p>
                            <Link
                                href="/browse"
                                className="inline-block rounded-full bg-red-600 text-white py-2 px-4 font-bold hover:bg-red-500 hover:-translate-y-1 transition duration-300"
                            >
                                Clear Search Results
                            </Link>
                        </div>
                    )}
                    

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mx-3 shrink-0">
                    {animeList.map((a) => (
                        <AnimeCard key={a.mal_id} anime={a} />
                    ))}
                </div>


            </section>
        </>
    )
}