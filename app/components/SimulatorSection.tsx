"use client";

import { useState } from "react";

interface PeriodData {
  period: number;
  forecast: number;
  orders: number;
  // Computed
  maxReq?: number;
  mps?: number;
  finalInv?: number;
  viable?: boolean;
}

export default function SimulatorSection() {
  const [productName, setProductName] = useState("Escritorios de Oficina");
  const [initialInv, setInitialInv] = useState<number>(30);
  const [capacity, setCapacity] = useState<number>(100);

  const [periods, setPeriods] = useState<PeriodData[]>([
    { period: 1, forecast: 80, orders: 100 },
    { period: 2, forecast: 100, orders: 80 },
    { period: 3, forecast: 120, orders: 50 },
    { period: 4, forecast: 100, orders: 40 },
  ]);

  const handlePeriodChange = (index: number, field: keyof PeriodData, value: number) => {
    const newPeriods = [...periods];
    newPeriods[index] = { ...newPeriods[index], [field]: value };
    setPeriods(newPeriods);
  };

  const [selectedPeriod, setSelectedPeriod] = useState<number | null>(null);

  // Perform Calculations
  let currentInv = initialInv || 0;
  let hasInfeasible = false;
  let hasStockout = false;
  let infeasiblePeriods: number[] = [];

  const results = periods.map((p) => {
    // 1. Max(Ft, Ot)
    const maxReq = Math.max(p.forecast || 0, p.orders || 0);

    // 2. Necesidad neta
    let netReq = maxReq - currentInv;
    if (netReq < 0) netReq = 0;

    // 3. MPS a programar (Q_t)
    // Para simplificar, producimos exactamente la necesidad neta hasta el tope de capacidad
    let mps = netReq;
    let viable = true;
    
    if (mps > capacity) {
      mps = capacity;
      viable = false;
      hasInfeasible = true;
      infeasiblePeriods.push(p.period);
    }

    // 4. Inventario final con la ecuación
    // It = It-1 + Qt - max(Ft, Ot)
    const finalInv = currentInv + mps - maxReq;
    
    if (finalInv < 0) {
      hasStockout = true;
    }

    currentInv = finalInv;

    return {
      ...p,
      maxReq,
      mps,
      finalInv,
      viable,
    };
  });

  return (
    <section id="simulador" className="section-padding bg-surface">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-dark mb-4">
            Simulador del Plan Maestro de Producción
          </h2>
          <div className="w-24 h-1 bg-amber-400 mx-auto rounded-full"></div>
          <p className="mt-6 text-lg text-muted max-w-3xl mx-auto">
            Experimenta cómo las variables interactúan para determinar la cantidad exacta a producir semana a semana. Ajusta los valores para ver los resultados en tiempo real.
          </p>
        </div>

        {/* The Equation Display */}
        <div className="mb-12 formula-box shadow-xl mx-auto max-w-4xl">
          <h3 className="text-xl font-bold mb-6 text-center text-amber-400 border-b border-slate-600 pb-4">
            La Ecuación Fundamental del Inventario
          </h3>
          
          <div className="text-center mb-8">
            <div className="inline-block bg-slate-800 px-6 py-4 rounded-xl border border-slate-600 shadow-inner">
              <span className="text-3xl lg:text-4xl font-mono text-white tracking-widest font-bold">
                <span className="text-blue-300 relative group cursor-help">It
                  <span className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 w-48 bg-black text-xs text-white p-2 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">Inventario final de la semana actual</span>
                </span> ={" "}
                <span className="text-amber-300 relative group cursor-help">It-1
                  <span className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 w-48 bg-black text-xs text-white p-2 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">Inventario inicial (sobrante de la semana anterior)</span>
                </span> +{" "}
                <span className="text-green-400 relative group cursor-help">Qt
                  <span className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 w-48 bg-black text-xs text-white p-2 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">PMP (Cantidad producida esta semana)</span>
                </span> -{" "}
                <span className="text-purple-300 relative group cursor-help">max(Ft, Ot)
                  <span className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 w-48 bg-black text-xs text-white p-2 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">Regla de oro: El mayor entre Pronóstico y Pedidos</span>
                </span>
              </span>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 text-sm text-slate-300">
            <ul className="space-y-3">
              <li className="flex gap-2">
                <span className="text-blue-300 font-bold w-12 shrink-0">It:</span>
                <span>Inventario al final de la semana actual.</span>
              </li>
              <li className="flex gap-2">
                <span className="text-amber-300 font-bold w-12 shrink-0">It-1:</span>
                <span>Inventario inicial (sobrante de la semana anterior).</span>
              </li>
              <li className="flex gap-2">
                <span className="text-green-400 font-bold w-12 shrink-0">Qt:</span>
                <span><strong>PMP</strong> (Cantidad producida esta semana).</span>
              </li>
            </ul>
            <div className="bg-slate-800/80 p-4 rounded-lg border border-purple-500/30">
              <h4 className="text-purple-300 font-bold mb-2 flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                La Regla de Oro
              </h4>
              <p>
                Siempre restamos el valor más alto entre el <strong>Pronóstico (Ft)</strong> y los <strong>Pedidos reales (Ot)</strong> para evitar el desabasto al planificar el inventario.
              </p>
            </div>
          </div>
        </div>

        {/* Global Inputs */}
        <div className="bg-white/80 backdrop-blur-md p-8 rounded-3xl shadow-lg border border-white/40 mb-8 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-amber-200/20 rounded-full blur-3xl -z-10 group-hover:bg-amber-300/30 transition-colors duration-500" />
          <h3 className="text-xl font-bold text-primary-dark mb-6 flex items-center gap-3">
            <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center text-amber-600 shadow-inner">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065zM15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
            </div>
            Parámetros de Configuración
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="relative">
              <label className="block text-sm font-semibold text-primary mb-2">Producto a Fabricar</label>
              <input 
                type="text" 
                value={productName}
                onChange={(e) => setProductName(e.target.value)}
                className="w-full bg-white/60 border-2 border-blue-100/50 rounded-xl px-5 py-3 text-primary-dark font-bold focus:border-amber-400 focus:ring-4 focus:ring-amber-400/20 transition-all shadow-sm"
              />
            </div>
            <div className="relative">
              <label className="block text-sm font-semibold text-primary mb-2 flex items-center justify-between">
                <span>Inv. Inicial <span className="text-amber-500">(It-1)</span></span>
                <span className="text-xs font-normal text-muted bg-slate-100 px-2 py-0.5 rounded-full">Unidades</span>
              </label>
              <input 
                type="number" 
                min="0"
                value={initialInv}
                onChange={(e) => setInitialInv(Number(e.target.value) || 0)}
                className="w-full bg-white/60 border-2 border-blue-100/50 rounded-xl px-5 py-3 text-primary-dark font-bold focus:border-amber-400 focus:ring-4 focus:ring-amber-400/20 transition-all shadow-sm"
              />
            </div>
            <div className="relative">
              <label className="block text-sm font-semibold text-primary mb-2 flex items-center justify-between">
                <span>Capacidad Planta</span>
                <span className="text-xs font-normal text-muted bg-slate-100 px-2 py-0.5 rounded-full">Por período</span>
              </label>
              <input 
                type="number" 
                min="0"
                value={capacity}
                onChange={(e) => setCapacity(Number(e.target.value) || 0)}
                className="w-full bg-white/60 border-2 border-blue-100/50 rounded-xl px-5 py-3 text-primary-dark font-bold focus:border-amber-400 focus:ring-4 focus:ring-amber-400/20 transition-all shadow-sm"
              />
            </div>
          </div>
        </div>

        {/* Interactive Data Table & Explanation */}
        <div className="grid lg:grid-cols-4 gap-8 mb-8">
          <div className="col-span-3 bg-white rounded-3xl shadow-lg border border-border overflow-hidden">
            <div className="p-6 bg-slate-50 border-b border-border flex justify-between items-center">
              <h3 className="font-bold text-primary-dark">Tabla de Planificación (Haz clic en una fila)</h3>
              <span className="text-xs bg-amber-100 text-amber-800 px-3 py-1 rounded-full font-semibold">Inputs Editables</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="text-sm tracking-wide text-primary border-b-2 border-blue-100">
                    <th className="p-5 font-bold">Semana</th>
                    <th className="p-5 font-bold">Pronóstico<br/><span className="text-xs text-muted font-normal">(Ft)</span></th>
                    <th className="p-5 font-bold">Pedidos<br/><span className="text-xs text-muted font-normal">(Ot)</span></th>
                    <th className="p-5 font-bold bg-blue-50/50">Regla Oro<br/><span className="text-xs text-muted font-normal">max(Ft, Ot)</span></th>
                    <th className="p-5 font-bold bg-amber-50/50 text-amber-800">PMP <br/><span className="text-xs text-amber-600/70 font-normal">(Qt)</span></th>
                    <th className="p-5 font-bold bg-green-50/50 text-green-800">Inv. Final<br/><span className="text-xs text-green-600/70 font-normal">(It)</span></th>
                  </tr>
                </thead>
                <tbody>
                  {results.map((r, i) => (
                    <tr 
                      key={i} 
                      onClick={() => setSelectedPeriod(i)}
                      className={`border-b border-border last:border-0 transition-all cursor-pointer ${
                        selectedPeriod === i ? 'bg-blue-50/60 scale-[1.01] shadow-md relative z-10' : 'hover:bg-slate-50'
                      }`}
                    >
                      <td className="p-5 font-semibold text-primary text-center">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center mx-auto ${selectedPeriod === i ? 'bg-primary text-white' : 'bg-blue-100 text-primary'}`}>
                          {r.period}
                        </div>
                      </td>
                      <td className="p-5">
                        <input 
                          type="number" 
                          min="0"
                          value={r.forecast}
                          onChange={(e) => handlePeriodChange(i, 'forecast', Number(e.target.value) || 0)}
                          onClick={(e) => e.stopPropagation()}
                          className="w-20 bg-white border-2 border-transparent focus:border-blue-300 rounded-lg px-2 py-1.5 text-center shadow-sm hover:border-gray-200 transition-all outline-none"
                        />
                      </td>
                      <td className="p-5">
                        <input 
                          type="number" 
                          min="0"
                          value={r.orders}
                          onChange={(e) => handlePeriodChange(i, 'orders', Number(e.target.value) || 0)}
                          onClick={(e) => e.stopPropagation()}
                          className="w-20 bg-white border-2 border-transparent focus:border-blue-300 rounded-lg px-2 py-1.5 text-center shadow-sm hover:border-gray-200 transition-all outline-none"
                        />
                      </td>
                      <td className="p-5 font-mono font-bold text-lg text-primary bg-blue-50/30">
                        {r.maxReq}
                      </td>
                      <td className="p-5 bg-amber-50/30 relative">
                        <span className={`font-mono font-bold text-lg ${!r.viable ? 'text-red-600' : 'text-amber-600'}`}>
                          {r.mps}
                        </span>
                        {!r.viable && (
                          <span className="absolute ml-2 text-[10px] bg-red-100 text-red-700 px-2 py-0.5 rounded-full font-bold shadow-sm top-1/2 -translate-y-1/2 transform">
                            Cap. Max
                          </span>
                        )}
                      </td>
                      <td className="p-5 bg-green-50/30">
                        <span className={`font-mono font-bold text-lg ${r.finalInv! < 0 ? 'text-red-500 bg-red-50 px-2 py-1 rounded' : 'text-green-600'}`}>
                          {r.finalInv}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Dynamic Explanation Panel */}
          <div className="col-span-1">
            <div className="bg-gradient-to-b from-slate-800 to-slate-900 border border-slate-700 rounded-3xl p-6 shadow-xl h-full text-white relative overflow-hidden transition-all duration-300">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl"></div>
              
              <h3 className="font-bold text-blue-300 border-b border-slate-700 pb-3 mb-4 flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                Paso a Paso
              </h3>

              {selectedPeriod === null ? (
                <div className="flex flex-col items-center justify-center h-48 text-center opacity-70">
                  <svg className="w-12 h-12 mb-3 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" /></svg>
                  <p className="text-sm">Selecciona una fila en la tabla para ver la explicación matemática detallada.</p>
                </div>
              ) : (
                <div className="space-y-5 text-sm animate-fade-in">
                  <div className="bg-blue-900/40 p-3 rounded-xl border border-blue-500/20">
                    <p className="text-blue-200 mb-1">1. Regla de Oro:</p>
                    <p className="font-mono bg-black/30 p-2 rounded text-base">
                      max({results[selectedPeriod].forecast}, {results[selectedPeriod].orders}) = <span className="text-amber-400 font-bold">{results[selectedPeriod].maxReq}</span>
                    </p>
                  </div>

                  <div className="bg-slate-800 p-3 rounded-xl border border-slate-600/50">
                    <p className="text-slate-300 mb-1">
                      2. Inv. Inicial (It-1): <span className="text-white font-bold">{selectedPeriod === 0 ? initialInv : results[selectedPeriod - 1].finalInv}</span>
                    </p>
                    <p className="text-slate-300 mb-1">Necesidad Neta = Regla Oro - It-1</p>
                    <p className="font-mono bg-black/30 p-2 rounded">
                      {results[selectedPeriod].maxReq} - {selectedPeriod === 0 ? initialInv : results[selectedPeriod - 1].finalInv} = {Math.max(0, results[selectedPeriod].maxReq! - (selectedPeriod === 0 ? initialInv : results[selectedPeriod - 1].finalInv!))}
                    </p>
                  </div>

                  <div className="bg-amber-900/30 p-3 rounded-xl border border-amber-500/20">
                    <p className="text-amber-200 mb-1">3. Decisión (PMP Qt):</p>
                    <p className="mb-2">Producimos para cubrir la necesidad, sin exceder Capacidad ({capacity}).</p>
                    <p className="font-bold text-xl text-amber-400">Qt = {results[selectedPeriod].mps}</p>
                  </div>

                  <div className="bg-green-900/30 p-3 rounded-xl border border-green-500/20">
                    <p className="text-green-300 mb-1">4. Inv. Final (It):</p>
                    <p className="font-mono text-xs mb-1 break-words opacity-80">It = It-1 + Qt - max(F,O)</p>
                    <p className="font-mono">
                      It = {selectedPeriod === 0 ? initialInv : results[selectedPeriod - 1].finalInv} + {results[selectedPeriod].mps} - {results[selectedPeriod].maxReq}
                    </p>
                    <p className="font-bold text-xl mt-1 text-green-400">It = {results[selectedPeriod].finalInv}</p>
                    {results[selectedPeriod].finalInv! < 0 && (
                      <p className="text-red-400 text-xs mt-1 font-bold animate-pulse">! ALERTA DE DESABASTO</p>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Visualizer Chart */}
        <div className="bg-white p-6 md:p-8 rounded-3xl shadow-lg border border-border mb-8">
          <h3 className="text-xl font-bold text-primary-dark mb-6 flex items-center gap-2">
            <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
            Gráfico de Cobertura
          </h3>
          <div className="flex justify-center items-end gap-2 md:gap-8 min-h-[250px] pt-4 border-b-2 border-slate-200 relative pb-2">
            
            {/* Y-Axis scale marks conceptually */}
            <div className="absolute left-0 top-0 bottom-0 border-r-2 border-slate-200 border-dashed opacity-50 flex flex-col justify-between -translate-x-4">
              <span className="text-xs text-muted font-mono">{capacity}</span>
              <span className="text-xs text-muted font-mono">{Math.round(capacity/2)}</span>
              <span className="text-xs text-muted font-mono">0</span>
            </div>

            {results.map((r, i) => {
              const maxReqPct = Math.min((r.maxReq! / capacity) * 100, 150);
              const mpsPct = Math.min((r.mps! / capacity) * 100, 100);
              const currentInitInv = i === 0 ? initialInv : results[i - 1].finalInv!;
              const invPct = Math.min((Math.max(currentInitInv, 0) / capacity) * 100, 100);

              return (
                <div key={i} className="flex flex-col items-center group/chart cursor-pointer" onClick={() => setSelectedPeriod(i)}>
                  <div className="flex items-end gap-1 md:gap-2 h-48 bg-slate-50/50 p-2 rounded-t-lg transition hover:bg-slate-100">
                    
                    {/* Bar: Necesidad (Regla de oro) */}
                    <div className="w-6 md:w-10 bg-blue-200 rounded-t border-t border-l border-r border-blue-400 relative" style={{ height: `${maxReqPct}%` }}>
                      <div className="absolute opacity-0 group-hover/chart:opacity-100 -top-8 left-1/2 -translate-x-1/2 bg-blue-800 text-white text-xs px-2 py-1 rounded transition whitespace-nowrap z-20">Req: {r.maxReq}</div>
                    </div>

                    {/* Bar: Production + Inventory available */}
                    <div className="w-6 md:w-10 flex flex-col justify-end gap-0.5">
                      {/* PMP Stacked */}
                      <div className="w-full bg-amber-400 rounded-t border-border relative transition-all duration-500" style={{ height: `${mpsPct}%` }}>
                        <div className="absolute opacity-0 group-hover/chart:opacity-100 -top-8 left-1/2 -translate-x-1/2 bg-amber-600 text-white text-xs px-2 py-1 rounded transition whitespace-nowrap z-20">PMP: {r.mps}</div>
                      </div>
                      {/* Inventory Stacked (bottom part) */}
                      <div className="w-full bg-green-300 rounded-sm relative" style={{ height: `${invPct}%` }}>
                         <div className="absolute opacity-0 group-hover/chart:opacity-100 bottom-1/2 left-1/2 -translate-x-1/2 bg-green-700 text-white text-[10px] px-1 py-0.5 rounded transition z-20">Inv: {currentInitInv}</div>
                      </div>
                    </div>
                  </div>

                  <div className={`mt-3 text-sm font-bold w-full text-center px-2 py-1 rounded-full ${selectedPeriod === i ? 'bg-primary text-white' : 'text-slate-600'}`}>
                    S{r.period}
                  </div>
                </div>
              );
            })}
          </div>
          
          <div className="flex flex-wrap justify-center gap-6 mt-6">
            <div className="flex items-center gap-2"><div className="w-4 h-4 bg-blue-200 border border-blue-400 rounded"></div> <span className="text-sm text-muted">Necesidad (Regla Oro)</span></div>
            <div className="flex items-center gap-2"><div className="w-4 h-4 bg-green-300 rounded"></div> <span className="text-sm text-muted">Inv. Inicial Disponible</span></div>
            <div className="flex items-center gap-2"><div className="w-4 h-4 bg-amber-400 rounded"></div> <span className="text-sm text-muted">Producción (PMP)</span></div>
          </div>
        </div>

        {/* Interpretación Dinámica */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50/30 p-8 rounded-3xl shadow-md border border-blue-100">
          <h3 className="text-2xl font-bold text-primary-dark mb-6 flex items-center gap-3">
            <div className="w-10 h-10 bg-primary text-white rounded-xl flex items-center justify-center shadow-lg">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </div>
            Diagnóstico Final
          </h3>
          
          <div className="space-y-4 text-muted bg-white p-6 rounded-xl border border-border shadow-sm">
            <p className="font-medium text-lg text-foreground border-b border-border pb-3">
              Análisis para: <strong className="text-primary">{productName}</strong>
            </p>

            <ul className="space-y-4 my-6">
              <li className="flex gap-4 items-start bg-blue-50/50 p-4 rounded-xl border border-blue-100">
                <span className="flex items-center justify-center bg-blue-200 text-blue-800 rounded-full w-8 h-8 font-bold shrink-0">1</span>
                <div>
                  <strong className="block text-primary-dark text-lg">¿Qué producir?</strong> 
                  <span className="text-muted">Debemos fabricar lotes de <span className="font-semibold text-primary">{productName}</span> para satisfacer la demanda agregada esperada.</span>
                </div>
              </li>
              <li className="flex gap-4 items-start bg-amber-50/50 p-4 rounded-xl border border-amber-100">
                <span className="flex items-center justify-center bg-amber-200 text-amber-800 rounded-full w-8 h-8 font-bold shrink-0">2</span>
                <div>
                  <strong className="block text-primary-dark text-lg">¿Cuánto producir?</strong> 
                  <span className="text-muted">La cantidad (Qt) fluctúa para cubrir la <strong className="text-amber-600">regla de oro</strong> (el mayor entre pronóstico y pedidos), descontando inventario previo y siempre respetando la capacidad máxima de <strong className="text-primary">{capacity} uds</strong>.</span>
                </div>
              </li>
              <li className="flex gap-4 items-start bg-green-50/50 p-4 rounded-xl border border-green-100">
                <span className="flex items-center justify-center bg-green-200 text-green-800 rounded-full w-8 h-8 font-bold shrink-0">3</span>
                <div>
                  <strong className="block text-primary-dark text-lg">¿Cuándo producir?</strong> 
                  <span className="text-muted">El cronograma indica explícitamente en qué semanas exactas arrancar la producción según la necesidad neta calculada.</span>
                </div>
              </li>
            </ul>

            <div className={`mt-6 p-4 rounded-xl border-l-4 ${hasStockout ? 'bg-red-50 border-red-500 text-red-800' : hasInfeasible ? 'bg-amber-50 border-amber-500 text-amber-800' : 'bg-green-50 border-green-500 text-green-800'}`}>
              <p className="font-bold mb-1 flex items-center gap-2">
                {!hasStockout && !hasInfeasible && (
                  <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                )}
                {hasStockout && (
                  <svg className="w-5 h-5 text-red-600" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" /></svg>
                )}
                {!hasStockout && hasInfeasible && (
                  <svg className="w-5 h-5 text-amber-600" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" /></svg>
                )}
                Conclusión del MPS:
              </p>
              <p>
                {!hasStockout && !hasInfeasible && "El plan es factible porque la capacidad cubre la demanda y mantenemos un inventario positivo al final de todos los períodos. ¡El MPS es un éxito!"}
                {hasStockout && `Existe riesgo inminente de desabasto (Inventario Final negativo). La capacidad disponible (${capacity}) o el inventario inicial no son suficientes para cubrir la demanda máxima requerida.`}
                {!hasStockout && hasInfeasible && `Insuficiencia de capacidad en los períodos: ${infeasiblePeriods.join(", ")}. Aunque no hay desabasto todavía, la producción solicitada supera el límite máximo, el MPS intentó limitar la fabricación a la capacidad instalada.`}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
