import Link from "next/link";
export function Info({ anime }) {

    return (

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-6 mx-5">
            <div className="p-4 text-center border border-white/10 bg-zinc-800 rounded-2xl shadow-lg hover:-translate-y-1 hover:bg-amber-600 transition duration-300">
                <p className="text-lg text-zinc-200">Status :</p>
                <p className="font-semibold pt-2">{anime.status ?? "N/A"}</p>
            </div>
            <div className="p-4 text-center border border-white/10 bg-zinc-800 rounded-2xl shadow-lg hover:-translate-y-1 hover:bg-amber-600 transition duration-300">
                <p className="text-lg text-zinc-200">Genre :</p>
                <p className="font-semibold pt-2">{anime.genre ?? "N/A"}</p>
            </div>
            <div className="p-4 text-center border border-white/10 bg-zinc-800 rounded-2xl shadow-lg hover:-translate-y-1 hover:bg-amber-600 transition duration-300">
                <p className="text-lg text-zinc-200">Started in :</p>
                <p className="font-semibold pt-2">{anime.year ?? "N/A"}</p>
            </div>
        </div>
    )
}

export function Episodes({ anime }) {

    return (


        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
            <div className="p-4 text-center border border-white/10 bg-zinc-800 rounded-2xl shadow-lg hover:-translate-y-1 hover:bg-amber-600 transition duration-300">
                <p className="text-lg text-zinc-300">Total Episodes</p>
                <p className="font-semibold">{anime.episodes ?? "N/A"}</p>
            </div>
            <div className="p-4 text-center border border-white/10 bg-zinc-800 rounded-2xl shadow-lg hover:-translate-y-1 hover:bg-amber-600 transition duration-300">
                <p className="text-lg text-zinc-300">Duration</p>
                <p className="font-semibold">{anime.duration ? `${anime.duration} min` : "N/A"}</p>
            </div>
            <div className="p-4 text-center border border-white/10 bg-zinc-800 rounded-2xl shadow-lg hover:-translate-y-1 hover:bg-amber-600 transition duration-300">
                <p className="text-lg text-zinc-300">Next Episode</p>
                <p className="font-semibold">
                    {anime.airingDay ?? (anime.status === "FINISHED" ? "Completed" : "N/A")}
                </p>
            </div>
        </div>
    )
}

export function Related({ anime }) {
    if (!anime.related?.length) {
        return <p className="mt-6 text-zinc-400">No recommendations yet.</p>;
    }

    return (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4 mt-6">
            {anime.related.map((r) => (
                <Link key={r.mal_id} href={`/anime/${r.mal_id}`} className="group">
                    <img
                        src={r.images.jpg.image_url}
                        alt={r.title}
                        className="aspect-2/3 w-full object-cover rounded-xl group-hover:-translate-y-1 transition duration-300"
                    />
                    <p className="mt-2 text-sm text-white truncate">{r.title}</p>
                </Link>
            ))}
        </div>
    );
}