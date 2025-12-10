"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const wrapper = wrapperRef.current;
    if (!container || !wrapper) return;

    const items = gsap.utils.toArray<HTMLElement>(".scroll-item");
    const itemHeight = items[0]?.offsetHeight || 0;
    const totalHeight = itemHeight * data.length;
    const viewportHeight = container.offsetHeight;
    const centerOffset = (viewportHeight - totalHeight) / 2;

    let scrollPos = 0;

    const updatePositions = () => {
      items.forEach((item, i) => {
        const y =
          (((i * itemHeight + scrollPos) % totalHeight) + totalHeight) %
          totalHeight;
        const adjustedY = y > totalHeight - itemHeight ? y - totalHeight : y;
        gsap.set(item, { y: adjustedY + centerOffset });
      });
    };

    // Set initial positions
    updatePositions();

    // Scroll interaction
    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      scrollPos -= e.deltaY;
      updatePositions();
    };

    container.addEventListener("wheel", handleWheel, { passive: false });

    return () => {
      container.removeEventListener("wheel", handleWheel);
    };
  }, []);

  return (
    <main className="text-white h-screen overflow-hidden" ref={containerRef}>
      <div ref={wrapperRef} className="px-5 relative h-full w-full">
        {data.map((item, i) => (
          <h2
            key={i}
            className="scroll-item font-bold text-nowrap uppercase text-[4vw] leading-none absolute w-full"
          >
            {item.title}
          </h2>
        ))}
      </div>
    </main>
  );
}

const data = [
  {
    title: "Marcus Chen",
    slug: "marcus-chen",
    image1: "/img/nicolas-mariotti/img-1.png",
    image2: "/img/nicolas-mariotti/img-2.png",
  },
  {
    title: "Sofia Rodriguez",
    slug: "sofia-rodriguez",
    image1: "/img/pablo-stanley/img-1.png",
    image2: "/img/pablo-stanley/img-2.png",
  },
  {
    title: "Liam O'Connor",
    slug: "liam-oconnor",
    image1: "/img/nicolas-mariotti/img-1.png",
    image2: "/img/nicolas-mariotti/img-2.png",
  },
  {
    title: "Yuki Tanaka",
    slug: "yuki-tanaka",
    image1: "/img/pablo-stanley/img-1.png",
    image2: "/img/pablo-stanley/img-2.png",
  },
  {
    title: "Elena Petrov",
    slug: "elena-petrov",
    image1: "/img/nicolas-mariotti/img-1.png",
    image2: "/img/nicolas-mariotti/img-2.png",
  },
  {
    title: "Amir Hassan",
    slug: "amir-hassan",
    image1: "/img/pablo-stanley/img-1.png",
    image2: "/img/pablo-stanley/img-2.png",
  },
  {
    title: "Freya Lindqvist",
    slug: "freya-lindqvist",
    image1: "/img/nicolas-mariotti/img-1.png",
    image2: "/img/nicolas-mariotti/img-2.png",
  },
  {
    title: "Rafael Santos",
    slug: "rafael-santos",
    image1: "/img/pablo-stanley/img-1.png",
    image2: "/img/pablo-stanley/img-2.png",
  },
  {
    title: "Zara Okonkwo",
    slug: "zara-okonkwo",
    image1: "/img/nicolas-mariotti/img-1.png",
    image2: "/img/nicolas-mariotti/img-2.png",
  },
  {
    title: "Theo Berger",
    slug: "theo-berger",
    image1: "/img/pablo-stanley/img-1.png",
    image2: "/img/pablo-stanley/img-2.png",
  },
];
