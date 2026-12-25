"use client";
import { useState } from "react";
import { Info, Episodes, Related } from "@/components/Tabs";
export default function AnimeTab({ anime }) {
    const [tab, setTab] = useState("info")

    return (
        <section>
            <div className="flex justify-center pt-7">
                <div className="inline-flex gap-1 p-1 rounded-full bg-zinc-800 border border-white/10">
                    <button
                        onClick={() => setTab("info")}
                        className={`px-5 py-2 rounded-full text-sm md:text-base font-medium cursor-pointer transition duration-300 ${tab === "info"
                            ? "bg-purple-600 text-white shadow-lg shadow-purple-600/30"
                            : "text-zinc-400 hover:text-white hover:bg-white/10"
                            }`}
                    >
                        Info
                    </button>

                    <button
                        onClick={() => setTab("episodes")}
                        className={`px-5 py-2 rounded-full text-sm md:text-base font-medium cursor-pointer transition duration-300 ${tab === "episodes"
                            ? "bg-purple-600 text-white shadow-lg shadow-purple-600/30"
                            : "text-zinc-400 hover:text-white hover:bg-white/10"
                            }`}
                    >
                        Episodes
                    </button>

                    <button
                        onClick={() => setTab("related")}
                        className={`px-5 py-2 rounded-full text-sm md:text-base font-medium cursor-pointer transition duration-300 ${tab === "related"
                            ? "bg-purple-600 text-white shadow-lg shadow-purple-600/30"
                            : "text-zinc-400 hover:text-white hover:bg-white/10"
                            }`}
                    >
                        Discover
                    </button>
                </div>
            </div>
            <div>
                {tab === "info" && <Info anime={anime} />}


                {tab === "episodes" && <Episodes anime={anime} />}
                {tab === "related" && <Related anime={anime} />}
            </div>

        </section>

    )
}