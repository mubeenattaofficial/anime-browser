import Navbar from "@/components/navbar";
import { fetchAnimeById } from "@/lib/api";
import AnimeTab from "@/components/animeTabs";
import WatchlistBtn from "@/components/watchlistButton";

export default async function AnimeDetails({ params }) {
    const { id } = await params;
    const anime = await fetchAnimeById(id);

    return (
        <>
            <Navbar />
            <section className="bg-zinc-900 min-h-screen text-white px-4 py-6 sm:p-10">
                <div className="flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-8 pt-3">
                    <img
                        src={anime.images.jpg.image_url}
                        alt={anime.title}
                        className="w-44 sm:w-52 md:w-60 aspect-2/3 object-cover rounded-xl shrink-0"
                    />

                    <div className="text-center md:text-left">
                        <h1 className="text-2xl sm:text-4xl font-bold">{anime.title}</h1>

                        <p className="mt-3 sm:mt-4 text-sm sm:text-base text-zinc-400">
                            ⭐ {anime.score ?? "N/A"} • {anime.year ?? "N/A"} • {anime.episodes ?? "N/A"} eps
                        </p>

                        {anime.genre && (
                            <p className="mt-3 sm:mt-4 inline-block bg-purple-500/20 text-purple-300 text-xs px-3 py-1 rounded-full">
                                {anime.genre}
                            </p>
                        )}

                        <p className="mt-3 sm:mt-4 text-sm sm:text-base text-zinc-300 max-w-2xl">
                            {anime.synopsis?.replace(/<[^>]*>/g, "")}
                        </p>

                        <WatchlistBtn anime={anime} />
                    </div>
                </div>

                <div className="border-t border-purple-400/60 mt-8" />
                <AnimeTab anime={anime} />
            </section>
        </>
    );
}