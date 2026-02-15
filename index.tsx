
import React, { useState, useMemo } from 'react';
import { createRoot } from 'react-dom/client';
import { 
  Ship, 
  Search, 
  ArrowRight, 
  CheckCircle, 
  FileText, 
  Info, 
  Copy, 
  ExternalLink, 
  AlertCircle,
  Package,
  ShieldCheck
} from 'lucide-react';
import { GoogleGenAI, Type } from "@google/genai";

// --- Configuración e IA ---
// Initialize Gemini AI client using process.env.API_KEY directly
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const getAIAdvice = async (prompt: string) => {
  // Use ai.models.generateContent to query the model with both name and prompt
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Analiza esta consulta de comercio exterior: "${prompt}"`,
    config: {
      systemInstruction: "Eres el asistente experto de Comextoolbox.com. Genera un análisis técnico simplificado. Responde estrictamente en JSON.",
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          incoterm: { type: Type.STRING },
          justification: { type: Type.STRING },
          documents: { type: Type.ARRAY, items: { type: Type.STRING } },
          hsCode: { type: Type.STRING },
          riskLevel: { type: Type.STRING, description: 'Bajo, Medio o Alto' },
          proTip: { type: Type.STRING }
        },
        required: ["title", "incoterm", "justification", "documents", "hsCode", "riskLevel", "proTip"]
      }
    }
  });
  // Access generated text content using the .text property
  return JSON.parse(response.text);
};

// --- Componentes UI ---

// Fixed: Made children optional to resolve the TypeScript error on line 138
const Badge = ({ children, color = "blue" }: { children?: React.ReactNode, color?: string }) => (
  <span className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-${color}-100 text-${color}-700`}>
    {children}
  </span>
);

