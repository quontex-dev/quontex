"use client";
import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import Typewriter from "typewriter-effect";
const Lottie = dynamic(() => import("lottie-react"), { ssr: false });
export default function Hero() {
  const [animationData, setAnimationData] = useState<any>(null);
  const [inView, setInView] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const lottieRef = useRef<any>(null);
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  useEffect(() => {
    if (!inView) return;
    fetch("/hero.json")
      .then((r) => r.json())
      .then(setAnimationData)
      .catch(() => setAnimationData(null));
  }, [inView]);
  return (
   <section className="bg-white">
  {/* ================= HERO WITH BACKGROUND ================= */}
  <div className="relative min-h-[60vh] sm:min-h-[65vh] lg:min-h-[60vh] overflow-hidden">
    {/* BACKGROUND IMAGE */}
    <Image
      src="/images/background.jpeg"
      alt="Hero background"
      fill
      priority
      sizes="100vw"
      className="object-cover z-0"
    />

    {/* HERO CONTENT */}
    <div className="relative z-20 max-w-7xl mx-auto px-6 lg:px-8 pt-20 pb-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* LEFT */}
        <div className="lg:col-span-7 text-black">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight">
            We Build  <br/>
            Future Ready <br/>
            Solutions
          </h1>

          <p className="mt-4 text-base sm:text-lg md:text-xl text-black/90 max-w-xl">
            From concept to reality, we build your ideas to life
          </p>

          {/* TYPEWRITER */}
          <div className="mt-5 text-2xl sm:text-3xl md:text-4xl font-bold bg-linear-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            <Typewriter
              options={{
                strings: [
                  "Web Development",
                  "App Development",
                  "Social Media Management",
                ],
                autoStart: true,
                loop: true,
              }}
            />
          </div>

          {/* CTA */}
          <div className="mt-6">
            <Link href="/">
              <span className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-lg font-medium transition">
                Explore Ultimate Solutions
              </span>
            </Link>
          </div>
        </div>

        {/* RIGHT */}
        <div
          ref={containerRef}
          className="lg:col-span-5 flex justify-center lg:justify-end"
        >
          <div className="w-full max-w-sm md:max-w-md">
            <Lottie
              lottieRef={lottieRef}
              animationData={animationData}
              loop
              autoplay
              style={{ width: "100%", height: "auto" }}
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

  );
}
