export default function KeyFactorsSection() {
  const factors = [
    {
      id: "demanda",
      title: "Pronóstico de demanda",
      desc: "Las estimaciones de ventas futuras que generan la necesidad de producción.",
      icon: "M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
    },
    {
      id: "inventario",
      title: "Disponibilidad en inventario",
      desc: "Los materiales y productos terminados que ya poseemos y reducen la necesidad de fabricar.",
      icon: "M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
    },
    {
      id: "mano-obra",
      title: "Capacidad de mano de obra",
      desc: "El personal disponible, turnos y horas de trabajo que determinan el ritmo posible.",
      icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
    },
    {
      id: "proceso",
      title: "Capacidad del proceso",
      desc: "Los límites físicos de las maquinarias y equipos en la planta de producción.",
      icon: "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
    },
    {
      id: "politica",
      title: "Política de capacidad",
      desc: "Directrices de la empresa sobre horas extras, subcontratación o manejo de cuellos de botella.",
      icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
    }
  ];

  return (
    <section className="section-padding bg-surface-alt">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-dark mb-4">
            Factores Clave del MPS
          </h2>
          <div className="w-24 h-1 bg-amber-400 mx-auto rounded-full"></div>
          <p className="mt-6 text-lg text-muted max-w-2xl mx-auto">
            El MPS no se elabora adivinando. Requiere el equilibrio de cinco factores esenciales que condicionan las decisiones de corto plazo.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {factors.map((factor) => (
            <div key={factor.id} className="relative bg-white/60 backdrop-blur-md p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl hover:bg-white/90 transition-all duration-300 transform hover:-translate-y-1 group overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-blue-100/50 rounded-bl-full -z-10 group-hover:scale-150 transition-transform duration-500"></div>
              <div className="w-14 h-14 bg-gradient-to-br from-blue-50 to-blue-100 text-primary rounded-2xl flex items-center justify-center mb-6 shadow-inner group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={factor.icon} />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-primary-dark mb-3">{factor.title}</h3>
              <p className="text-muted leading-relaxed flex-grow">{factor.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
