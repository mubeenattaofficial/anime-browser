import { Search } from "lucide-react";
import Link from "next/link";
export default function Navbar() {

    return (
        <>
            <nav className="bg-[#0B0B12] p-5 relative z-50">
                <div className="font-bold  flex justify-between">
                    <h2 className="text-white text-2xl">AniVerse</h2>
                    <div className="flex">
                        <Link href="/" className="text-gray-400 pr-5 hover:text-purple-400 hover:-translate-y-0.5 transition-transform ease-out duration-300">Home</Link>
                        <Link href="/browse" className="text-gray-400 pr-5 hover:text-purple-400 hover:-translate-y-0.5 transition-transform ease-out duration-300">Browse</Link>
                        <Link href="/trending" className="text-gray-400 pr-5 hover:text-purple-400 hover:-translate-y-0.5 transition-transform ease-out duration-300">Trending</Link>
                        <Link href="/watchlist" className="text-gray-400 pr-5 hover:text-purple-400 hover:-translate-y-0.5 transition-transform ease-out duration-300">Watchlist</Link>
                    </div>
                    <details className="relative text-white">
                        <summary className="list-none cursor-pointer p-2 rounded-full hover:bg-[#1D1B2E] transition">
                            <Search size={22} className="text-purple-400" />
                        </summary>

                        
                            <div className="absolute right-0 top-12 w-72 p-3 bg-[#151521] border border-purple-500/30 rounded-xl shadow-xl">
                                <form action="/browse" >
                                    <input
                                        type="text"
                                        name="q"
                                        placeholder="Search anime..."
                                        className="w-full bg-[#0B0B12] text-white px-4 py-3 rounded-lg border border-white/10 outline-none focus:border-purple-500 placeholder:text-gray-500 transition"
                                    />
                                </form>
                            </div>

                    </details>
                </div>
            </nav>

        </>

    );
}