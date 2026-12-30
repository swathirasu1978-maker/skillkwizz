
"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import AuthenticateSkillsSection from "@/components/authenticate-skills-section";
import WhyChooseSection from "@/components/why-choose-section";
import LoginSection from "@/components/login-section";
import TestimonialsSection from "@/components/testimonials-section";
import LetterCarousel from "@/components/letter-carousel";

const banners = [
  { src: "/images/homepage/1.png", alt: "SkillKwiz banner 1" },
  { src: "/images/homepage/2.png", alt: "SkillKwiz banner 2" },
  { src: "/images/homepage/3.png", alt: "SkillKwiz banner 3" },
  { src: "/images/homepage/4.png", alt: "SkillKwiz banner 4" },
];

export default function HomePage() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((current) => (current + 1) % banners.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <section className="w-full overflow-hidden bg-[#f7faff]">
        <div className="relative mx-auto w-full max-w-[1600px]">
          <div className="relative aspect-[16/7] min-h-[260px] max-h-[650px] w-full">
            {banners.map((banner, index) => (
              <div
                key={banner.src}
                className={`absolute inset-0 transition-opacity duration-700 ${
                  activeSlide === index
                    ? "z-10 opacity-100"
                    : "z-0 opacity-0"
                }`}
              >
                <Image
                  src={banner.src}
                  alt={banner.alt}
                  fill
                  priority={index === 0}
                  sizes="100vw"
                  className="object-contain"
                />
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() =>
              setActiveSlide(
                (current) => (current - 1 + banners.length) % banners.length
              )
            }
            aria-label="Previous banner"
            className="absolute left-3 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/90 px-4 py-3 text-2xl text-[#164b83] shadow-md"
          >
            ‹
          </button>

          <button
            type="button"
            onClick={() =>
              setActiveSlide((current) => (current + 1) % banners.length)
            }
            aria-label="Next banner"
            className="absolute right-3 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/90 px-4 py-3 text-2xl text-[#164b83] shadow-md"
          >
            ›
          </button>

          <div className="absolute bottom-3 left-1/2 z-20 flex -translate-x-1/2 gap-2">
            {banners.map((banner, index) => (
              <button
                key={banner.src}
                type="button"
                onClick={() => setActiveSlide(index)}
                aria-label={`Go to banner ${index + 1}`}
                className={`h-3 rounded-full ${
                  activeSlide === index
                    ? "w-8 bg-[#164b83]"
                    : "w-3 bg-gray-400"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      <div className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-6 text-center">
          <h2 className="text-xl font-bold text-[#164b83] md:text-2xl">
            SkillKwiz – Verified Skills, Simplified Hiring
          </h2>
          <div className="mt-5">
            <LetterCarousel />
          </div>
        </div>

        <AuthenticateSkillsSection />
        <WhyChooseSection />
        <TestimonialsSection />
        <LoginSection />
      </div>
    </div>
  );
}
