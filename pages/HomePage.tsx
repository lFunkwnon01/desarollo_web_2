
import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { MOCK_NEWS, MOCK_EVENTS, MOCK_PARTNERS, MOCK_MEMBERSHIPS } from '../mockData';
import Modal from '../components/Modal';

const HomePage: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showAllNews, setShowAllNews] = useState(false);
  const [showAllEvents, setShowAllEvents] = useState(false);
  const [hasAnimated, setHasAnimated] = useState(false);
  const statsRef = useRef<HTMLDivElement>(null);
  const [counters, setCounters] = useState({ socios: 0, representantes: 0, eventos: 0 });
  const slides = [
    {
      title: "Únete a la red empresarial BPCC",
      desc: "Connect with the most influential business network in Peru and the UK.",
      cta: "SER SOCIO / JOIN NOW",
      img: "https://picsum.photos/seed/biz1/1920/1080",
      link: "/membresia"
    },
    {
      title: "Próximo Business After Hours",
      desc: "Networking de alto nivel en la Residencia del Embajador Británico.",
      cta: "REGISTRARSE / REGISTER",
      img: "https://picsum.photos/seed/residence/1920/1080",
      link: "/noticias-eventos/calendario"
    },
    {
      title: "Economic Report Q4",
      desc: "Análisis exclusivo del crecimiento regional y proyecciones 2024.",
      cta: "LEER REPORTE / READ NOW",
      img: "https://picsum.photos/seed/stats/1920/1080",
      link: "/investigacion/economic-report"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => setCurrentSlide((s) => (s + 1) % slides.length), 8000);
    return () => clearInterval(timer);
  }, [currentSlide]); // Reset timer when slide changes

  const nextSlide = () => {
    setCurrentSlide((s) => (s + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((s) => (s - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  // Animated counters for statistics
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          // Animate counters
          const duration = 2000;
          const steps = 60;
          const stepDuration = duration / steps;

          const targets = { socios: 350, representantes: 1200, eventos: 80 };
          let currentStep = 0;

          const timer = setInterval(() => {
            currentStep++;
            const progress = currentStep / steps;
            const easeOutQuad = 1 - Math.pow(1 - progress, 3);

            setCounters({
              socios: Math.floor(targets.socios * easeOutQuad),
              representantes: Math.floor(targets.representantes * easeOutQuad),
              eventos: Math.floor(targets.eventos * easeOutQuad),
            });

            if (currentStep >= steps) {
              setCounters(targets);
              clearInterval(timer);
            }
          }, stepDuration);
        }
      },
      { threshold: 0.3 }
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated]);

  return (
    <div>
      {/* Hero Slide Deck */}
      <section className="relative h-[85vh] bg-navy-900 overflow-hidden">
        {slides.map((slide, i) => (
          <div key={i} className={`absolute inset-0 transition-opacity duration-1000 flex flex-col items-center justify-center text-center px-6 ${i === currentSlide ? 'opacity-100' : 'opacity-0'}`}>
            <div className="absolute inset-0 opacity-30">
              <img className="w-full h-full object-cover" src={slide.img} alt={slide.title} />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent"></div>
            <div className="relative z-10 max-w-5xl space-y-6">
              <span className="inline-block px-4 py-1 border border-white/20 text-white text-[11px] font-bold uppercase tracking-[0.4em] backdrop-blur-sm">BritCham Peru Hub</span>
              <h1 className="font-serif text-5xl md:text-8xl text-white font-bold leading-none italic">{slide.title}</h1>
              <p className="text-white/80 text-xl md:text-2xl font-light max-w-2xl mx-auto">{slide.desc}</p>
              <div className="pt-8">
                <Link to={slide.link} className="bg-accent text-white px-12 py-5 rounded-sm font-bold text-xs tracking-widest hover:brightness-110 transition-all shadow-2xl inline-block uppercase">
                  {slide.cta}
                </Link>
              </div>
            </div>
          </div>
        ))}

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 md:w-14 md:h-14 bg-white/10 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all group"
          aria-label="Previous slide"
        >
          <svg className="w-6 h-6 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 md:w-14 md:h-14 bg-white/10 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all group"
          aria-label="Next slide"
        >
          <svg className="w-6 h-6 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-4 z-20">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => goToSlide(i)}
              className={`h-1 transition-all hover:bg-white/60 ${i === currentSlide ? 'w-12 bg-white' : 'w-12 bg-white/20'}`}
              aria-label={`Go to slide ${i + 1}`}
            >
            </button>
          ))}
        </div>
      </section>

      {/* Impact & KPIs Section */}
      <section ref={statsRef} className="py-20 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-10">
          <div className={`grid grid-cols-1 md:grid-cols-4 gap-12 items-center transition-all duration-1000 ${hasAnimated ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="md:col-span-1 space-y-2">
              <h2 className="font-serif text-3xl font-bold text-primary italic leading-tight">Impacto<br />BritCham</h2>
              <div className="w-12 h-1 bg-accent"></div>
            </div>
            <div className="flex flex-col group cursor-default">
              <span className="text-5xl font-bold text-primary transition-transform group-hover:scale-110 duration-300">{counters.socios}+</span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mt-2">Socios Corporativos</span>
            </div>
            <div className="flex flex-col group cursor-default">
              <span className="text-5xl font-bold text-primary transition-transform group-hover:scale-110 duration-300">{counters.representantes.toLocaleString()}+</span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mt-2">Representantes de Red</span>
            </div>
            <div className="flex flex-col group cursor-default">
              <span className="text-5xl font-bold text-primary transition-transform group-hover:scale-110 duration-300">{counters.eventos}+</span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mt-2">Eventos Anuales</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Editorial (News & Events) */}
      <section className="py-24 max-w-7xl mx-auto px-10">
        <div className="flex items-end justify-between border-b pb-8 mb-12">
          <h2 className="text-4xl font-serif font-bold italic text-primary">Inteligencia y Actualidad</h2>
          <button
            onClick={() => setShowAllNews(true)}
            className="text-primary font-bold text-xs tracking-widest uppercase hover:text-accent transition-colors cursor-pointer"
          >
            VER TODO / VIEW ALL
          </button>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Primary Featured News */}
          <div className="lg:col-span-8 group cursor-pointer">
            {MOCK_NEWS.filter(n => n.isExclusive).slice(0, 1).map(news => (
              <div key={news.id} className="space-y-6">
                <div className="aspect-[16/9] rounded-2xl overflow-hidden shadow-2xl relative">
                  <img src={news.imageUrl} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" alt={news.title} />
                  <div className="absolute top-6 left-6 bg-accent text-white text-[10px] font-bold px-4 py-1.5 rounded-sm uppercase tracking-widest">EXCLUSIVO</div>
                </div>
                <div className="space-y-2">
                  <span className="text-primary font-bold text-xs uppercase tracking-[0.2em]">{news.category}</span>
                  <h3 className="text-4xl font-serif font-bold group-hover:text-primary transition-colors leading-tight italic">{news.title}</h3>
                  <p className="text-gray-500 text-lg line-clamp-2 leading-relaxed">{news.excerpt}</p>
                </div>
              </div>
            ))}
          </div>
          {/* Sidebar: Upcoming Events */}
          <div className="lg:col-span-4 space-y-10">
            <h4 className="font-serif text-xl font-bold text-primary border-b border-gray-100 pb-4">Próximos Eventos</h4>
            <div className="space-y-8">
              {MOCK_EVENTS.map(event => (
                <div key={event.id} className="flex gap-6 group cursor-pointer">
                  <div className="flex flex-col items-center justify-center w-14 h-14 bg-primary/5 rounded border-l-2 border-primary text-primary shrink-0">
                    <span className="text-xl font-bold leading-none">{event.day}</span>
                    <span className="text-[9px] font-bold uppercase">{event.month}</span>
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[9px] font-bold uppercase text-gray-400 tracking-widest">{event.type}</span>
                    <h5 className="font-bold text-sm leading-tight group-hover:text-primary transition-colors">{event.title}</h5>
                    <span className="text-[11px] text-gray-400">{event.location}</span>
                  </div>
                </div>
              ))}
            </div>
            <button
              onClick={() => setShowAllEvents(true)}
              className="w-full py-4 border-2 border-primary text-primary font-bold text-[10px] tracking-[0.2em] uppercase hover:bg-primary hover:text-white transition-all"
            >
              CALENDARIO COMPLETO
            </button>
          </div>
        </div>
      </section>

      {/* Modal: All News */}
      <Modal isOpen={showAllNews} onClose={() => setShowAllNews(false)} title="Todas las Noticias" maxWidth="6xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {MOCK_NEWS.map(news => (
            <div key={news.id} className="group cursor-pointer">
              <div className="aspect-[16/9] rounded-xl overflow-hidden shadow-lg mb-4 relative">
                <img src={news.imageUrl} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt={news.title} />
                {news.isExclusive && (
                  <div className="absolute top-3 left-3 bg-accent text-white text-[9px] font-bold px-3 py-1 rounded-sm uppercase tracking-widest">EXCLUSIVO</div>
                )}
              </div>
              <span className="text-primary font-bold text-[10px] uppercase tracking-wider">{news.category}</span>
              <h3 className="text-xl font-serif font-bold mt-2 mb-2 group-hover:text-primary transition-colors leading-tight">{news.title}</h3>
              <p className="text-gray-500 text-sm line-clamp-3">{news.excerpt}</p>
              <span className="text-xs text-gray-400 mt-2 block">{news.date}</span>
            </div>
          ))}
        </div>
      </Modal>

      {/* Modal: All Events */}
      <Modal isOpen={showAllEvents} onClose={() => setShowAllEvents(false)} title="Calendario Completo de Eventos" maxWidth="4xl">
        <div className="space-y-6">
          {MOCK_EVENTS.map(event => (
            <div key={event.id} className="flex gap-6 p-6 rounded-xl border border-gray-100 hover:border-primary/30 hover:shadow-lg transition-all group cursor-pointer">
              <div className="flex flex-col items-center justify-center w-20 h-20 bg-primary/5 rounded-lg border-l-4 border-primary text-primary shrink-0">
                <span className="text-3xl font-bold leading-none">{event.day}</span>
                <span className="text-xs font-bold uppercase mt-1">{event.month}</span>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-[10px] font-bold uppercase text-white bg-primary px-3 py-1 rounded-full tracking-wider">{event.type}</span>
                  <span className="text-xs text-gray-400">{event.time}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-800 group-hover:text-primary transition-colors mb-2">{event.title}</h3>
                <p className="text-gray-600 text-sm mb-3">{event.description}</p>
                <div className="flex items-center gap-2 text-gray-400 text-xs">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  {event.location}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Modal>

      {/* Business Opportunities */}
      <section className="py-24 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-10 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-8">
            <span className="text-accent font-bold text-[11px] uppercase tracking-widest">Business Opportunities</span>
            <h2 className="text-5xl font-serif font-bold text-primary italic leading-tight">Conectando Excelencia Británica con Ambición Peruana</h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              Nuestra misión es actuar como el puente definitivo para empresas que buscan expandir sus horizontes entre el Perú y el Reino Unido, ofreciendo inteligencia comercial y networking estratégico.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded shadow-sm border-l-4 border-primary">
                <h4 className="font-bold text-sm text-primary uppercase mb-2">Empresas UK</h4>
                <p className="text-xs text-gray-500">Apoyo integral para encontrar distribuidores y agentes estratégicos en Perú.</p>
              </div>
              <div className="bg-white p-6 rounded shadow-sm border-l-4 border-accent">
                <h4 className="font-bold text-sm text-accent uppercase mb-2">Empresas Peru</h4>
                <p className="text-xs text-gray-500">Misiones comerciales y acceso directo al mercado del Reino Unido.</p>
              </div>
            </div>
            <button className="bg-primary text-white px-10 py-4 rounded font-bold text-xs tracking-widest uppercase hover:bg-navy-800 transition-all shadow-xl">CONTACTAR AHORA</button>
          </div>
          <div className="relative">
            <div className="aspect-square bg-navy-900 rounded-3xl overflow-hidden shadow-2xl">
              <img src="https://picsum.photos/seed/bridge/800/800" className="w-full h-full object-cover opacity-80" alt="Bridge" />
            </div>
            <div className="absolute -bottom-10 -left-10 bg-white p-8 rounded-2xl shadow-2xl border border-gray-100 hidden md:block">
              <p className="font-serif text-2xl font-bold text-primary italic">"Connecting markets for 80+ years"</p>
            </div>
          </div>
        </div>
      </section>

      {/* Partners Highlight (Premium Plus) */}
      <section className="py-20 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-10">
          <p className="text-center text-[10px] font-bold text-gray-400 uppercase tracking-[0.3em] mb-12">Socios Premium Plus</p>
          <div className="relative">
            <div className="partner-scroll-container">
              <div className="partner-scroll-content">
                {/* First set of logos */}
                {MOCK_PARTNERS.map(partner => (
                  <img key={partner.id} src={partner.logoUrl} className="h-16 md:h-20 w-auto object-contain mx-8 md:mx-12" alt={partner.name} />
                ))}
                {/* Duplicate set for seamless loop */}
                {MOCK_PARTNERS.map(partner => (
                  <img key={`${partner.id}-dup`} src={partner.logoUrl} className="h-16 md:h-20 w-auto object-contain mx-8 md:mx-12" alt={partner.name} />
                ))}
              </div>
            </div>
          </div>
        </div>

        <style>{`
          .partner-scroll-container {
            display: flex;
            overflow: hidden;
            user-select: none;
          }
          
          .partner-scroll-content {
            display: flex;
            animation: scroll-left 30s linear infinite;
            will-change: transform;
          }
          
          .partner-scroll-content:hover {
            animation-play-state: paused;
          }
          
          @keyframes scroll-left {
            0% {
              transform: translateX(0);
            }
            100% {
              transform: translateX(-50%);
            }
          }
        `}</style>
      </section>
    </div>
  );
};

export default HomePage;