const App = () => {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState(false);

  const handleProcess = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    
    setLoading(true);
    setError(false);
    try {
      const data = await getAIAdvice(input);
      setResult(data);
    } catch (err) {
      console.error(err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col p-4 md:p-8">
      {/* Header Minimalista */}
      <header className="max-w-4xl mx-auto w-full flex items-center justify-between mb-12">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
            <Ship size={18} className="text-white" />
          </div>
          <span className="font-bold text-slate-900 tracking-tight">Comextoolbox <span className="text-blue-600">AI</span></span>
        </div>
        <a href="https://comextoolbox.com" className="text-xs font-medium text-slate-500 hover:text-blue-600 transition-colors flex items-center gap-1">
          Web Oficial <ExternalLink size={12} />
        </a>
      </header>

      <main className="max-w-4xl mx-auto w-full flex-1">
        {/* Input Principal */}
        <div className="mb-12">
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">
            ¿Cuál es tu próximo <span className="text-blue-600">movimiento?</span>
          </h1>
          <form onSubmit={handleProcess} className="relative group">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ej: Quiero importar café de Colombia a Madrid por barco..."
              className="w-full bg-white border border-slate-200 rounded-2xl py-5 px-6 pr-16 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-lg text-slate-800 placeholder:text-slate-400"
            />
            <button 
              type="submit"
              disabled={loading}
              className="absolute right-3 top-3 bottom-3 w-12 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 rounded-xl flex items-center justify-center text-white transition-all shadow-md active:scale-95"
            >
              {loading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> : <ArrowRight size={20} />}
            </button>
          </form>
          <div className="mt-3 flex gap-2 overflow-x-auto pb-2 no-scrollbar">
            {['Incoterms', 'Partidas HS', 'Documentación', 'Riesgos'].map(tag => (
              <span key={tag} className="text-[11px] font-semibold text-slate-400 bg-slate-100 px-3 py-1 rounded-full whitespace-nowrap">{tag}</span>
            ))}
          </div>
        </div>

        {/* Error State */}
        {error && (
          <div className="bg-red-50 border border-red-100 rounded-xl p-4 flex items-center gap-3 text-red-600 animate-in fade-in duration-300 mb-8">
            <AlertCircle size={20} />
            <p className="text-sm font-medium">No pudimos procesar la consulta. Inténtalo de nuevo con más detalles.</p>
          </div>
        )}

        {/* Resultados: El Smart-Card */}
        {result && !loading && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-in slide-in-from-bottom-4 duration-500">
            {/* Columna Principal: Ficha de la Operación */}
            <div className="md:col-span-2 space-y-6">
              <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm">
                <div className="p-6 md:p-8 bg-slate-900 text-white">
                  <div className="flex justify-between items-start mb-4">
                    <Badge color="blue">Operación Analizada</Badge>
                    <div className={`px-2 py-1 rounded-md text-[10px] font-bold ${result.riskLevel === 'Bajo' ? 'bg-green-500' : result.riskLevel === 'Medio' ? 'bg-amber-500' : 'bg-red-500'}`}>
                      RIESGO {result.riskLevel.toUpperCase()}
                    </div>
                  </div>
                  <h2 className="text-2xl font-bold mb-2">{result.title}</h2>
                  <div className="flex items-center gap-2 text-slate-400 text-sm">
                    <Info size={14} /> Sugerencia inteligente basada en IA
                  </div>
                </div>

                <div className="p-6 md:p-8 space-y-8">
                  <section>
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                      <Ship size={14} className="text-blue-600" /> Incoterm Recomendado
                    </h3>
                    <div className="bg-blue-50 border border-blue-100 rounded-2xl p-5">
                      <div className="text-4xl font-black text-blue-600 mb-2">{result.incoterm}</div>
                      <p className="text-slate-600 text-sm leading-relaxed">{result.justification}</p>
                    </div>
                  </section>

                  <section>
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                      <FileText size={14} className="text-blue-600" /> Documentación Crítica
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {result.documents.map((doc: string) => (
                        <div key={doc} className="flex items-center gap-3 p-3 border border-slate-100 rounded-xl hover:bg-slate-50 transition-colors">
                          <CheckCircle size={14} className="text-green-500 flex-shrink-0" />
                          <span className="text-sm font-medium text-slate-700">{doc}</span>
                        </div>
                      ))}
                    </div>
                  </section>
                </div>
              </div>
            </div>

            {/* Columna Lateral: Insights Rápidos */}
            <div className="space-y-6">
              <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                  <Package size={14} className="text-blue-600" /> Partida Arancelaria
                </h3>
                <div className="font-mono text-2xl font-bold text-slate-800 bg-slate-50 p-4 rounded-2xl border border-slate-100 flex items-center justify-between">
                  {result.hsCode}
                  <button className="text-slate-300 hover:text-blue-600 transition-colors">
                    <Copy size={16} />
                  </button>
                </div>
                <p className="text-[11px] text-slate-400 mt-3 text-center">Código HS sugerido para clasificación inicial</p>
              </div>

              <div className="bg-blue-600 text-white rounded-3xl p-6 shadow-lg shadow-blue-200">
                <h3 className="text-xs font-bold text-blue-200 uppercase tracking-widest mb-4 flex items-center gap-2">
                  <ShieldCheck size={14} /> Tip del Experto
                </h3>
                <p className="text-sm font-medium leading-relaxed italic opacity-90">
                  "{result.proTip}"
                </p>
              </div>

              <button 
                onClick={() => window.print()}
                className="w-full py-4 bg-white border-2 border-slate-200 rounded-3xl font-bold text-slate-700 hover:bg-slate-50 transition-all flex items-center justify-center gap-2"
              >
                <Copy size={16} /> Guardar como PDF
              </button>
            </div>
          </div>
        )}

        {/* Placeholder inicial */}
        {!result && !loading && (
          <div className="text-center py-20 opacity-30 grayscale pointer-events-none">
            <Ship size={64} className="mx-auto mb-4 text-slate-400" />
            <p className="text-slate-500 font-medium italic">Esperando tu consulta de comercio exterior...</p>
          </div>
        )}
      </main>

      <footer className="max-w-4xl mx-auto w-full pt-12 pb-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-xs font-medium text-slate-400 tracking-wide">
          &copy; {new Date().getFullYear()} COMEXTOOLBOX AI NAVIGATOR
        </p>
        <div className="flex gap-4 text-xs font-bold text-slate-400 uppercase tracking-widest">
          <a href="#" className="hover:text-blue-600 transition-colors">Repositorio</a>
          <a href="#" className="hover:text-blue-600 transition-colors">Ayuda</a>
        </div>
      </footer>
    </div>
  );
};

const root = createRoot(document.getElementById('root')!);
root.render(<App />);
