import { useEffect, useRef, useState } from "react";
import { Element } from "react-scroll";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

const mobileDesignVideos = Array.from({ length: 8 }, (_, index) => ({
  src: `${process.env.PUBLIC_URL}/video-${index + 1}.mp4`,
  title: `Mobile design ${index + 1}`
}));

function MobileDesignShowcase(): JSX.Element {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.35 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isInView) {
      void video.play().catch(() => undefined);
    } else {
      video.pause();
    }
  }, [activeIndex, isInView]);

  const showVideo = (index: number): void => {
    videoRef.current?.pause();
    setActiveIndex(index);
  };

  const activeVideo = mobileDesignVideos[activeIndex];

  return (
    <Element name="mobile-designs">
      <section ref={sectionRef} aria-labelledby="mobile-designs-heading">
        <div className="app-container section-space">
          <p className="eyebrow">Mobile Design Showcase</p>
          <div className="mt-3">
            <div>
              <h3 id="mobile-designs-heading" className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Interfaces made for mobile
              </h3>
              <p className="mt-3 max-w-2xl text-slate-300">
                A few walkthroughs of mobile experiences I have designed and built.
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-center gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:flex-row sm:justify-center sm:gap-10 sm:p-8">
            <div className="w-full max-w-[280px] overflow-hidden rounded-[2rem] border border-white/15 bg-black p-2 shadow-2xl shadow-black/40">
              <video
                ref={videoRef}
                key={activeVideo.src}
                src={activeVideo.src}
                aria-label={activeVideo.title}
                className="aspect-[9/19] w-full rounded-[1.5rem] bg-slate-900 object-contain"
                controls
                muted
                playsInline
                preload="metadata"
              />
            </div>
            <div className="max-w-sm text-center sm:text-left">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-300">Design walkthrough</p>
              <h4 className="mt-3 text-2xl font-semibold text-white">{activeVideo.title}</h4>
              <p className="mt-3 leading-7 text-slate-300">
                Watch the screens and interactions in this mobile design. Use the arrows to browse the other walkthroughs.
              </p>
              <div className="mt-5 flex items-center justify-center gap-3 sm:justify-start">
                <span className="mr-1 text-sm tabular-nums text-slate-400" aria-live="polite">
                  {String(activeIndex + 1).padStart(2, "0")} <span className="text-slate-600">/</span> {String(mobileDesignVideos.length).padStart(2, "0")}
                </span>
                <button
                  type="button"
                  onClick={() => showVideo(Math.max(0, activeIndex - 1))}
                  disabled={activeIndex === 0}
                  aria-label="Show previous mobile design"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white transition hover:border-cyan-300 hover:text-cyan-200 disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <FaArrowLeft aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => showVideo(Math.min(mobileDesignVideos.length - 1, activeIndex + 1))}
                  disabled={activeIndex === mobileDesignVideos.length - 1}
                  aria-label="Show next mobile design"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-cyan-300/50 bg-cyan-400 text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <FaArrowRight aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Element>
  );
}

export default MobileDesignShowcase;
