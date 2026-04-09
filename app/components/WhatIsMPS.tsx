export default function WhatIsMPS() {
  return (
    <section id="que-es" className="section-padding bg-surface">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-dark mb-4">
            ¿Qué es el MPS?
          </h2>
          <div className="w-24 h-1 bg-amber-400 mx-auto rounded-full"></div>
          <p className="mt-6 text-lg text-muted max-w-2xl mx-auto">
            El Plan Maestro de Producción es una herramienta fundamental en la gestión de operaciones que conecta la estrategia empresarial con la ejecución diaria.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white/70 backdrop-blur-md p-8 rounded-3xl shadow-lg border border-slate-100 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-blue-200 text-primary flex items-center justify-center rounded-2xl mb-6 shadow-inner group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-primary-dark mb-3">Definición</h3>
            <p className="text-muted leading-relaxed">
              Es un documento que enumera todo lo que se va a producir, en qué cantidad y cuándo, traduciendo la planificación agregada en artículos específicos.
            </p>
            <div className="h-1 w-0 bg-blue-400 mt-6 transition-all duration-300 group-hover:w-full rounded-full"></div>
          </div>

          <div className="bg-white/70 backdrop-blur-md p-8 rounded-3xl shadow-lg border border-slate-100 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group">
            <div className="w-16 h-16 bg-gradient-to-br from-amber-100 to-amber-200 text-amber-600 flex items-center justify-center rounded-2xl mb-6 shadow-inner group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-300">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-primary-dark mb-3">Función Principal</h3>
            <p className="text-muted leading-relaxed">
              Asegurar que los recursos de producción estén disponibles en el momento exacto para satisfacer la demanda sin incurrir en excesos de inventario.
            </p>
            <div className="h-1 w-0 bg-amber-400 mt-6 transition-all duration-300 group-hover:w-full rounded-full"></div>
          </div>

          <div className="bg-white/70 backdrop-blur-md p-8 rounded-3xl shadow-lg border border-slate-100 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group">
            <div className="w-16 h-16 bg-gradient-to-br from-green-100 to-green-200 text-green-600 flex items-center justify-center rounded-2xl mb-6 shadow-inner group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-primary-dark mb-3">Ubicación Estratégica</h3>
            <p className="text-muted leading-relaxed">
              Actúa como un puente indispensable entre los pronósticos a medio plazo (plan agregado) y el control de planta a muy corto plazo (programación detallada).
            </p>
            <div className="h-1 w-0 bg-green-400 mt-6 transition-all duration-300 group-hover:w-full rounded-full"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
