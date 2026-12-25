
import Link from "next/link";

export default function AnimeCard({ anime }) {
    // const { title, images, score, year, episodes } = anime;

    return (
        <Link href={`/anime/${anime.mal_id}`} className="block">
            <section>
                <div className="mt-7 group w-72 bg-[#151521] rounded-xl overflow-hidden border border-white/10 hover:border-purple-500/50 hover:-translate-y-2 transition duration-300">

                    <div className="h-80 overflow-hidden">
                        <img
                            src={anime.images.jpg.image_url}
                            alt={anime.title}
                            className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                        />
                    </div>

                    <div className="p-4 space-y-2">
                        <h2 className="text-white font-semibold text-xl truncate">{anime.title ?? "N/A"}</h2>

                        <div className="flex justify-between text-sm text-gray-400">
                            <span>{anime.year}</span>
                            <span className="text-yellow-400">{anime.score ?? "N/A"}</span>
                        </div>

                        <span className="inline-block bg-purple-500/20 text-purple-300 text-xs px-3 py-1 rounded-full">
                            {anime.genre ?? "N/A"}
                        </span>
                    </div>
                </div>
            </section>

        </Link>

    )
}