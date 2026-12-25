import Link from "next/link";

export default function TrendingCard({ anime, rank }) {
    return (
        <Link href={`/anime/${anime.mal_id}`} className="block w-full max-w-5xl mx-auto">
            <div className="group flex items-center gap-3 sm:gap-6 h-28 sm:h-44 md:h-60 bg-[#151521] overflow-hidden rounded-xl border border-white/10 hover:border-purple-500/50 hover:-translate-y-1 transition duration-300">
                {/* Rank */}
                <p className="w-10 sm:w-16 md:w-20 shrink-0 text-center text-lg sm:text-2xl font-bold text-white">
                    {rank}.
                </p>

                {/* Poster */}
                <img
                    src={anime.images.jpg.image_url}
                    alt={anime.title}
                    className="h-full w-20 sm:w-32 md:w-40 shrink-0 object-cover"
                />

                {/* Info */}
                <div className="flex-1 min-w-0 pr-3 sm:pr-6 space-y-1 sm:space-y-2">
                    <h2 className="text-base sm:text-2xl font-bold text-white line-clamp-2">
                        {anime.title ?? "N/A"}
                    </h2>

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-gray-400">
                        <span>{anime.year ?? "N/A"}</span>
                        <span className="text-yellow-400">⭐ {anime.score ?? "N/A"}</span>
                    </div>

                    {anime.genre && (
                        <span className="inline-block bg-purple-500/20 text-purple-300 text-xs px-3 py-1 rounded-full">
                            {anime.genre}
                        </span>
                    )}
                </div>
            </div>
        </Link>
    );
}