"use client";

import ServiceCard from "@/components/ServiceCard";

const services = [
  {
    title: "Web Development",
    description:
      "We build fast, scalable, and visually engaging websites using modern frameworks and best practices.",
    points: [
      "SEO-optimized and performance-focused builds",
      "Responsive design across all devices",
      "Secure and scalable architecture",
    ],
    image: "/images/Web-D.png",
    alt: "Web development illustration",
  },
  {
    title: "App Development",
    description:
      "We design and develop high-quality mobile applications that deliver smooth user experiences.",
    points: [
      "Cross-platform & native mobile apps",
      "Clean UI with intuitive UX",
      "Robust backend integrations",
    ],
    image: "/images/App-D.png",
    alt: "App development illustration",
  },
  {
    title: "Social Media Management",
    description:
      "We grow your brand online through data-driven social media strategies and content planning.",
    points: [
      "Content creation & scheduling",
      "Audience growth & engagement",
      "Performance analytics & optimization",
    ],
    image: "/images/Social-M.png",
    alt: "Social media management illustration",
  },
];

export default function Services() {
  return (
    <section
      aria-label="Services"
      className="bg-white dark:bg-gray-950 py-24"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-28 border-amber-700">
        {services.map((service, index) => (
          <ServiceCard
            key={service.title}
            {...service}
            reverse={index % 2 === 1} // alternate layout
          />
        ))}
      </div>
    </section>
  );
}
