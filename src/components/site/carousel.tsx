"use client";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function Carousel({ slides, auto = 7000, light = false }: { slides: React.ReactNode[]; auto?: number; light?: boolean }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = slides.length;
  useEffect(() => {
    if (paused || !auto) return;
    const t = setInterval(() => setI((v) => (v + 1) % n), auto);
    return () => clearInterval(t);
  }, [paused, auto, n]);
  return (
    <div className={`wrap ${light ? "text-white" : ""}`} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="flex items-center gap-2 md:gap-8">
        <button aria-label="Previous" className="shrink-0 p-1" onClick={() => setI((i + n - 1) % n)}><ChevronLeft /></button>
        <div className="grid flex-1">
          {slides.map((s, k) => <div key={k} className={`col-start-1 row-start-1 flex flex-col justify-center transition-opacity duration-500 ${k === i ? "opacity-100" : "invisible opacity-0"}`}>{s}</div>)}
        </div>
        <button aria-label="Next" className="shrink-0 p-1" onClick={() => setI((i + 1) % n)}><ChevronRight /></button>
      </div>
      <div className="mt-10 flex justify-center gap-4">
        {slides.map((_, k) => <button key={k} aria-label={`Slide ${k + 1}`} onClick={() => setI(k)} className={`size-2 rounded-full bg-current ${k === i ? "opacity-100" : "opacity-40"}`} />)}
      </div>
    </div>
  );
}
