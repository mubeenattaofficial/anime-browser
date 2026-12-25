"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const slides = [
  { img: "/Images/DBZ.jpg", title: "Dragon Ball Z", info: "291 episodes" },
  { img: "/Images/AOT.jpg", title: "Attack on Titan", info: "4 seasons, 89 episodes" },
  { img: "/Images/Steins-gate.jpg", title: "Steins;Gate", info: "24 episodes" },
  { img: "/Images/spyxfamly.jpg", title: "Spy x Family", info: "3 seasons, 50 episodes" },
];

export default function HeroCarousel() {
  return (
    <Swiper
      modules={[Navigation, Pagination, Autoplay]}
      navigation
      pagination={{ clickable: true }}
      autoplay={{ delay: 4000, disableOnInteraction: false, pauseOnMouseEnter: true }}
      loop={true}
      className="w-full h-72 sm:h-96 lg:h-128 [&_.swiper-button-next]:hidden [&_.swiper-button-prev]:hidden md:[&_.swiper-button-next]:flex md:[&_.swiper-button-prev]:flex"
    >
      {slides.map((s) => (
        <SwiperSlide key={s.title}>
          <div className="group relative h-full overflow-hidden">
            <img
              src={s.img}
              alt={s.title}
              className="w-full h-full object-cover object-top"
            />

            <div className="absolute inset-0 flex flex-col justify-end items-start bg-linear-to-t from-black/80 to-transparent px-5 pb-10 md:px-10 md:pb-12 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300">
              <h3 className="text-white font-semibold text-2xl sm:text-4xl lg:text-6xl pb-1 md:pb-3">
                {s.title}
              </h3>
              <p className="text-white/80 font-light text-sm sm:text-lg lg:text-xl">
                {s.info}
              </p>
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}