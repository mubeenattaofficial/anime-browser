import Link from "next/link";

export default function AnimeCard({ anime }) {
    return (
        <Link href={`/anime/${anime.mal_id}`} className="block w-full">
            <div className="mt-3 group w-full bg-[#151521] rounded-xl overflow-hidden border border-white/10 hover:border-purple-500/50 hover:-translate-y-2 transition duration-300">
                <div className="aspect-2/3 overflow-hidden">
                    <img
                        src={anime.images.jpg.image_url}
                        alt={anime.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                    />
                </div>

                <div className="p-3 sm:p-4 space-y-1 sm:space-y-2">
                    <h2 className="text-white font-semibold text-base sm:text-xl truncate">
                        {anime.title ?? "N/A"}
                    </h2>

                    <div className="flex justify-between text-xs sm:text-sm text-gray-400">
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