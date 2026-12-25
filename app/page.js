// import { animeList } from "@/lib/data";
import Navbar from "@/components/navbar";
import HeroCarousel from "@/components/heroCarousel";
import AnimeCard from "@/components/animeCard";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { fetchTopRatedAnime } from "@/lib/api";
import { fetchPopularAnime } from "@/lib/api";

export default async function Home() {
  const trendingAnime = await fetchTopRatedAnime(15);
  const popularAnime = await fetchPopularAnime(20);
  return (
    <>
      <Navbar />
      <main>
        <HeroCarousel />
      </main>
      <section className="bg-zinc-900 min-w-full">
        <h1 className="pt-7 pl-7 text-3xl font-bold text-white">Trending now</h1>
        <div className="flex gap-6 overflow-x-auto pb-5 scrollbar-none mx-5 shrink-0">
          {trendingAnime.map((a) => (
            <div key={a.mal_id} className="w-40 sm:w-52 lg:w-60 shrink-0">
              <AnimeCard anime={a} />
            </div>))}
          <Link
            href="/trending"
            className="shrink-0 w-72 flex items-center justify-center rounded-xl border border-white/10 bg-[#151521] text-white font-semibold hover:border-purple-500/50 hover:text-purple-300 transition"
          >
            View all →
          </Link>
        </div>
        <h1 className="pt-7 pl-7 text-3xl font-bold text-white">Popular Anime</h1>
        <div className="flex gap-6 overflow-x-auto pb-5 scrollbar-none mx-5 shrink-0">
          {popularAnime.map((a) => (
            <div key={a.mal_id} className="w-40 sm:w-52 lg:w-60 shrink-0">
              <AnimeCard anime={a} />
            </div>))}
          <Link
            href="/browse"
            className="shrink-0 w-72 flex items-center justify-center rounded-xl border border-white/10 bg-[#151521] text-white font-semibold hover:border-purple-500/50 hover:text-purple-300 transition"
          >
            View all →
          </Link>
        </div>
      </section>






    </>
  );
}