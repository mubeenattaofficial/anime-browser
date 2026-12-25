
import Link from "next/link"

export default function TrendingCard({ anime, rank }) {

    return (
        <Link href={`/anime/${anime.mal_id}`} className="block">
            <section className="flex justify-center">
                <div className="group mt-7 w-full max-w-5xl h-60 grid grid-cols-[80px_160px_1fr_auto_auto] items-center bg-[#151521] overflow-hidden border border-white/10 hover:border-purple-500/50 hover:-translate-y-2 transition-transform duration-300">
                    <p className="text-2xl flex justify-center items-center text-white font-bold">{rank}.</p>
                    <img src={anime.images.jpg.image_url} alt={anime.title} className="h-full w-full object-cover" />
                    <h1 className="text-2xl text-white pl-10 font-bold pt-6">{anime.title ?? "N/A"}</h1>
                    <span className="mr-4 text-gray-500">{anime.year ?? "N/A"}</span>

                    <div className="p-4 space-y-2">

                        <div className="text-gray-400">
                            <span className="text-yellow-400 pr-4">⭐ {anime.score ?? "N/A"}</span>

                            <p className="bg-purple-500/20 text-purple-300 text-xs px-3 py-1 rounded-full mt-3">
                                {anime.genre ?? "N/A"}
                            </p>

                        </div>

                    </div>
                </div>
            </section>
        </Link>
    )
}