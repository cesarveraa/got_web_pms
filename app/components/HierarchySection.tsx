export default function HierarchySection() {
  return (
    <section className="section-padding bg-surface-alt relative overflow-hidden">
      <div className="grid-pattern absolute inset-0 opacity-50 pointer-events-none"></div>
      
      <div className="max-w-5xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-dark mb-4">
            Jerarquía de la Planeación
          </h2>
          <div className="w-24 h-1 bg-amber-400 mx-auto rounded-full"></div>
          <p className="mt-6 text-lg text-muted max-w-2xl mx-auto">
            El MPS no existe en el vacío. Forma parte de un proceso jerárquico que va desde proyecciones globales hasta acciones específicas.
          </p>
        </div>

        <div className="relative">
          {/* Main vertical line for desktop */}
          <div className="hidden md:block absolute left-1/2 top-4 bottom-4 w-1 bg-blue-200 transform -translate-x-1/2 rounded-full"></div>

          <div className="space-y-12">
            {/* Step 1 */}
            <div className="relative flex flex-col md:flex-row items-center justify-between group">
              <div className="md:w-5/12 mb-6 md:mb-0 text-center md:text-right">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-border group-hover:border-primary-light group-hover:shadow-md transition-all">
                  <h3 className="text-lg font-bold text-primary-dark mb-2">Pronóstico de Demanda Agregada</h3>
                  <p className="text-sm text-muted">Estimación general de ventas esperadas por familias de productos a largo plazo.</p>
                </div>
              </div>
              <div className="absolute left-1/2 transform -translate-x-1/2 flex items-center justify-center w-12 h-12 bg-white rounded-full border-4 border-blue-200 z-10 group-hover:border-primary-light group-hover:scale-110 transition-all font-bold text-primary">
                1
              </div>
              <div className="md:w-5/12 hidden md:block"></div>
            </div>

            {/* Step 2 */}
            <div className="relative flex flex-col md:flex-row items-center justify-between group">
              <div className="md:w-5/12 hidden md:block"></div>
              <div className="absolute left-1/2 transform -translate-x-1/2 flex items-center justify-center w-12 h-12 bg-white rounded-full border-4 border-blue-200 z-10 group-hover:border-primary-light group-hover:scale-110 transition-all font-bold text-primary">
                2
              </div>
              <div className="md:w-5/12 w-full mt-12 md:mt-0 text-center md:text-left">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-border group-hover:border-primary-light group-hover:shadow-md transition-all">
                  <h3 className="text-lg font-bold text-primary-dark mb-2">Plan de Producción Agregada</h3>
                  <p className="text-sm text-muted">Niveles generales de producción, capacidad e inventarios para el mediano plazo.</p>
                </div>
              </div>
            </div>

            {/* Step 3 (MPS) */}
            <div className="relative flex flex-col md:flex-row items-center justify-between group">
              <div className="md:w-5/12 mb-6 md:mb-0 text-center md:text-right">
                <div className="bg-blue-50 p-6 rounded-2xl shadow-md border-2 border-primary group-hover:shadow-lg transition-all transform scale-105">
                  <div className="flex justify-center md:justify-end mb-2">
                    <span className="bg-amber-400 text-blue-900 text-xs font-bold px-3 py-1 rounded-full">EL PUENTE</span>
                  </div>
                  <h3 className="text-xl font-bold text-primary mb-2">Plan Maestro de Producción (MPS)</h3>
                  <p className="text-sm text-blue-800">Plan detallado y específico que indica qué artículos exactos producir y cuándo hacerlo en el corto plazo.</p>
                </div>
              </div>
              <div className="absolute left-1/2 transform -translate-x-1/2 flex items-center justify-center w-16 h-16 bg-primary rounded-full border-4 border-blue-200 z-10 group-hover:scale-110 transition-all text-white font-bold text-xl shadow-lg">
                3
              </div>
              <div className="md:w-5/12 hidden md:block"></div>
            </div>

            {/* Step 4 */}
            <div className="relative flex flex-col md:flex-row items-center justify-between group">
              <div className="md:w-5/12 hidden md:block"></div>
              <div className="absolute left-1/2 transform -translate-x-1/2 flex items-center justify-center w-12 h-12 bg-white rounded-full border-4 border-blue-200 z-10 group-hover:border-primary-light group-hover:scale-110 transition-all font-bold text-primary">
                4
              </div>
              <div className="md:w-5/12 w-full mt-12 md:mt-0 text-center md:text-left">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-border group-hover:border-primary-light group-hover:shadow-md transition-all">
                  <h3 className="text-lg font-bold text-primary-dark mb-2">Planeación de Requerimientos</h3>
                  <p className="text-sm text-muted">Cálculo detallado de los materiales, componentes y fechas necesarias para cumplir con el MPS (como preparativo para la programación de corto plazo).</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
