"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, HeartPulse, Users, GraduationCap } from "lucide-react";

const images = [
  "/slider/slider1.jpeg",
  "/slider/slider2.jpeg",
  "/slider/slider3.jpeg",
  "/slider/slider4.jpeg",
];

const highlights = [
  {
    icon: HeartPulse,
    title: "Health Initiatives",
    text: "Providing essential medical care and health awareness programs in remote areas.",
  },
  {
    icon: Users,
    title: "Community Building",
    text: "Empowering local communities through skill development and support networks.",
  },
  {
    icon: GraduationCap,
    title: "Education for All",
    text: "Ensuring access to quality education for underprivileged children and adults.",
  },
];

// Curved left edge for the photo on large screens. The green layer and the
// photo share the same shape; the photo is shifted right so a green arc shows.
const curve = "ellipse(100% 125% at 100% 30%)";

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  // Restart the timer whenever the slide changes, so a dot click gets a full 5s.
  useEffect(() => {
    const timer = setTimeout(() => setCurrent((prev) => (prev + 1) % images.length), 5000);
    return () => clearTimeout(timer);
  }, [current]);

  const slides = images.map((src, index) => (
    <div
      key={src}
      className={`absolute inset-0 bg-cover bg-[center_top] transition-opacity duration-1000 ease-in-out ${
        index === current ? "opacity-100" : "opacity-0"
      }`}
      style={{ backgroundImage: `url(${src})` }}
      role="img"
      aria-label={`PDM activity photo ${index + 1}`}
      aria-hidden={index !== current}
    />
  ));

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-white via-slate-50 to-blue-50/60 lg:min-h-[calc(100svh-6rem)] flex flex-col">
      {/* Photo: right side with curved edge on desktop */}
      <div className="hidden lg:block absolute top-0 right-0 bottom-0 w-[56%]">
        <div className="absolute inset-0 bg-pdm-green" style={{ clipPath: curve }} />
        <div className="absolute inset-y-0 right-0 left-3.5 overflow-hidden" style={{ clipPath: curve }}>
          {slides}
          {/* Soft fade at the bottom so the highlight card blends in */}
          <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-white/70 to-transparent" />
        </div>
      </div>

      {/* Photo: full width on top for mobile/tablet */}
      <div className="lg:hidden relative h-72 sm:h-96 w-full">{slides}</div>

      {/* Decorative bottom-left waves */}
      <svg
        className="hidden lg:block absolute bottom-0 left-0 w-[45%] h-40 pointer-events-none"
        viewBox="0 0 600 160"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0 40 C 200 90, 420 130, 600 160 L0 160 Z" className="fill-pdm-green" />
        <path d="M0 80 C 200 120, 400 145, 560 160 L0 160 Z" className="fill-pdm-blue" />
      </svg>

      {/* Text */}
      <div className="relative z-10 flex-1 flex items-center">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
          <div className="lg:w-[43%] lg:pr-10">
            <p className="text-pdm-green font-bold tracking-[0.2em] text-sm mb-4">
              PRESENTED BY
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-[2.75rem] xl:text-[3.25rem] font-extrabold text-pdm-blue leading-[1.05] mb-4">
              Pak Development Mission
            </h1>
            <p className="text-xl md:text-2xl font-medium text-pdm-blue/90 mb-4">
              Empowering Communities for a Better Tomorrow
            </p>
            <p className="text-gray-600 text-lg leading-relaxed mb-8 max-w-xl">
              Pak Development Mission (PDM) is dedicated to fostering growth, education, and health across the region, with a lasting impact.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/volunteer"
                className="inline-flex items-center gap-2 px-7 py-3 bg-pdm-green text-white rounded-md font-semibold hover:bg-green-600 transition shadow-md"
              >
                Become a Volunteer <ArrowRight size={18} />
              </Link>
              <Link
                href="/about"
                className="px-7 py-3 bg-white text-pdm-blue border-2 border-pdm-blue rounded-md font-semibold hover:bg-pdm-blue hover:text-white transition"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Highlights card + slide dots */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-6">
        <div className="bg-white rounded-2xl shadow-xl ring-1 ring-black/5 grid grid-cols-1 md:grid-cols-3 md:divide-x divide-y md:divide-y-0 divide-gray-200">
          {highlights.map(({ icon: Icon, title, text }) => (
            <div key={title} className="px-6 py-7 text-center">
              <div className="w-16 h-16 mx-auto rounded-full bg-pdm-green/15 flex items-center justify-center mb-4">
                <Icon className="text-pdm-blue" size={30} />
              </div>
              <h3 className="text-xl font-bold text-pdm-blue mb-2">{title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed max-w-xs mx-auto">{text}</p>
            </div>
          ))}
        </div>

        <div className="flex justify-center gap-2.5 mt-5 w-fit mx-auto px-3 py-2 rounded-full bg-white/90 shadow-sm">
          {images.map((src, index) => (
            <button
              key={src}
              type="button"
              onClick={() => setCurrent(index)}
              aria-label={`Show slide ${index + 1}`}
              aria-current={index === current}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                index === current ? "w-8 bg-pdm-green" : "w-2.5 bg-pdm-blue/30 hover:bg-pdm-blue/60"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
