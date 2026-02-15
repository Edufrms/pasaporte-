
import React, { useState, useCallback } from 'react';
import { 
  Ship, 
  FileText, 
  Search, 
  AlertCircle, 
  CheckCircle2, 
  ArrowRight, 
  Globe, 
  Truck,
  PackageSearch,
  BookOpen,
  Info
} from 'lucide-react';
import { analyzeTradeOperation } from './services/geminiService';
import { ComextResponse, AnalysisStatus } from './types';

const App: React.FC = () => {
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState<AnalysisStatus>(AnalysisStatus.IDLE);
  const [result, setResult] = useState<ComextResponse | null>(null);
  const [activeTab, setActiveTab] = useState<'incoterms' | 'docs' | 'hs'>('incoterms');

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setStatus(AnalysisStatus.LOADING);
    try {
      const data = await analyzeTradeOperation(query);
      setResult(data);
      setStatus(AnalysisStatus.SUCCESS);
    } catch (error) {
      console.error(error);
      setStatus(AnalysisStatus.ERROR);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-2 rounded-lg">
              <Ship className="text-white w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900 leading-none">Comext AI</h1>
              <p className="text-xs text-slate-500 font-medium tracking-wide">NAVEGADOR INTELIGENTE</p>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <a href="https://comextoolbox.com" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">Volver a Toolbox</a>
          </nav>
        </div>
      </header>

      <main className="flex-1 max-w-5xl mx-auto w-full px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-10">
          <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl mb-4">
            Optimiza tu operación de <span className="text-blue-600">Comercio Exterior</span>
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Describe tu envío (producto, origen, destino) y deja que nuestra IA analice Incoterms, documentos y códigos arancelarios por ti.
          </p>
        </div>

        {/* Search Box */}
        <section className="bg-white rounded-2xl shadow-xl border border-slate-200 p-6 md:p-8 mb-8">
          <form onSubmit={handleAnalyze} className="space-y-4">
            <div className="relative">
              <label htmlFor="search" className="block text-sm font-medium text-slate-700 mb-2">
                ¿Qué quieres exportar o importar?
              </label>
              <textarea
                id="search"
                rows={3}
                className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none text-slate-800 placeholder:text-slate-400"
                placeholder="Ej: Exportación de aceite de oliva desde España a México bajo términos CIF..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <button
              type="submit"
              disabled={status === AnalysisStatus.LOADING}
              className={`w-full flex items-center justify-center gap-2 py-3 px-6 rounded-xl font-semibold text-white transition-all shadow-lg ${
                status === AnalysisStatus.LOADING 
                ? 'bg-slate-400 cursor-not-allowed' 
                : 'bg-blue-600 hover:bg-blue-700 active:scale-[0.98]'
              }`}
            >
              {status === AnalysisStatus.LOADING ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  Analizando operación...
                </>
              ) : (
                <>
                  <Search className="w-5 h-5" />
                  Analizar Operación
                </>
              )}
            </button>
          </form>
        </section>

        {/* Error State */}
        {status === AnalysisStatus.ERROR && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3 text-red-700 mb-8">
            <AlertCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
            <div>
              <p className="font-bold">Hubo un problema al procesar la consulta.</p>
              <p className="text-sm">Por favor, verifica tu conexión o intenta con una descripción más detallada.</p>
            </div>
          </div>
        )}

        {/* Results Area */}
        {result && status === AnalysisStatus.SUCCESS && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Tabs Navigation */}
            <div className="flex bg-slate-200/50 p-1 rounded-xl gap-1">
              <button
                onClick={() => setActiveTab('incoterms')}
                className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                  activeTab === 'incoterms' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Truck className="w-4 h-4" />
                Incoterms
              </button>
              <button
                onClick={() => setActiveTab('docs')}
                className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                  activeTab === 'docs' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <FileText className="w-4 h-4" />
                Documentación
              </button>
              <button
                onClick={() => setActiveTab('hs')}
                className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                  activeTab === 'hs' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <PackageSearch className="w-4 h-4" />
                Códigos HS
              </button>
            </div>

            {/* Tab Content */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              {activeTab === 'incoterms' && (
                <div className="p-6 md:p-8">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-bold text-slate-900">Análisis de Incoterms 2020</h3>
                    <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-bold tracking-wider">RECOMENDADO</span>
                  </div>
                  
                  <div className="bg-blue-50 border border-blue-100 rounded-xl p-6 mb-8">
                    <div className="text-3xl font-black text-blue-600 mb-2 uppercase">{result.incotermAdvice.recommended}</div>
                    <p className="text-slate-700 leading-relaxed italic">"{result.incotermAdvice.explanation}"</p>
                  </div>

                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                      <h4 className="flex items-center gap-2 font-bold text-slate-900 border-b pb-2 border-slate-100">
                        <div className="w-2 h-2 rounded-full bg-green-500"></div>
                        Responsabilidades Vendedor
                      </h4>
                      <ul className="space-y-2">
                        {result.incotermAdvice.responsibilities.seller.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm text-slate-600">
                            <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="space-y-4">
                      <h4 className="flex items-center gap-2 font-bold text-slate-900 border-b pb-2 border-slate-100">
                        <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                        Responsabilidades Comprador
                      </h4>
                      <ul className="space-y-2">
                        {result.incotermAdvice.responsibilities.buyer.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm text-slate-600">
                            <CheckCircle2 className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'docs' && (
                <div className="p-6 md:p-8">
                  <h3 className="text-xl font-bold text-slate-900 mb-6">Lista de Verificación Documental</h3>
                  <div className="space-y-4">
                    {result.documents.map((doc, idx) => (
                      <div key={idx} className="group border border-slate-100 rounded-xl p-4 hover:bg-slate-50 transition-colors">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-bold text-slate-800">{doc.name}</span>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                            doc.importance === 'Crítico' ? 'bg-red-100 text-red-700' :
                            doc.importance === 'Necesario' ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-700'
                          }`}>
                            {doc.importance}
                          </span>
                        </div>
                        <p className="text-sm text-slate-600 leading-snug">{doc.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'hs' && (
                <div className="p-6 md:p-8">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-bold text-slate-900">Sugerencias de Clasificación</h3>
                    <Info className="w-5 h-5 text-slate-400 cursor-help" />
                  </div>
                  <p className="text-sm text-slate-500 mb-6">Nota: Estas partidas son aproximaciones basadas en tu descripción. Consulta siempre con un agente de aduanas.</p>
                  <div className="grid gap-4">
                    {result.hsCodeSuggestions.map((hs, idx) => (
                      <div key={idx} className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl border border-slate-200">
                        <div className="bg-white border border-slate-300 px-3 py-1.5 rounded-lg text-lg font-mono font-bold text-blue-700">
                          {hs.code}
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-slate-800">{hs.description}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <div className="w-full bg-slate-200 h-1 rounded-full overflow-hidden">
                              <div className="bg-blue-500 h-full" style={{ width: `${hs.confidence * 100}%` }}></div>
                            </div>
                            <span className="text-[10px] font-bold text-slate-400 uppercase">Confianza</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Logistics Tips Section */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6">
              <h4 className="flex items-center gap-2 font-bold text-slate-900 mb-4 uppercase tracking-wider text-xs">
                <BookOpen className="w-4 h-4 text-blue-600" />
                Recomendaciones Adicionales
              </h4>
              <ul className="grid md:grid-cols-2 gap-4">
                {result.logisticsTips.map((tip, idx) => (
                  <li key={idx} className="flex items-start gap-3 bg-slate-50 p-3 rounded-lg border border-slate-100 text-sm text-slate-700">
                    <div className="w-5 h-5 bg-white rounded-full flex items-center justify-center flex-shrink-0 text-[10px] font-bold text-blue-600 border border-blue-200 shadow-sm">
                      {idx + 1}
                    </div>
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Informational Cards (when idle) */}
        {!result && status === AnalysisStatus.IDLE && (
          <div className="grid md:grid-cols-3 gap-6 mt-12">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <div className="bg-blue-50 w-10 h-10 rounded-lg flex items-center justify-center mb-4">
                <Globe className="text-blue-600 w-6 h-6" />
              </div>
              <h4 className="font-bold text-slate-900 mb-2">Asistente Global</h4>
              <p className="text-sm text-slate-600">Considera regulaciones locales de origen y destino para tus exportaciones.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <div className="bg-green-50 w-10 h-10 rounded-lg flex items-center justify-center mb-4">
                <Truck className="text-green-600 w-6 h-6" />
              </div>
              <h4 className="font-bold text-slate-900 mb-2">Riesgo & Seguro</h4>
              <p className="text-sm text-slate-600">Aprende qué Incoterm minimiza tus riesgos financieros y logísticos.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <div className="bg-amber-50 w-10 h-10 rounded-lg flex items-center justify-center mb-4">
                <FileText className="text-amber-600 w-6 h-6" />
              </div>
              <h4 className="font-bold text-slate-900 mb-2">Documentos OK</h4>
              <p className="text-sm text-slate-600">Evita demoras en aduana teniendo clara la documentación comercial necesaria.</p>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-6 opacity-80 grayscale invert">
            <Ship className="w-6 h-6" />
            <span className="text-xl font-bold tracking-tight">Comextoolbox.com</span>
          </div>
          <p className="text-sm mb-4">Potenciado por Inteligencia Artificial para el Comercio Exterior.</p>
          <div className="flex justify-center gap-6 text-xs uppercase tracking-widest font-bold">
            <a href="#" className="hover:text-white transition-colors">Incoterms</a>
            <a href="#" className="hover:text-white transition-colors">Aranceles</a>
            <a href="#" className="hover:text-white transition-colors">Logística</a>
          </div>
          <div className="mt-8 pt-8 border-t border-slate-800 text-xs text-slate-500">
            &copy; {new Date().getFullYear()} Comext AI Navigator. Un complemento oficial para tu caja de herramientas de comercio exterior.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
