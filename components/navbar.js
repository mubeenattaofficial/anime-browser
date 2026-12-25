import { Search, Home, Compass, Flame, Bookmark } from "lucide-react";
import Link from "next/link";

const links = [
    { href: "/", label: "Home", Icon: Home },
    { href: "/browse", label: "Browse", Icon: Compass },
    { href: "/trending", label: "Trending", Icon: Flame },
    { href: "/watchlist", label: "Watchlist", Icon: Bookmark },
];

export default function Navbar() {
    return (
        <>
            {/* Top bar */}
            <nav className="bg-[#0B0B12] px-5 py-4 relative z-50">
                <div className="flex items-center justify-between">
                    <h2 className="text-white text-2xl font-bold">AniVerse</h2>

                    {/* Desktop links */}
                    <div className="hidden md:flex font-bold">
                        {links.map(({ href, label }) => (
                            <Link
                                key={href}
                                href={href}
                                className="text-gray-400 pr-5 hover:text-purple-400 hover:-translate-y-0.5 transition-transform ease-out duration-300"
                            >
                                {label}
                            </Link>
                        ))}
                    </div>

                    {/* Search */}
                    <details className="relative text-white">
                        <summary className="list-none cursor-pointer p-2 rounded-full hover:bg-[#1D1B2E] transition">
                            <Search size={22} className="text-purple-400" />
                        </summary>
                        <div className="absolute right-0 top-12 w-72 p-3 bg-[#151521] border border-purple-500/30 rounded-xl shadow-xl">
                            <form action="/browse">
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

            {/* Mobile bottom tab bar */}
            <nav className="md:hidden fixed bottom-0 inset-x-0 z-50 border-t border-white/10 bg-[#0B0B12]/90 backdrop-blur pb-[env(safe-area-inset-bottom)]">
                <div className="grid grid-cols-4">
                    {links.map(({ href, label, Icon }) => (
                        <Link
                            key={href}
                            href={href}
                            className="flex flex-col items-center gap-1 py-3 text-gray-400 hover:text-purple-400 active:scale-90 transition"
                        >
                            <Icon size={22} />
                            <span className="text-[11px] font-medium">{label}</span>
                        </Link>
                    ))}
                </div>
            </nav>
        </>
    );
}