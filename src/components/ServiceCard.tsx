"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

type ServiceCardProps = {
  title: string;
  description: string;
  points: string[];
  image: string;
  alt: string;
  reverse?: boolean; // controls alternate layout
};

export default function ServiceCard({
  title,
  description,
  points,
  image,
  alt,
  reverse = false,
}: ServiceCardProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  // IntersectionObserver for reveal animation
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`grid grid-cols-1 lg:grid-cols-12 gap-10 items-center transition-all duration-700 ease-out
        ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}
      `}
    >
      {/* Image */}
      <div
        className={`lg:col-span-6 flex justify-center ${
          reverse ? "lg:order-1" : "lg:order-2"
        }`}
      >
        <div className="w-full max-w-md">
          <Image
            src={image}
            alt={alt}
            width={600}
            height={400}
            className="w-full h-auto object-contain"
          />
        </div>
      </div>

      {/* Content */}
      <div
        className={`lg:col-span-6 ${
          reverse ? "lg:order-2" : "lg:order-1"
        }`}
      >
        <h3 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-gray-100">
          {title}
        </h3>

        <p className="mt-4 text-lg text-gray-600 dark:text-gray-300 max-w-xl">
          {description}
        </p>

        <ul className="mt-6 space-y-3">
          {points.map((point, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-emerald-600 shrink-0" />
              <span className="text-gray-700 dark:text-gray-300">
                {point}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
