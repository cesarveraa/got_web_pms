"use client";

export default function HeroSection() {
  return (
    <section id="hero" className="hero-gradient min-h-[85vh] flex items-center relative">
      {/* Floating decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 bg-white/5 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl animate-float delay-300" />
        <div className="absolute top-1/2 left-1/3 w-48 h-48 bg-amber-400/5 rounded-full blur-2xl animate-float delay-500" />
      </div>

      <div className="max-w-6xl mx-auto px-6 md:px-8 relative z-10 text-center">
        {/* Badge */}
        <div className="animate-fade-in-up mb-6">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-blue-100 text-sm font-medium">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
            Guía Educativa Interactiva
          </span>
        </div>

        {/* Title */}
        <h1 className="animate-fade-in-up delay-100 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight tracking-tight mb-6">
          Plan Maestro de{" "}
          <span className="relative">
            <span className="relative z-10 text-amber-300">Producción</span>
            <span className="absolute bottom-1 left-0 w-full h-3 bg-amber-400/20 rounded-full -skew-x-3" />
          </span>
          <br />
          <span className="text-blue-200 text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-semibold">(MPS)</span>
        </h1>

        {/* Subtitle */}
        <p className="animate-fade-in-up delay-200 text-lg md:text-xl text-blue-100/90 max-w-3xl mx-auto mb-10 leading-relaxed">
          Un enfoque estructurado para planificar{" "}
          <strong className="text-white font-semibold">qué producir</strong>,{" "}
          <strong className="text-white font-semibold">cuánto producir</strong> y{" "}
          <strong className="text-white font-semibold">cuándo producir</strong>.
          <br className="hidden md:block" />
          El puente entre la planificación agregada y la programación detallada.
        </p>

        {/* CTA Buttons */}
        <div className="animate-fade-in-up delay-300 flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#que-es"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-blue-900 font-semibold rounded-xl hover:bg-blue-50 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
          >
            Explorar el tema
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </a>
          <a
            href="#simulador"
            className="inline-flex items-center gap-2 px-8 py-4 bg-amber-400/90 text-blue-900 font-semibold rounded-xl hover:bg-amber-300 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5 backdrop-blur-sm"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
            Ir al Simulador
          </a>
        </div>

        {/* Bottom decorative indicator */}
        <div className="animate-fade-in delay-700 mt-16">
          <div className="flex flex-col items-center gap-2 text-blue-200/60">
            <span className="text-xs uppercase tracking-widest">Desplaza hacia abajo</span>
            <svg className="w-5 h-5 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
