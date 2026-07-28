"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, MotionValue } from "motion/react";

interface FloatingMemoryItem {
  id: string;
  title: string;
  year: string;
  image: string;
  side: "left" | "right";
  startRange: number;
  endRange: number;
  rotation: number;
}

const MEMORIES: FloatingMemoryItem[] = [
  {
    id: "mem-1",
    title: "Grand Final Jury Presentation",
    year: "2025",
    image: "/images/card-bg-gcsc.png",
    side: "left",
    startRange: 0.05,
    endRange: 0.38,
    rotation: -4,
  },
  {
    id: "mem-2",
    title: "Champions Awarding Gala",
    year: "2025",
    image: "/images/card-bg-geoepic.png",
    side: "right",
    startRange: 0.22,
    endRange: 0.55,
    rotation: 5,
  },
  {
    id: "mem-3",
    title: "Subsurface Case Workshop",
    year: "2024",
    image: "/images/card-bg-geoleague.png",
    side: "left",
    startRange: 0.40,
    endRange: 0.72,
    rotation: 3,
  },
  {
    id: "mem-4",
    title: "Field Exploration Demo",
    year: "2024",
    image: "/images/card-bg-geopaper.png",
    side: "right",
    startRange: 0.58,
    endRange: 0.88,
    rotation: -5,
  },
  {
    id: "mem-5",
    title: "Networking Gala Dinner",
    year: "2023",
    image: "/images/card-bg-gtalk.png",
    side: "left",
    startRange: 0.72,
    endRange: 0.98,
    rotation: 4,
  },
];

function FloatingCard({
  item,
  scrollYProgress,
}: {
  item: FloatingMemoryItem;
  scrollYProgress: MotionValue<number>;
}) {
  const y = useTransform(scrollYProgress, [item.startRange, item.endRange], ["110vh", "-110vh"]);
  const opacity = useTransform(
    scrollYProgress,
    [
      item.startRange,
      item.startRange + 0.06,
      item.endRange - 0.06,
      item.endRange,
    ],
    [0, 1, 1, 0]
  );
  const scale = useTransform(
    scrollYProgress,
    [item.startRange, item.startRange + 0.12, item.endRange - 0.06, item.endRange],
    [0.82, 1.05, 1, 0.92]
  );

  const mid = (item.startRange + item.endRange) / 2;
  const blurAmount = useTransform(
    scrollYProgress,
    [item.startRange, mid - 0.05, mid + 0.05, item.endRange],
    [32, 0, 0, 24]
  );
  const filter = useTransform(blurAmount, (v) => `blur(${v}px)`);

  const isLeft = item.side === "left";

  return (
    <motion.div
      style={{
        y,
        opacity,
        scale,
        filter,
        rotate: item.rotation,
      }}
      className={`absolute ${
        isLeft
          ? "left-[2%] sm:left-[5%] md:left-[8%] lg:left-[10%]"
          : "right-[2%] sm:right-[5%] md:right-[8%] lg:right-[10%]"
      } top-1/2 -translate-y-1/2 w-[280px] sm:w-[380px] md:w-[460px] lg:w-[500px] pointer-events-auto z-20 group`}
    >
      <div className="relative rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.9)] transition-all duration-500">
        <div className="relative h-56 sm:h-72 md:h-80 lg:h-96 w-full overflow-hidden">
          <Image
            src={item.image}
            alt={item.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-95 contrast-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />
          <div className="absolute bottom-4 left-5 right-5">
            <h3 className="font-[family-name:var(--font-serif)] text-base sm:text-xl md:text-2xl text-[#FFF5D6] font-normal leading-snug drop-shadow-md">
              {item.title}
            </h3>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function CompetitionMemoriesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  return (
    <section
      ref={sectionRef}
      className="relative z-30 w-full h-[350vh] bg-[#090604] text-[#FDFBF7]"
    >
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden z-10">
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_50%_50%,_var(--tw-gradient-stops))] from-[#E6C875]/10 via-transparent to-transparent" />

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-center px-6 relative z-10"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-[#E6C875] animate-pulse inline-block mb-4 shadow-[0_0_15px_#E6C875]" />
          <h2 className="font-[family-name:var(--font-serif)] text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-normal text-[#FFF5D6] tracking-wide drop-shadow-[0_0_40px_rgba(230,200,117,0.25)]">
            Unforgettable Memories
          </h2>
        </motion.div>

        <div className="absolute inset-0 pointer-events-none z-20">
          {MEMORIES.map((item) => (
            <FloatingCard key={item.id} item={item} scrollYProgress={scrollYProgress} />
          ))}
        </div>
      </div>
    </section>
  );
}
