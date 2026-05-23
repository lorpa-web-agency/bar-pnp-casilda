import React from "react";
import { Wine, Pizza, CircleDot, Tv, Wifi, MapPin, Clock, Phone, Instagram, Facebook, ArrowUpRight, MessageCircle } from "lucide-react";

const PHONES = ["+53 5299 3261", "+53 5204 5375"];
const WHATSAPP_NUMBER = "5352993261"; // +53 5299 3261 — sin signos para wa.me
const WHATSAPP_MSG = encodeURIComponent("¡Hola BAR P&P! Quisiera reservar una mesa.");
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MSG}`;
const MAPS_EMBED = "https://www.google.com/maps?q=Calle+Real+Casilda+Trinidad+Cuba&output=embed";
const HERO_BG = "https://customer-assets.emergentagent.com/job_9b70cb73-5a74-447f-aa31-4847c2e470d7/artifacts/i082ugb1_07.jpg";

const SERVICES = [
  {
    id: "drinks",
    icon: Wine,
    title: "Tragos",
    description: "Cócteles de autor, mojitos cubanos y una selección curada de rones y bebidas internacionales.",
  },
  {
    id: "food",
    icon: Pizza,
    title: "Tapas",
    description: "Croquetas, frituras, pizzas artesanales, papas fritas y jamón. Cocina honesta para acompañar la noche.",
  },
  {
    id: "billiards",
    icon: CircleDot,
    title: "Mesa de Billar",
    description: "Tirá un par de chicagos en nuestra mesa profesional. Torneos en vivo y partidas casuales.",
  },
  {
    id: "sports",
    icon: Tv,
    title: "Fútbol en Vivo",
    description: "Transmisión de las grandes ligas y partidos internacionales en pantalla grande.",
  },
  {
    id: "wifi",
    icon: Wifi,
    title: "Wi-Fi Libre",
    description: "Conexión gratuita para todos nuestros visitantes. Conectate y compartí el momento.",
  },
];

const GALLERY = [
  {
    url: "https://customer-assets.emergentagent.com/job_9b70cb73-5a74-447f-aa31-4847c2e470d7/artifacts/8upgk2qq_01.jpg",
    alt: "Viernes en BAR P&P — el cuerpo lo sabe",
    className: "md:col-span-3 md:row-span-2 aspect-[4/5] md:aspect-auto",
  },
  {
    url: "https://customer-assets.emergentagent.com/job_9b70cb73-5a74-447f-aa31-4847c2e470d7/artifacts/lgecgwnf_02.jpg",
    alt: "Gran Torneo Chicago — Billar en BAR P&P",
    className: "md:col-span-3 md:row-span-2 aspect-square md:aspect-auto",
  },
  {
    url: "https://customer-assets.emergentagent.com/job_9b70cb73-5a74-447f-aa31-4847c2e470d7/artifacts/4jfkq9oi_08.jpg",
    alt: "Viernes de Tapas — croquetas, frituras y más",
    className: "md:col-span-2 aspect-square",
  },
  {
    url: "https://customer-assets.emergentagent.com/job_9b70cb73-5a74-447f-aa31-4847c2e470d7/artifacts/2mmxrwpi_09.jpg",
    alt: "Cócteles en buena compañía",
    className: "md:col-span-2 aspect-square",
  },
  {
    url: "https://customer-assets.emergentagent.com/job_9b70cb73-5a74-447f-aa31-4847c2e470d7/artifacts/i082ugb1_07.jpg",
    alt: "Interior del bar — barra y ambiente",
    className: "md:col-span-2 aspect-square",
  },
];

/* ---------------- HEADER ---------------- */
const Header = () => (
  <header
    data-testid="site-header"
    className="fixed top-0 inset-x-0 z-50 backdrop-blur-xl bg-[#0A0A0B]/70 border-b border-white/5"
  >
    <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between h-20">
      <a href="#top" data-testid="brand-logo" className="flex items-baseline gap-2">
        <span className="font-serif-display text-2xl tracking-tight text-white">
          BAR <span className="text-[#D4AF37]">P&amp;P</span>
        </span>
        <span className="text-[10px] tracking-[0.3em] uppercase text-white/40 font-sans-body">Casilda</span>
      </a>

      <nav className="hidden md:flex items-center gap-10 text-sm font-sans-body text-white/70">
        <a href="#servicios" data-testid="nav-services" className="link-underline hover:text-white transition-colors">Servicios</a>
        <a href="#galeria" data-testid="nav-gallery" className="link-underline hover:text-white transition-colors">Galería</a>
        <a href="#visitanos" data-testid="nav-visit" className="link-underline hover:text-white transition-colors">Visitanos</a>
        <a href="#contacto" data-testid="nav-contact" className="link-underline hover:text-white transition-colors">Contacto</a>
      </nav>

      <a
        href={`tel:${PHONES[0].replace(/\s/g, "")}`}
        data-testid="header-call-btn"
        className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 bg-[#D4AF37] text-[#0A0A0B] text-xs uppercase tracking-[0.2em] font-semibold font-sans-body hover:bg-[#E6C247] transition-colors"
      >
        <Phone className="w-3.5 h-3.5" />
        Reservar
      </a>
    </div>
  </header>
);

/* ---------------- HERO ---------------- */
const Hero = () => (
  <section
    id="top"
    data-testid="hero-section"
    className="relative min-h-[100vh] flex items-end overflow-hidden grain"
  >
    <div className="absolute inset-0">
      <img
        src={HERO_BG}
        alt="Interior del Bar P&P Casilda"
        className="w-full h-full object-cover"
        loading="eager"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0B] via-[#0A0A0B]/80 to-[#0A0A0B]/40" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_0%,_rgba(10,10,11,0.6)_100%)]" />
    </div>

    <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 pb-24 md:pb-32 pt-32 w-full">
      <div className="flex items-center gap-3 mb-8 reveal" style={{ animationDelay: "0.1s" }}>
        <span className="w-2 h-2 bg-[#D4AF37] rounded-full pulse-dot" />
        <span data-testid="hero-overline" className="text-[11px] tracking-[0.4em] uppercase text-[#D4AF37] font-sans-body">
          Calle Real · Casilda · Trinidad · Cuba
        </span>
      </div>

      <h1
        data-testid="hero-title"
        className="font-serif-display text-[14vw] md:text-[8.5vw] leading-[0.92] tracking-tight text-white max-w-5xl reveal"
        style={{ animationDelay: "0.2s" }}
      >
        Una noche, <br className="hidden sm:block" />
        <em className="italic font-light text-white/90">un trago,</em> <br className="hidden sm:block" />
        toda una historia.
      </h1>

      <div className="mt-12 grid md:grid-cols-3 gap-10 md:gap-16 max-w-5xl reveal" style={{ animationDelay: "0.45s" }}>
        <p data-testid="hero-description" className="text-white/65 text-base md:text-lg leading-relaxed font-sans-body md:col-span-2">
          Desde 2018, BAR P&amp;P es el punto de encuentro de Casilda. Tragos bien hechos, tapas honestas,
          billar, fútbol en pantalla grande y la mejor compañía. Abierto todos los días desde las 6:00 PM.
        </p>

        <div className="flex flex-col gap-3">
          <a
            href="#visitanos"
            data-testid="hero-cta-primary"
            className="group inline-flex items-center justify-between px-6 py-4 bg-[#D4AF37] text-[#0A0A0B] text-xs uppercase tracking-[0.3em] font-semibold font-sans-body hover:bg-[#E6C247] transition-all hover:-translate-y-0.5"
          >
            Ver el lugar
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <a
            href="#contacto"
            data-testid="hero-cta-secondary"
            className="group inline-flex items-center justify-between px-6 py-4 border border-white/15 text-white text-xs uppercase tracking-[0.3em] font-semibold font-sans-body hover:border-white/40 transition-all"
          >
            Reservar mesa
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </div>
  </section>
);

/* ---------------- MARQUEE ---------------- */
const Marquee = () => {
  const items = ["Mojitos", "Croquetas", "Billar", "Fútbol en vivo", "Pizzas", "Frituras", "Ron Cubano", "Wi-Fi libre", "Jamón", "Tapas"];
  const repeated = [...items, ...items, ...items];
  return (
    <div data-testid="marquee-strip" className="border-y border-white/5 bg-[#0A0A0B] overflow-hidden py-6">
      <div className="flex marquee-track whitespace-nowrap will-change-transform">
        {repeated.map((it, i) => (
          <span key={i} className="font-serif-display italic text-3xl md:text-5xl text-white/70 mx-8 flex items-center gap-8">
            {it}
            <span className="text-[#D4AF37] not-italic">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
};

/* ---------------- SERVICES ---------------- */
const Services = () => (
  <section id="servicios" data-testid="services-section" className="bg-[#0A0A0B] py-28 md:py-40 relative">
    <div className="max-w-7xl mx-auto px-6 lg:px-10">
      <div className="grid md:grid-cols-12 gap-10 mb-20">
        <div className="md:col-span-4">
          <span className="text-[11px] tracking-[0.4em] uppercase text-[#D4AF37] font-sans-body">
            01 / Servicios
          </span>
        </div>
        <div className="md:col-span-8">
          <h2 className="font-serif-display text-5xl md:text-6xl lg:text-7xl leading-[1] tracking-tight text-white">
            Lo que <em className="italic font-light">servimos</em> bajo el neón.
          </h2>
          <p className="mt-6 text-white/55 font-sans-body text-base md:text-lg max-w-2xl">
            Cada visita es un ritual. Buena bebida, buena comida y un espacio pensado para que cada noche valga la pena.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5 border border-white/5">
        {SERVICES.map((s) => {
          const Icon = s.icon;
          return (
            <div
              key={s.id}
              data-testid={`service-${s.id}`}
              className="group bg-[#0A0A0B] p-10 md:p-12 hover:bg-[#121214] transition-all duration-500 relative"
            >
              <div className="flex items-start justify-between mb-12">
                <Icon className="w-7 h-7 text-[#D4AF37] transition-transform duration-500 group-hover:scale-110" strokeWidth={1.25} />
                <span className="font-serif-display italic text-white/20 text-lg">0{SERVICES.indexOf(s) + 1}</span>
              </div>
              <h3 className="font-serif-display text-3xl md:text-4xl text-white mb-3 tracking-tight">{s.title}</h3>
              <p className="text-white/55 font-sans-body text-sm leading-relaxed">{s.description}</p>
            </div>
          );
        })}
        <div className="bg-[#0A0A0B] p-10 md:p-12 flex flex-col justify-between">
          <div className="text-[#D4AF37] font-serif-display text-5xl leading-none">✦</div>
          <div>
            <p className="text-white/60 font-sans-body text-sm leading-relaxed">
              ¿Querés reservar mesa para un grupo o un torneo de billar?
            </p>
            <a
              href="#contacto"
              data-testid="services-cta"
              className="mt-4 inline-flex items-center gap-2 text-white text-xs uppercase tracking-[0.3em] font-semibold font-sans-body link-underline"
            >
              Llamanos
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
);

/* ---------------- GALLERY ---------------- */
const Gallery = () => (
  <section id="galeria" data-testid="gallery-section" className="bg-[#0A0A0B] py-28 md:py-40">
    <div className="max-w-7xl mx-auto px-6 lg:px-10">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16">
        <div>
          <span className="text-[11px] tracking-[0.4em] uppercase text-[#D4AF37] font-sans-body">
            02 / Galería
          </span>
          <h2 className="mt-4 font-serif-display text-5xl md:text-6xl lg:text-7xl leading-[1] tracking-tight text-white">
            Momentos del <em className="italic font-light">P&amp;P</em>.
          </h2>
        </div>
        <p className="text-white/55 font-sans-body text-base max-w-md">
          Brindis, tapas, partidas de billar y noches de fútbol. El alma de Casilda en imágenes.
        </p>
      </div>

      <div
        className="gallery-grid grid grid-cols-2 md:grid-cols-6 auto-rows-[160px] md:auto-rows-[200px] gap-3 md:gap-4"
      >
        {GALLERY.map((g, i) => (
          <figure
            key={i}
            data-testid={`gallery-item-${i}`}
            className={`gallery-item relative overflow-hidden bg-[#121214] ${g.className}`}
          >
            <img
              src={g.url}
              alt={g.alt}
              className="w-full h-full object-cover"
              loading="lazy"
            />
            <figcaption className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/80 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-500">
              <span className="text-white text-xs font-sans-body tracking-wide">{g.alt}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  </section>
);

