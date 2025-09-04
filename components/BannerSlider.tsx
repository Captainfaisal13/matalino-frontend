"use client";
import { useRef, useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import Image from "next/image";
import { Banner } from "../types/strapi";
import Link from "next/link";
import { STRAPI_API_URL } from "@/utils/utils";
import type { Swiper as SwiperType } from "swiper";

interface BannerSliderProps {
  banners: Banner[];
}

const AUTOPLAY_DELAY = 4000;

export default function BannerSlider({ banners }: BannerSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const swiperRef = useRef<SwiperType | null>(null);

  // Reset and animate the progress smoothly for each banner
  useEffect(() => {
    setProgress(0);
    if (intervalRef.current) clearInterval(intervalRef.current);
    const started = Date.now();
    intervalRef.current = setInterval(() => {
      const now = Date.now();
      const elapsed = now - started;
      setProgress(Math.min(1, elapsed / AUTOPLAY_DELAY)); // progress: 0 to 1
    }, 16); // ~60fps
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [activeIndex]);

  const handleBarClick = (index: number) => {
    if (swiperRef.current) {
      swiperRef.current.slideToLoop(index);
    }
  };

  return (
    <div className="relative w-full">
      <Swiper
        modules={[Autoplay]}
        autoplay={{ delay: AUTOPLAY_DELAY, disableOnInteraction: false }}
        loop={true}
        slidesPerView={1}
        onSlideChange={({ realIndex }) => setActiveIndex(realIndex)}
        onSwiper={(swiper) => (swiperRef.current = swiper)}
        className="w-full aspect-[2/3] sm:aspect-[16/9] overflow-hidden"
      >
        {banners.map((banner) => (
          <SwiperSlide key={banner.id}>
            <div className="hidden relative w-full aspect-[2/3] sm:aspect-[16/9] md:flex items-center justify-center bg-gray-200">
              {banner.desktopImage?.url && (
                <Link
                  href={banner.link || "/products"}
                  className="absolute inset-0 z-10"
                  tabIndex={-1}
                  aria-label={banner.title || "Shop now"}
                ></Link>
              )}
              {banner.desktopImage?.url && (
                <Image
                  src={
                    banner.desktopImage.url.startsWith("http")
                      ? banner.desktopImage.url
                      : `${STRAPI_API_URL}${banner.desktopImage.url}`
                  }
                  alt={banner.title}
                  fill
                  className="object-cover"
                  priority
                />
              )}
            </div>
            <div className="md:hidden relative w-full aspect-[2/3] sm:aspect-[16/9] flex items-center justify-center bg-gray-200">
              {banner.mobileImage?.url && (
                <Link
                  href={banner.link || "/products"}
                  className="absolute inset-0 z-10"
                  tabIndex={-1}
                  aria-label={banner.title || "Shop now"}
                ></Link>
              )}
              {banner.mobileImage?.url && (
                <Image
                  src={
                    banner.mobileImage.url.startsWith("http")
                      ? banner.mobileImage.url
                      : `${STRAPI_API_URL}${banner.mobileImage.url}`
                  }
                  alt={banner.title}
                  fill
                  className="object-cover"
                  priority
                />
              )}
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Mini "stories" progress bars, visually matching your screenshot */}
      <div className="absolute bottom-7 left-1/2 -translate-x-1/2 flex gap-2 w-[120px] h-2 z-10 cursor-pointer">
        {banners.map((_, idx) => (
          <div
            key={idx}
            className="w-16 h-6 bg-transparent overflow-visible flex items-center rounded cursor-pointer"
            onClick={() => handleBarClick(idx)}
          >
            <div className="h-1 w-full bg-[#C7C2C0] rounded overflow-hidden relative">
              <div
                className="h-full rounded transition-none absolute top-0 left-0"
                style={{
                  width:
                    idx < activeIndex
                      ? "100%"
                      : idx === activeIndex
                      ? `${Math.round(progress * 100)}%`
                      : "0%",
                  background:
                    idx === activeIndex || idx < activeIndex
                      ? "white"
                      : "transparent",
                  transition:
                    idx === activeIndex ? "width 40ms linear" : "none",
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
