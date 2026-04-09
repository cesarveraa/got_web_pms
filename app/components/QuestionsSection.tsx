export default function QuestionsSection() {
  return (
    <section className="section-padding bg-surface">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-dark mb-4">
            Las 3 Preguntas Fundamentales
          </h2>
          <div className="w-24 h-1 bg-amber-400 mx-auto rounded-full"></div>
          <p className="mt-6 text-lg text-muted max-w-2xl mx-auto">
            El Plan Maestro de Producción tiene como objetivo principal dar respuesta exacta a tres interrogantes críticos para la planta.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-10">
          <div className="group relative flex flex-col items-center text-center p-10 bg-white/5 backdrop-blur-sm rounded-3xl overflow-hidden cursor-pointer">
            <div className="absolute inset-0 bg-gradient-to-b from-blue-600 to-blue-900 opacity-90 transition-opacity duration-300 group-hover:opacity-100"></div>
            <div className="absolute inset-0 bg-[#0f172a] opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
            <div className="absolute -right-10 -top-10 w-32 h-32 bg-amber-400/20 rounded-full blur-2xl group-hover:bg-amber-400/40 transition-all duration-500"></div>
            
            <div className="relative z-10">
              <div className="w-20 h-20 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center mb-8 mx-auto border-2 border-white/20 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-xl">
                <span className="text-4xl font-extrabold text-amber-300 drop-shadow-md">1</span>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-white">¿Qué producir?</h3>
              <p className="text-blue-100/90 leading-relaxed group-hover:text-white transition-colors duration-300">
                Define los artículos o SKUs exactos que deben fabricarse, pasando de familias generales de productos a ítems específicos listos para la venta.
              </p>
            </div>
          </div>

          <div className="group relative flex flex-col items-center text-center p-10 bg-white/5 backdrop-blur-sm rounded-3xl overflow-hidden cursor-pointer lg:translate-y-6">
            <div className="absolute inset-0 bg-gradient-to-b from-blue-500 to-blue-800 opacity-90 transition-opacity duration-300 group-hover:opacity-100"></div>
            <div className="absolute inset-0 bg-[#0f172a] opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
            <div className="absolute -left-10 -bottom-10 w-32 h-32 bg-blue-300/20 rounded-full blur-2xl group-hover:bg-blue-300/40 transition-all duration-500"></div>

            <div className="relative z-10">
              <div className="w-20 h-20 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center mb-8 mx-auto border-2 border-white/20 group-hover:scale-110 group-hover:-rotate-6 transition-all duration-300 shadow-xl">
                <span className="text-4xl font-extrabold text-amber-300 drop-shadow-md">2</span>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-white">¿Cuánto producir?</h3>
              <p className="text-blue-100/90 leading-relaxed group-hover:text-white transition-colors duration-300">
                Determina las cantidades exactas a fabricar de cada artículo para satisfacer la demanda, considerando el inventario actual y las restricciones mecánicas.
              </p>
            </div>
          </div>

          <div className="group relative flex flex-col items-center text-center p-10 bg-white/5 backdrop-blur-sm rounded-3xl overflow-hidden cursor-pointer">
            <div className="absolute inset-0 bg-gradient-to-b from-cyan-600 to-blue-700 opacity-90 transition-opacity duration-300 group-hover:opacity-100"></div>
            <div className="absolute inset-0 bg-[#0f172a] opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
            <div className="absolute right-10 bottom-10 w-32 h-32 bg-teal-300/20 rounded-full blur-2xl group-hover:bg-teal-300/40 transition-all duration-500"></div>

            <div className="relative z-10">
              <div className="w-20 h-20 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center mb-8 mx-auto border-2 border-white/20 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-xl">
                <span className="text-4xl font-extrabold text-amber-300 drop-shadow-md">3</span>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-white">¿Cuándo producir?</h3>
              <p className="text-blue-100/90 leading-relaxed group-hover:text-white transition-colors duration-300">
                Establece el período específico (semana, día) en el que la producción debe estar terminada para cumplir con los plazos de entregas acordados.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