/* ---------------- VISIT (Info) ---------------- */
const Visit = () => (
  <section id="visitanos" data-testid="visit-section" className="bg-[#0A0A0B] py-28 md:py-40 border-t border-white/5">
    <div className="max-w-7xl mx-auto px-6 lg:px-10 grid md:grid-cols-12 gap-12">
      <div className="md:col-span-7">
        <span className="text-[11px] tracking-[0.4em] uppercase text-[#D4AF37] font-sans-body">
          03 / Visitanos
        </span>
        <h2 className="mt-4 font-serif-display text-5xl md:text-7xl leading-[1] tracking-tight text-white">
          Te esperamos <br />
          <em className="italic font-light">cada noche</em>.
        </h2>

        <div className="mt-14 grid sm:grid-cols-2 gap-10">
          <div data-testid="info-hours" className="border-t border-white/10 pt-6">
            <div className="flex items-center gap-3 text-[#D4AF37]">
              <Clock className="w-4 h-4" strokeWidth={1.5} />
              <span className="text-[10px] tracking-[0.4em] uppercase font-sans-body">Horario</span>
            </div>
            <p className="mt-4 font-serif-display text-3xl md:text-4xl text-white leading-tight">
              Todos los días
            </p>
            <p className="font-serif-display italic text-2xl text-[#D4AF37]">desde 6:00 PM</p>
          </div>

          <div data-testid="info-location" className="border-t border-white/10 pt-6">
            <div className="flex items-center gap-3 text-[#D4AF37]">
              <MapPin className="w-4 h-4" strokeWidth={1.5} />
              <span className="text-[10px] tracking-[0.4em] uppercase font-sans-body">Ubicación</span>
            </div>
            <p className="mt-4 font-serif-display text-2xl md:text-3xl text-white leading-tight">
              Calle Real
            </p>
            <p className="font-sans-body text-white/60 text-sm mt-1">Casilda · Trinidad · Cuba</p>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Calle+Real+Casilda+Trinidad+Cuba"
              target="_blank"
              rel="noreferrer"
              data-testid="info-map-link"
              className="inline-flex items-center gap-2 mt-4 text-white text-xs uppercase tracking-[0.3em] font-semibold font-sans-body link-underline"
            >
              Ver en mapa
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      <div className="md:col-span-5">
        <div
          data-testid="visit-map"
          className="relative h-full min-h-[420px] overflow-hidden border border-white/10"
        >
          <iframe
            title="Mapa BAR P&P Casilda"
            src={MAPS_EMBED}
            className="absolute inset-0 w-full h-full grayscale contrast-110"
            style={{ border: 0, filter: "grayscale(1) invert(0.92) hue-rotate(180deg) contrast(0.85)" }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
          <div className="absolute top-0 inset-x-0 p-6 flex items-start justify-between bg-gradient-to-b from-[#0A0A0B]/90 to-transparent pointer-events-none">
            <span className="text-[10px] tracking-[0.4em] uppercase text-[#D4AF37] font-sans-body">
              Encontranos aquí
            </span>
            <span className="text-[10px] tracking-[0.4em] uppercase text-white/60 font-sans-body">
              Est. 2018
            </span>
          </div>
          <a
            href="https://www.google.com/maps/search/?api=1&query=Calle+Real+Casilda+Trinidad+Cuba"
            target="_blank"
            rel="noreferrer"
            data-testid="map-open-link"
            className="absolute bottom-4 right-4 inline-flex items-center gap-2 px-4 py-2.5 bg-[#D4AF37] text-[#0A0A0B] text-[10px] uppercase tracking-[0.3em] font-semibold font-sans-body hover:bg-[#E6C247] transition-colors"
          >
            Abrir en Maps
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  </section>
);

/* ---------------- CONTACT / FOOTER ---------------- */
const Footer = () => (
  <footer id="contacto" data-testid="footer-section" className="bg-[#0A0A0B] border-t border-white/5 pt-24 pb-12">
    <div className="max-w-7xl mx-auto px-6 lg:px-10">
      <span className="text-[11px] tracking-[0.4em] uppercase text-[#D4AF37] font-sans-body">
        04 / Contacto
      </span>

      <h2 className="mt-6 font-serif-display text-6xl md:text-8xl lg:text-9xl leading-[0.9] tracking-tight text-white">
        Brindemos <em className="italic font-light text-white/80">juntos</em>.
      </h2>

      <div className="mt-20 grid md:grid-cols-12 gap-10 pb-16 border-b border-white/10">
        <div className="md:col-span-5">
          <span className="text-[10px] tracking-[0.4em] uppercase text-white/40 font-sans-body">Llamanos</span>
          <div className="mt-4 space-y-2">
            {PHONES.map((p, i) => (
              <a
                key={i}
                href={`tel:${p.replace(/[^+\d]/g, "")}`}
                data-testid={`footer-phone-${i}`}
                className="block font-serif-display text-3xl md:text-4xl text-white hover:text-[#D4AF37] transition-colors"
              >
                {p}
              </a>
            ))}
          </div>
        </div>

        <div className="md:col-span-4">
          <span className="text-[10px] tracking-[0.4em] uppercase text-white/40 font-sans-body">Dirección</span>
          <p className="mt-4 font-serif-display text-2xl md:text-3xl text-white leading-tight">
            Calle Real, Casilda <br />Trinidad, Cuba
          </p>
        </div>

        <div className="md:col-span-3">
          <span className="text-[10px] tracking-[0.4em] uppercase text-white/40 font-sans-body">Síguenos</span>
          <div className="mt-4 flex flex-col gap-3">
            <a href="#" data-testid="social-instagram" className="inline-flex items-center gap-3 text-white hover:text-[#D4AF37] transition-colors font-sans-body text-sm">
              <Instagram className="w-4 h-4" strokeWidth={1.5} />
              Instagram
            </a>
            <a href="#" data-testid="social-facebook" className="inline-flex items-center gap-3 text-white hover:text-[#D4AF37] transition-colors font-sans-body text-sm">
              <Facebook className="w-4 h-4" strokeWidth={1.5} />
              Facebook
            </a>
          </div>
        </div>
      </div>

      <div className="mt-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div className="flex items-baseline gap-2">
          <span className="font-serif-display text-3xl tracking-tight text-white">
            BAR <span className="text-[#D4AF37]">P&amp;P</span>
          </span>
          <span className="text-[10px] tracking-[0.3em] uppercase text-white/40 font-sans-body">Est. 2018 · Casilda</span>
        </div>
        <p className="text-white/40 text-xs font-sans-body tracking-wide">
          © {new Date().getFullYear()} BAR P&amp;P Casilda. Todos los derechos reservados.
        </p>
      </div>
    </div>
  </footer>
);

/* ---------------- WHATSAPP FLOAT ---------------- */
const WhatsAppFloat = () => (
  <a
    href={WHATSAPP_URL}
    target="_blank"
    rel="noreferrer"
    data-testid="whatsapp-float"
    aria-label="Contactar por WhatsApp"
    className="fixed z-50 bottom-6 right-6 md:bottom-8 md:right-8 group"
  >
    <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-60 animate-ping" />
    <span className="relative flex items-center justify-center w-14 h-14 md:w-16 md:h-16 rounded-full bg-[#25D366] text-white shadow-[0_10px_40px_-10px_rgba(37,211,102,0.7)] hover:scale-110 transition-transform">
      <svg viewBox="0 0 32 32" className="w-7 h-7 md:w-8 md:h-8 fill-current" aria-hidden="true">
        <path d="M19.11 17.205c-.372 0-1.088 1.39-1.518 1.39a.63.63 0 0 1-.315-.1c-.802-.402-1.504-.817-2.163-1.4-.545-.484-1.09-1.078-1.4-1.73a.434.434 0 0 1-.073-.215c0-.33.99-.945.99-1.49 0-.143-.73-2.09-.832-2.335-.143-.372-.214-.487-.6-.487-.187 0-.36-.043-.53-.043-.302 0-.53.115-.746.315-.688.645-1.032 1.318-1.06 2.264v.114c-.015.99.472 1.977 1.017 2.78 1.23 1.82 2.506 3.41 4.554 4.34.616.287 2.035 1.46 2.95 1.46.45 0 1.5-.45 1.69-.59.18-.13.27-.34.27-.55l-.21-1.05c-.2-.18-.7-.4-1.13-.55zM16 6.43c-5.36 0-9.7 4.34-9.7 9.7 0 1.71.46 3.4 1.32 4.86l-1.4 5.1 5.22-1.37c1.4.78 3 1.18 4.6 1.18 5.36 0 9.7-4.34 9.7-9.7s-4.38-9.77-9.74-9.77zm0 17.65c-1.43 0-2.85-.38-4.1-1.1l-.3-.18-3.05.8.8-2.97-.2-.32a8.05 8.05 0 0 1-1.24-4.3c0-4.45 3.62-8.08 8.08-8.08 4.45 0 8.08 3.62 8.08 8.08.04 4.45-3.58 8.07-8.07 8.07z"/>
      </svg>
    </span>
    <span className="hidden md:block absolute right-full mr-3 top-1/2 -translate-y-1/2 whitespace-nowrap px-3 py-2 bg-[#0A0A0B] border border-white/10 text-white text-xs font-sans-body tracking-wide opacity-0 group-hover:opacity-100 transition-opacity">
      Reservá por WhatsApp
    </span>
  </a>
);

/* ---------------- PAGE ---------------- */
const Landing = () => {
  return (
    <div data-testid="landing-page" className="bg-[#0A0A0B] text-white min-h-screen">
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Services />
        <Gallery />
        <Visit />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
};

export default Landing;
