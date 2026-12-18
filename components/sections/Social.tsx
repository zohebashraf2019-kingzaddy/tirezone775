'use client';

import { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { Facebook, Instagram } from '../ui/BrandIcons';
import { useLang } from '../LanguageProvider';
import { Reveal, SectionHead } from '../ui/Reveal';
import { Media } from './Services';
import { SITE } from '@/lib/site';

function Reel({ src, poster, className, label }: { src: string; poster: string; className?: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !reduce) el.play().catch(() => {});
        else el.pause();
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div className={`group relative overflow-hidden rounded-md border border-white/10 bg-black ${className}`}>
      <video ref={ref} src={src} poster={poster} muted={muted} loop playsInline preload="none" aria-label={label} className="h-full w-full object-cover" />
      <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/5" />
      <button
        type="button"
        onClick={() => {
          setMuted((m) => !m);
          ref.current?.play().catch(() => {});
        }}
        aria-label={muted ? 'Unmute video' : 'Mute video'}
        className="absolute bottom-3 right-3 grid h-11 w-11 place-items-center rounded-full bg-black/60 backdrop-blur transition hover:bg-red hover:text-black"
      >
        {muted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
      </button>
    </div>
  );
}

export default function Social() {
  const { t } = useLang();
  const s = t.social;
  const tiles = [
    { img: 'technician-install', tag: s.tags[0] },
    { img: 'eagle-wheels-kumho', tag: s.tags[1] },
    { img: 'f150-black-wheels', tag: s.tags[2] },
    { img: 'jeep-at-shop', tag: s.tags[3] },
  ];
  return (
    <section aria-labelledby="social-title" className="relative py-24 sm:py-32">
      <div className="wrap">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHead eyebrow={s.eyebrow} title={s.title} sub={s.sub} id="social-title" />
          <Reveal className="flex shrink-0 flex-wrap gap-3">
            <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="btn btn-red">
              <Instagram className="h-4 w-4" /> {s.follow}
            </a>
            <a href={SITE.facebook} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              <Facebook className="h-4 w-4" /> {s.fb}
            </a>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-12">
          <Reveal className="lg:col-span-4 lg:row-span-2">
            <Reel src="/media/shop-reel-vertical.mp4" poster="/media/shop-reel-vertical-poster.jpg" label="Tire Zone shop video" className="aspect-[9/16] max-h-[720px] w-full" />
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-8">
            <Reel src="/media/shop-reel-wide.mp4" poster="/media/shop-reel-wide-poster.jpg" label="Tire Zone promo video" className="aspect-video w-full" />
          </Reveal>
          <div className="grid grid-cols-2 gap-4 lg:col-span-8 lg:grid-cols-4">
            {tiles.map((x, i) => (
              <Reveal key={x.img} delay={0.1 + i * 0.05}>
                <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="group relative block aspect-square overflow-hidden rounded-md border border-white/10">
                  <Media img={x.img} alt={x.tag} className="h-full w-full transition duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 grid place-items-center bg-black/0 transition group-hover:bg-red/70">
                    <Instagram className="h-8 w-8 scale-50 opacity-0 transition group-hover:scale-100 group-hover:opacity-100" />
                  </div>
                  <span className="absolute bottom-2 left-2 rounded-full bg-black/70 px-2.5 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.1em] backdrop-blur">
                    {x.tag}
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
