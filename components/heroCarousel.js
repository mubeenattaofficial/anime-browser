"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function HeroCarousel() {
    return (
        <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            navigation
            pagination={{ clickable: true }}
            autoplay={{ delay: 4000 }}
            loop={true}
            className="w-full h-125"
        >
            <SwiperSlide>
                <div className="group relative h-130 overflow-hidden">
                    <img src="/Images/DBZ.jpg" alt="DBZ" className="w-full h-full object-cover object-top" />

                    <div className="flex flex-col justify-end items-start absolute inset-0 bg-linear-to-t from-black/80 to-transparent p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <h3 className="text-white font-semibold pb-3 text-6xl">Dragon Ball Z</h3>
                        <p className="text-white font-light pb-10 text-xl">291 episodes</p>
                    </div>
                </div>
            </SwiperSlide>

            <SwiperSlide>
                <div className="group relative h-130 overflow-hidden rounded-xl ">
                    <img src="/Images/AOT.jpg" alt="AOT" className="w-full h-full object-cover object-top" />

                    <div className="flex flex-col justify-end items-start absolute inset-0 bg-linear-to-t from-black/80 to-transparent p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <h3 className="text-white font-semibold pb-3 text-6xl">Attack on Titan</h3>
                        <p className="text-white font-light pb-10 text-xl">4 seasons, 89 episodes</p>
                    </div>
                </div>
            </SwiperSlide>

            <SwiperSlide>
                <div className="group relative h-130 overflow-hidden rounded-xl ">
                    <img src="/Images/Steins gate.jpg" alt="Steins gate" className="w-full h-full object-cover object-top" />

                    <div className="flex flex-col justify-end items-start absolute inset-0 bg-linear-to-t from-black/80 to-transparent p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <h3 className="text-white font-semibold pb-3 text-6xl">Stein's Gate</h3>
                        <p className="text-white font-light pb-10 text-xl">24 episodes</p>
                    </div>
                </div>
            </SwiperSlide>

            <SwiperSlide>
                <div className="group relative h-130 overflow-hidden rounded-xl ">
                    <img src="/Images/spyxfamly.jpg" alt="spyx" className="w-full h-full object-cover object-top" />

                    <div className="flex flex-col justify-end items-start absolute inset-0 bg-linear-to-t from-black/80 to-transparent p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <h3 className="text-white font-semibold pb-3 text-6xl">Spy x Family</h3>
                        <p className="text-white font-light pb-10 text-xl">3 seasons, 50 episodes</p>
                    </div>
                </div>
            </SwiperSlide>

        </Swiper>
    );
}