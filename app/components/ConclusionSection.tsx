export default function ConclusionSection() {
  return (
    <section className="py-16 md:py-24 bg-primary-dark text-white text-center relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 pointer-events-none grid-pattern"></div>
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <svg className="w-12 h-12 text-amber-400 mx-auto mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
        </svg>
        <h2 className="text-3xl font-bold mb-6">Conclusión</h2>
        <p className="text-xl md:text-2xl leading-relaxed text-blue-100 font-light">
          "El <strong className="text-white font-semibold">MPS</strong> conecta la planeación agregada con la ejecución detallada y permite traducir la demanda y la capacidad en decisiones concretas de producción por artículo y período."
        </p>
      </div>
    </section>
  );
}
