'use client';

import React, { useState, useEffect } from 'react';

// Random Scenario Generator Logic
const generateScenario = () => {
  const products = ["Sillas de Oficina", "Mesas Plegables", "Escritorios", "Sillas Gamer"];
  const productName = products[Math.floor(Math.random() * products.length)];
  const capacity = Math.floor(Math.random() * 50) + 150; // 150-200
  const initialInv = Math.floor(Math.random() * 80) + 20; // 20-100
  
  const periods = Array.from({ length: 4 }, (_, i) => ({
    period: i + 1,
    forecast: Math.floor(Math.random() * 90) + 40,
    orders: Math.floor(Math.random() * 90) + 30,
  }));

  return { productName, capacity, initialInv, periods };
};

export default function PracticeSection() {
  const [scenario, setScenario] = useState<{productName: string, capacity: number, initialInv: number, periods: any[]}>({
    productName: '', capacity: 0, initialInv: 0, periods: []
  });
  
  // User Inputs
  const [userInputs, setUserInputs] = useState<any[]>([]);
  const [isEvaluated, setIsEvaluated] = useState(false);
  const [score, setScore] = useState(0);

  // Initialize
  useEffect(() => {
    initNewExercise();
  }, []);

  const initNewExercise = () => {
    const s = generateScenario();
    setScenario(s);
    setUserInputs(s.periods.map(() => ({ maxReq: '', mps: '', finalInv: '' })));
    setIsEvaluated(false);
    setScore(0);
  };

  const handleInputChange = (index: number, field: string, value: string) => {
    if (isEvaluated) return; // blocks typing after eval until reset
    const newInputs = [...userInputs];
    newInputs[index][field] = value;
    setUserInputs(newInputs);
  };

  const evaluateAnswers = () => {
    let currentScore = 0;
    const evaluatedInputs = userInputs.map((input, index) => {
      const p = scenario.periods[index];
      
      // Calculate Truth
      const trueMaxReq = Math.max(p.forecast, p.orders);
      
      const prevInv = index === 0 ? scenario.initialInv : 
                      // For determining the truth of NEXT row, we must calculate the true previous inventory, 
                      // OR we can evaluate based on what they SHOULD have gotten.
                      // Let's evaluate strictly based on absolute correct math.
                      (userInputs[index-1] as any)._trueFinalInv; // Wait, we need to calculate the true flow

      // To make it easier for students, if they messed up a previous row, the next row's truth changes.
      // BUT a standard quiz checks absolute truth from start to finish. Let's do absolute truth.
      return input;
    });

    // Let's do Absolute Truth calculation first
    let truthFlow: any[] = [];
    let rollingInv = scenario.initialInv;
    for(let i=0; i<4; i++) {
        const p = scenario.periods[i];
        const maxReq = Math.max(p.forecast, p.orders);
        const netReq = Math.max(0, maxReq - rollingInv);
        const mps = Math.min(scenario.capacity, netReq);
        const finalInv = rollingInv + mps - maxReq;
        
        truthFlow.push({ maxReq, mps, finalInv });
        rollingInv = finalInv;
    }

    // Now Compare
    const finalEvaluated = userInputs.map((input, index) => {
        const t = truthFlow[index];
        const isMaxReqValid = Number(input.maxReq) === t.maxReq;
        const isMpsValid = Number(input.mps) === t.mps;
        const isFinalInvValid = Number(input.finalInv) === t.finalInv;

        if(isMaxReqValid) currentScore++;
        if(isMpsValid) currentScore++;
        if(isFinalInvValid) currentScore++;

        return {
            ...input,
            isMaxReqValid,
            isMpsValid,
            isFinalInvValid,
            trueMaxReq: t.maxReq,
            trueMps: t.mps,
            trueFinalInv: t.finalInv
        };
    });

    setUserInputs(finalEvaluated);
    setScore(currentScore);
    setIsEvaluated(true);
  };

  if(!scenario.periods.length) return null;

  return (
    <section className="mb-24 py-16 px-6 relative overflow-hidden bg-[#0e0e0e] rounded-[3rem] shadow-2xl mx-auto max-w-7xl border border-[#2a2a2a]">
      {/* Neon Background Effects */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#00fc9a]/10 blur-[100px] rounded-full pointer-events-none transform translate-x-1/3 -translate-y-1/3"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#7c4dff]/10 blur-[100px] rounded-full pointer-events-none transform -translate-x-1/3 translate-y-1/3"></div>

      <div className="relative z-10 max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1a1a1a] border border-[#262626] text-[#a1ffc2] mb-4 font-mono text-sm">
            <span className="w-2 h-2 rounded-full bg-[#00fc9a] animate-pulse"></span>
            Modo Práctica Interactivo
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4 tracking-tight">
            Demuestra lo Aprendido
          </h2>
          <p className="text-[#adaaaa] text-lg max-w-2xl mx-auto">
            Calcula el Plan Maestro de Producción para los 4 períodos usando la fórmula: <br/>
            <code className="bg-[#1a1a1a] px-3 py-1 rounded text-[#a1ffc2] font-mono mt-2 inline-block shadow-inner border border-[#262626]">It = It-1 + Qt - max(Ft, Ot)</code>
          </p>
        </div>

        {/* Info Cards */}
        <div className="flex flex-wrap justify-center gap-6 mb-10">
          <div className="bg-[#131313] border border-[#262626] px-6 py-4 rounded-2xl flex items-center gap-4">
             <div className="w-10 h-10 bg-[#1a1a1a] text-[#a1ffc2] flex items-center justify-center rounded-xl">📦</div>
             <div><p className="text-[#adaaaa] text-xs uppercase font-bold tracking-wider">Producto</p><p className="text-white font-bold text-lg">{scenario.productName}</p></div>
          </div>
          <div className="bg-[#131313] border border-[#262626] px-6 py-4 rounded-2xl flex items-center gap-4">
             <div className="w-10 h-10 bg-[#1a1a1a] text-[#a1ffc2] flex items-center justify-center rounded-xl">🏭</div>
             <div><p className="text-[#adaaaa] text-xs uppercase font-bold tracking-wider">Capacidad</p><p className="text-white font-bold text-lg">{scenario.capacity} uds / sem</p></div>
          </div>
          <div className="bg-[#131313] border border-[#262626] px-6 py-4 rounded-2xl flex items-center gap-4">
             <div className="w-10 h-10 bg-[#1a1a1a] text-[#a1ffc2] flex items-center justify-center rounded-xl">📊</div>
             <div><p className="text-[#adaaaa] text-xs uppercase font-bold tracking-wider">Inv. Inicial (It-1)</p><p className="text-white font-bold text-lg">{scenario.initialInv} uds</p></div>
          </div>
        </div>

        {/* Table Exercise */}
        <div className="bg-[#131313] border border-[#262626] rounded-3xl overflow-hidden shadow-2xl mb-10 backdrop-blur-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#1a1a1a] text-[#adaaaa] text-sm uppercase tracking-wider font-bold border-b border-[#262626]">
                  <th className="p-5">Semana</th>
                  <th className="p-5">Pronóstico (Ft)</th>
                  <th className="p-5">Pedidos (Ot)</th>
                  <th className="p-5 text-white">Regla Oro <span className="text-[#767575] font-normal lowercase">max(F,O)</span></th>
                  <th className="p-5 text-[#a1ffc2]">PMP (Qt)</th>
                  <th className="p-5 text-white">Inv. Final (It)</th>
                </tr>
              </thead>
              <tbody className="text-white font-mono">
                {scenario.periods.map((r, i) => (
                  <tr key={i} className="border-b border-[#1a1a1a] last:border-0 hover:bg-[#1a1a1a]/50 transition-colors">
                    <td className="p-5 text-center font-bold text-lg text-[#adaaaa]">{r.period}</td>
                    <td className="p-5 text-lg">{r.forecast}</td>
                    <td className="p-5 text-lg">{r.orders}</td>
                    <td className="p-5">
                      <InputCell 
                        value={userInputs[i]?.maxReq} 
                        onChange={(val: string) => handleInputChange(i, 'maxReq', val)} 
                        isEvaluated={isEvaluated} 
                        isValid={userInputs[i]?.isMaxReqValid}
                        trueValue={userInputs[i]?.trueMaxReq}
                      />
                    </td>
                    <td className="p-5 relative">
                      <InputCell 
                        value={userInputs[i]?.mps} 
                        onChange={(val: string) => handleInputChange(i, 'mps', val)} 
                        isEvaluated={isEvaluated} 
                        isValid={userInputs[i]?.isMpsValid}
                        trueValue={userInputs[i]?.trueMps}
                      />
                    </td>
                    <td className="p-5">
                      <InputCell 
                        value={userInputs[i]?.finalInv} 
                        onChange={(val: string) => handleInputChange(i, 'finalInv', val)} 
                        isEvaluated={isEvaluated} 
                        isValid={userInputs[i]?.isFinalInvValid}
                        trueValue={userInputs[i]?.trueFinalInv}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Actions & Results */}
        <div className="flex flex-col items-center justify-center gap-6">
          {!isEvaluated ? (
            <button 
              onClick={evaluateAnswers}
              className="bg-gradient-to-r from-[#a1ffc2] to-[#00fc9a] text-[#004627] text-lg font-bold px-10 py-4 rounded-xl shadow-[0_0_20px_rgba(0,252,154,0.3)] hover:shadow-[0_0_30px_rgba(0,252,154,0.5)] hover:scale-105 transition-all duration-300"
            >
              Verificar Respuestas
            </button>
          ) : (
            <div className="text-center animate-fade-in w-full max-w-md">
              <div className={`p-6 rounded-3xl border-2 mb-6 ${score === 12 ? 'bg-[#00fc9a]/10 border-[#00fc9a] text-[#a1ffc2]' : 'bg-[#ff716c]/10 border-[#ff716c] text-[#ff716c]'}`}>
                <h3 className="text-3xl font-bold mb-2">
                  {score === 12 ? '¡Excelente!' : 'Sigue practicando'}
                </h3>
                <p className="text-lg">
                  Puntaje: <span className="font-extrabold text-2xl">{score} / 12</span> aciertos.
                </p>
              </div>
              <button 
                onClick={initNewExercise}
                className="bg-[#262626] text-white hover:bg-[#1a1a1a] border border-[#484847] hover:border-white text-lg font-bold px-8 py-3 rounded-xl transition-all duration-300"
              >
                Generar Nuevo Ejercicio
              </button>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}

// Subcomponent for input styling
const InputCell = ({ value, onChange, isEvaluated, isValid, trueValue }: any) => {
  let baseClasses = "w-full bg-[#0e0e0e] border border-[#484847]/50 rounded-lg px-4 py-3 text-white text-lg focus:outline-none focus:border-[#a1ffc2] focus:ring-1 focus:ring-[#a1ffc2] transition-colors";
  let validationClasses = "";

  if (isEvaluated) {
    if (isValid) {
      validationClasses = "border-[#00fc9a] bg-[#00fc9a]/10 text-[#a1ffc2] shadow-[inset_0_0_10px_rgba(0,252,154,0.2)]";
    } else {
      validationClasses = "border-[#ff716c] bg-[#ff716c]/10 text-[#ff716c] shadow-[inset_0_0_10px_rgba(255,113,108,0.2)]";
    }
  }

  return (
    <div className="relative">
      <input 
        type="number" 
        value={value} 
        onChange={(e) => onChange(e.target.value)}
        disabled={isEvaluated}
        className={`${baseClasses} ${validationClasses}`}
        placeholder="-"
      />
      {isEvaluated && !isValid && (
        <div className="absolute -top-3 -right-3 bg-[#490006] border border-[#ff716c] text-[#ffa8a3] text-xs font-bold px-2 py-1 rounded-lg z-10 animate-bounce">
          Corr: {trueValue}
        </div>
      )}
      {isEvaluated && isValid && (
        <div className="absolute top-1/2 -right-6 -translate-y-1/2 text-[#00fc9a]">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
        </div>
      )}
    </div>
  );
}
