import { useEffect, useRef, useState } from "react";
import { Facebook, Instagram } from "lucide-react";
import hero from "@/assets/hero.jpg";
import plants from "@/assets/plants.jpg";
import plantsWide from "@/assets/plants-wide.jpg";
import trees from "@/assets/trees.jpg";
import treesWide from "@/assets/trees-wide.jpg";
import garden from "@/assets/garden.jpg";
import gardenWide from "@/assets/garden-wide.jpg";
import logo from "@/assets/plon-logo-white.png";

const Section = ({
  img,
  imgWide,
  label,
}: {
  img: string;
  imgWide: string;
  label: string;
}) => (
  <section className="relative h-screen w-full overflow-hidden">
    {/* Sharp portrait crop for phones — no upscaling needed */}
    <img
      src={img}
      alt={label}
      loading="lazy"
      decoding="async"
      className="absolute inset-0 block h-full w-full object-cover md:hidden"
    />
    {/* Sharp 16:9 crop for tablets/desktops — no upscaling needed */}
    <img
      src={imgWide}
      alt={label}
      loading="lazy"
      decoding="async"
      className="absolute inset-0 hidden h-full w-full object-cover md:block"
    />
    <div className="absolute inset-0 bg-black/20" />
    <h2 className="display absolute bottom-10 left-6 md:bottom-16 md:left-16 text-3xl md:text-5xl text-white tracking-wide">
      {label}
    </h2>
  </section>
);

const Index = () => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const el = wrapperRef.current;
      if (!el) return;
      const vh = window.innerHeight;
      // wrapper is 2x viewport tall; first viewport-height of scroll = pinned crossfade
      const start = el.offsetTop;
      const p = Math.min(1, Math.max(0, (window.scrollY - start) / vh));
      setProgress(p);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  // Title is fully visible, then fades out completely; only once it's gone does the logo fade in.
  const TITLE_FADE_END = 0.42; // title reaches opacity 0 here
  const LOGO_FADE_START = 0.42; // logo starts fading in only after title is fully gone
  const LOGO_FADE_END = 0.85;

  const titleOpacity = Math.min(1, Math.max(0, 1 - progress / TITLE_FADE_END));
  const titleTranslate = -progress * 16;

  const logoOpacity = Math.min(
    1,
    Math.max(0, (progress - LOGO_FADE_START) / (LOGO_FADE_END - LOGO_FADE_START))
  );
  const logoScale = 0.92 + logoOpacity * 0.08;

  return (
    <main className="bg-background text-foreground">
      {/* HERO (pinned for one extra viewport height while logo/title crossfade) */}
      <div ref={wrapperRef} className="relative h-[200vh] w-full">
        <section className="sticky top-0 h-screen w-full overflow-hidden">
          <img
            src={hero}
            alt="PLON oranżeria"
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
            style={{ imageRendering: "auto" }}
          />
          <div className="absolute inset-0 bg-black/15" />
          <div className="relative z-10 flex h-full flex-col items-center justify-center text-white">
            <div className="relative flex h-16 md:h-20 items-center justify-center">
              <h1
                className="display absolute text-4xl md:text-6xl tracking-[0.3em]"
                style={{
                  opacity: titleOpacity,
                  transform: `translateY(${titleTranslate}px)`,
                }}
              >
                PLON
              </h1>
              <img
                src={logo}
                alt="PLON Centrum ogrodnicze"
                className="absolute h-14 md:h-16 w-auto"
                style={{
                  opacity: logoOpacity,
                  transform: `scale(${logoScale})`,
                }}
              />
            </div>
            <a
              href="#kontakt"
              className="mt-10 border border-white/70 px-6 py-2 text-xs uppercase tracking-[0.25em] transition hover:bg-white hover:text-foreground"
              style={{ opacity: Math.max(0.6, progress) }}
            >
              Kontakt
            </a>
          </div>
        </section>
      </div>

      {/* O SKLEPIE */}
      <section className="w-full bg-background px-6 py-16 md:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="display text-2xl md:text-4xl tracking-[0.15em]">O nas</h2>
          <p className="mt-6 text-sm md:text-base leading-relaxed text-muted-foreground">
            PLON Centrum Ogrodnicze to miejsce stworzone dla wszystkich, którzy kochają rośliny i naturę.
            Znajdziesz u nas szeroki wybór drzew, krzewów, kwiatów oraz akcesoriów ogrodowych najwyższej
            jakości. Łączymy wieloletnie doświadczenie z indywidualnym podejściem do każdego klienta —
            doradzimy, pomożemy wybrać i zadbamy o to, by Twój ogród zakwitł pełnym blaskiem.
          </p>
        </div>
      </section>

      <Section img={plants} imgWide={plantsWide} label="Rośliny" />
      <Section img={trees} imgWide={treesWide} label="Drzewa i krzewy" />
      <Section img={garden} imgWide={gardenWide} label="Ogród" />

      {/* WIĘCEJ OD NAS */}
      <section className="w-full bg-background px-6 py-16 md:py-24">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <h2 className="display text-2xl md:text-4xl tracking-[0.15em]">Więcej od nas</h2>
          <p className="mt-4 text-sm md:text-base text-muted-foreground">
            Zobacz więcej zdjęć, nowości i porad ogrodniczych na naszych social mediach.
          </p>
          <div className="mt-8 flex items-center gap-6">
            <a
              href="https://www.facebook.com/plonkoszalin/?locale=pl_PL"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="PLON Centrum Ogrodnicze na Facebooku"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-foreground/20 text-foreground transition hover:border-primary hover:text-primary"
            >
              <Facebook className="h-5 w-5" />
            </a>
            <a
              href="https://www.instagram.com/plon_centrum_ogrodnicze/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="PLON Centrum Ogrodnicze na Instagramie"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-foreground/20 text-foreground transition hover:border-primary hover:text-primary"
            >
              <Instagram className="h-5 w-5" />
            </a>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="kontakt" className="min-h-screen w-full grid md:grid-cols-2">
        <div className="flex flex-col justify-center px-8 py-20 md:px-20">
          <h2 className="display text-3xl md:text-5xl tracking-[0.25em]">PLON</h2>
          <div className="mt-10 space-y-3 text-sm md:text-base text-muted-foreground">
            <p>4 Marca 32</p>
            <p>75-708 Koszalin</p>
          </div>
          <div className="mt-8 space-y-2 text-sm md:text-base">
            <p>
              <a href="tel:+48511156925" className="hover:text-primary transition">+48 511 156 925</a>
            </p>
            <p>
              <a href="mailto:biuro@plon.koszalin.pl" className="hover:text-primary transition">
                biuro@plon.koszalin.pl
              </a>
            </p>
          </div>
        </div>
        <div className="min-h-[50vh] md:min-h-screen">
          <iframe
            title="Mapa PLON Koszalin"
            src="https://www.google.com/maps?q=4%20Marca%2032,%2075-708%20Koszalin&output=embed"
            className="h-full w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </main>
  );
};

export default Index;
