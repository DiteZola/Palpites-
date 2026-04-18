import React, { useState, useEffect, useMemo } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, 
  LineChart, Line, CartesianGrid, Cell 
} from 'recharts';
import { 
  Trophy, 
  TrendingUp, 
  Search, 
  History, 
  LayoutDashboard, 
  RefreshCcw, 
  User, 
  Zap, 
  ChevronRight, 
  ArrowUpRight,
  Filter,
  CheckCircle2,
  XCircle,
  Clock,
  ExternalLink,
  ShieldCheck,
  Calendar,
  Waves,
  Ticket,
  Plus,
  X,
  ArrowLeft
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/src/lib/utils';
import { Palpite, Sport, EventDay } from './types';
import { LEAGUES, getInitialPalpites, searchEventsForRange, generatePalpite } from './lib/data';

export default function App() {
  const [isVip, setIsVip] = useState(true); // Ativado via Cobertura Universal
  const [motorSearch, setMotorSearch] = useState('');
  const [motorSportFilter, setMotorSportFilter] = useState<Sport | ''>('');
  const [motorConfidenceFilter, setMotorConfidenceFilter] = useState<number>(0);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'eventos' | 'history' | 'stats'>('dashboard');
  const [palpites, setPalpites] = useState<Palpite[]>([]);
  const [history, setHistory] = useState<Palpite[]>([]);
  const [filterSport, setFilterSport] = useState<Sport | ''>('');
  const [filterLeague, setFilterLeague] = useState<string>('');
  const [filterConfidence, setFilterConfidence] = useState<number>(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [selectedPalpite, setSelectedPalpite] = useState<Palpite | null>(null);
  
  // Betting Slip State
  const [bettingSlip, setBettingSlip] = useState<Palpite[]>([]);
  const [isSlipOpen, setIsSlipOpen] = useState(false);
  
  // Motor de busca state
  const [isMotorActive, setIsMotorActive] = useState(false);
  const [isMotorLoading, setIsMotorLoading] = useState(false);
  const [motorEvents, setMotorEvents] = useState<EventDay[]>([]);
  const [bestMotorPalpites, setBestMotorPalpites] = useState<Palpite[]>([]);

  useEffect(() => {
    setPalpites(getInitialPalpites());

    // Intervalo de 30 segundos para atualização e resolução automática
    const interval = setInterval(() => {
      console.log("Atualizando dados (30s)...");
      // Simulação de resolução automática de jogos passados
      const now = new Date();
      const currentHour = now.getHours();
      
      setPalpites(prev => {
        const remaining: Palpite[] = [];
        const finished: Palpite[] = [];
        
        prev.forEach(p => {
          const pStatus = p.status || 'pending';
          const pHour = parseInt(p.time.split(':')[0]);
          // Se for hoje e a hora passou, resolvemos (simplificado)
          if (p.date === now.toISOString().split('T')[0] && pHour < currentHour && pStatus === 'pending') {
            finished.push({ ...p, status: Math.random() > 0.3 ? 'hit' : 'miss' });
          } else {
            remaining.push(p);
          }
        });

        if (finished.length > 0) {
          setHistory(h => [...finished, ...h]);
        }
        return remaining;
      });
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const refreshPalpites = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setPalpites(getInitialPalpites());
      setIsRefreshing(false);
    }, 1200);
  };

  const toggleSlipItem = (p: Palpite) => {
    setBettingSlip(prev => {
      const exists = prev.find(item => item.id === p.id);
      if (exists) {
        return prev.filter(item => item.id !== p.id);
      }
      return [...prev, p];
    });
    setIsSlipOpen(true);
  };

  const markPalpite = (id: string, status: 'hit' | 'miss') => {
    const palpite = palpites.find(p => p.id === id) || 
                   motorEvents.flatMap(d => d.events).find(p => p.id === id) ||
                   bestMotorPalpites.find(p => p.id === id);
    
    if (palpite) {
      const updated = { ...palpite, status };
      setHistory(prev => [updated, ...prev]);
      setPalpites(prev => prev.filter(p => p.id !== id));
      setBestMotorPalpites(prev => prev.filter(p => p.id !== id));
      setSelectedPalpite(null);
    }
  };

  const filteredPalpites = palpites.filter(p => {
    if (filterSport && p.sport !== filterSport) return false;
    if (filterLeague && p.league !== filterLeague) return false;
    if (p.confidence < filterConfidence) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const matches = p.homeTeam.toLowerCase().includes(q) || 
                      p.awayTeam.toLowerCase().includes(q) || 
                      p.league.toLowerCase().includes(q) ||
                      p.tip.toLowerCase().includes(q);
      if (!matches) return false;
    }
    return true;
  });

  const activateMotor = () => {
    setIsMotorLoading(true);
    setIsMotorActive(true);
    setTimeout(() => {
      const data = searchEventsForRange(7);
      setMotorEvents(data);
      // Generate some specifically high confidence tips from the found events
      const allEvents = data.flatMap(d => d.events);
      const best = allEvents.sort((a, b) => {
        const leagueA = LEAGUES.find(l => l.name === a.league);
        const leagueB = LEAGUES.find(l => l.name === b.league);
        
        const evA = parseFloat(a.expectedValue?.replace('+', '').replace('%', '') || '0');
        const evB = parseFloat(b.expectedValue?.replace('+', '').replace('%', '') || '0');

        const scoreA = (a.confidence * 0.3) + (evA * 0.3) + ((leagueA?.volumeScore || 50) * 0.3) + ((leagueA?.oddsStability || 50) * 0.1);
        const scoreB = (b.confidence * 0.3) + (evB * 0.3) + ((leagueB?.volumeScore || 50) * 0.3) + ((leagueB?.oddsStability || 50) * 0.1);
        
        return scoreB - scoreA;
      }).slice(0, 6);
      setBestMotorPalpites(best);
      setIsMotorLoading(false);
    }, 2500);
  };

  const accuracyData = [
    { name: 'Premier League', val: 84 },
    { name: 'NBA', val: 78 },
    { name: 'La Liga', val: 72 },
    { name: 'Serie A', val: 81 },
    { name: 'ATP', val: 68 },
    { name: 'Brasileirão', val: 75 },
    { name: 'NFL', val: 89 },
  ];

  const evolutionData = [
    { day: '01/04', acc: 65 },
    { day: '05/04', acc: 68 },
    { day: '10/04', acc: 71 },
    { day: '15/04', acc: 70 },
    { day: '18/04', acc: 71 },
  ];

  const filteredMotorEvents = motorEvents.map(day => ({
    ...day,
    events: day.events.filter(ev => {
      const matchesSearch = ev.homeTeam.toLowerCase().includes(motorSearch.toLowerCase()) ||
                          ev.awayTeam.toLowerCase().includes(motorSearch.toLowerCase()) ||
                          ev.league.toLowerCase().includes(motorSearch.toLowerCase());
      const matchesSport = !motorSportFilter || ev.sport === motorSportFilter;
      const matchesConfidence = ev.confidence >= motorConfidenceFilter;
      return matchesSearch && matchesSport && matchesConfidence;
    })
  })).filter(day => day.events.length > 0);

  const filteredBestMotorPalpites = bestMotorPalpites.filter(p => {
    const matchesSearch = p.homeTeam.toLowerCase().includes(motorSearch.toLowerCase()) ||
                        p.awayTeam.toLowerCase().includes(motorSearch.toLowerCase()) ||
                        p.league.toLowerCase().includes(motorSearch.toLowerCase());
    const matchesSport = !motorSportFilter || p.sport === motorSportFilter;
    const matchesConfidence = p.confidence >= motorConfidenceFilter;
    return matchesSearch && matchesSport && matchesConfidence;
  });

  return (
    <div className="bg-theme-bg text-theme-text-primary font-sans min-h-screen selection:bg-theme-emerald selection:text-theme-bg">
      {/* NAVBAR */}
      <nav className="bg-theme-bg/80 backdrop-blur-md border-b border-theme-border sticky top-0 z-50 h-[72px] flex items-center">
        <div className="max-w-screen-2xl mx-auto px-8 w-full flex items-center justify-between">
          <div className="flex items-center gap-x-3 group cursor-pointer" onClick={() => setActiveTab('dashboard')}>
            <div className="w-9 h-9 bg-gradient-to-br from-theme-emerald to-theme-purple rounded-[10px] flex items-center justify-center text-xl font-bold shadow-lg shadow-theme-emerald/20 group-hover:scale-105 transition-transform text-white">
              B
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight font-display" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>BETMIND AI</h1>
            </div>
          </div>

          <div className="hidden lg:flex items-center gap-x-8 text-sm font-medium">
            <button onClick={() => setActiveTab('dashboard')} className={cn("flex items-center gap-x-2 transition-colors", activeTab === 'dashboard' ? "text-theme-emerald" : "text-theme-text-secondary hover:text-white")}>
              Início
            </button>
            <button onClick={() => setActiveTab('eventos')} className={cn("flex items-center gap-x-2 transition-colors", activeTab === 'eventos' ? "text-theme-emerald" : "text-theme-text-secondary hover:text-white")}>
              Motor IA
            </button>
            <button onClick={() => setActiveTab('history')} className={cn("flex items-center gap-x-2 transition-colors", activeTab === 'history' ? "text-theme-emerald" : "text-theme-text-secondary hover:text-white")}>
              Histórico
            </button>
            <button onClick={() => setActiveTab('stats')} className={cn("flex items-center gap-x-2 transition-colors", activeTab === 'stats' ? "text-theme-emerald" : "text-theme-text-secondary hover:text-white")}>
              Estatísticas
            </button>
          </div>

          <div className="flex items-center gap-x-6">
            <button 
              onClick={() => setIsSlipOpen(true)}
              className="relative p-2 text-theme-text-secondary hover:text-theme-emerald transition-colors"
            >
              <Ticket size={24} />
              {bettingSlip.length > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-theme-emerald text-theme-bg text-[10px] font-black rounded-full flex items-center justify-center">
                  {bettingSlip.length}
                </span>
              )}
            </button>
            <div className="hidden xl:flex flex-col items-end">
                <span className="text-[11px] font-bold text-theme-text-secondary uppercase">STATUS DO ACESSO</span>
                <span className="text-[13px] font-bold text-theme-emerald">COBERTURA UNIVERSAL • ATIVA</span>
            </div>
            {isVip && (
              <div className="bg-theme-emerald/10 border border-theme-emerald/20 px-4 py-2 rounded-lg flex items-center gap-x-2">
                <ShieldCheck size={16} className="text-theme-emerald" />
                <span className="text-xs font-bold text-theme-emerald">ANALISADOR VIP ON</span>
              </div>
            )}
          </div>
        </div>
      </nav>

      <main className="flex max-w-screen-2xl mx-auto">
        {/* SIDEBAR */}
        <aside className="hidden lg:flex flex-col w-[260px] border-r border-theme-border p-6 gap-y-8 sticky top-[72px] h-[calc(100vh-72px)] bg-theme-bg/50">
          <div className="space-y-6">
            <section>
              <span className="text-[11px] font-black text-theme-text-secondary uppercase tracking-widest mb-4 block">LIGAS ATIVAS</span>
              <ul className="space-y-1">
                {LEAGUES.slice(0, 9).map((league, idx) => (
                    <li 
                      key={league.id} 
                      onClick={() => setFilterLeague(league.name === filterLeague ? '' : league.name)}
                      className={cn(
                        "flex items-center gap-3 px-3 py-2 rounded-lg text-sm cursor-pointer transition-colors",
                        league.name === filterLeague ? "text-theme-emerald font-semibold bg-theme-emerald/5" : "text-theme-text-secondary hover:text-white hover:bg-white/5"
                      )}
                    >
                      <span>{league.icon}</span>
                      <span>{league.name}</span>
                    </li>
                ))}
              </ul>
            </section>

            <section>
                <span className="text-[11px] font-black text-theme-text-secondary uppercase tracking-widest mb-4 block text-[11px]">MINHAS BANCAS</span>
                <div className="bg-white/5 p-4 rounded-xl border border-theme-border space-y-3">
                    <div className="flex justify-between items-center text-xs">
                        <span className="text-theme-text-secondary font-medium">ROI Total</span>
                        <span className="text-theme-emerald font-bold">+24.8%</span>
                    </div>
                    <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                        <div className="h-full bg-theme-emerald rounded-full w-[70%]" />
                    </div>
                </div>
            </section>
          </div>

          <div className="mt-auto space-y-4 pt-8 border-t border-theme-border">
            <div className="text-[10px] text-theme-text-secondary leading-normal space-y-2 font-medium">
              <p>● Alta Confiança: ≥ 85%</p>
              <p>● Média Confiança: 70-84%</p>
              <p className="opacity-50">© 2026 BetMind AI. Jogue com responsabilidade.</p>
            </div>
          </div>
        </aside>

        {/* CONTENT */}
        <section className="flex-1 p-8 overflow-auto custom-scrollbar">
          <AnimatePresence mode="wait">
            {activeTab === 'dashboard' && (
              <motion.div 
                key="dashboard"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-8"
              >
                {/* Seção de Alta Probabilidade (VIP) */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-black text-amber-500 uppercase tracking-widest flex items-center gap-x-2">
                      <Zap size={14} /> Probabilidade Máxima (Algoritmo VIP)
                    </h3>
                    <span className="text-[10px] font-bold text-slate-500 italic">Processamento: Motor IA Total</span>
                  </div>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    {filteredPalpites.filter(p => p.confidence >= 90).slice(0, 2).map((p) => (
                      <div key={p.id} onClick={() => setSelectedPalpite(p)} className="bg-gradient-to-r from-theme-emerald/20 to-theme-purple/10 border border-theme-emerald/30 rounded-2xl p-6 cursor-pointer hover:scale-[1.01] transition-all flex items-center justify-between shadow-xl shadow-theme-emerald/5">
                        <div className="flex gap-6 items-center">
                          <div className="p-3 bg-theme-emerald/20 rounded-xl text-theme-emerald font-black text-xl">
                            {p.confidence}%
                          </div>
                          <div>
                            <p className="text-[10px] font-bold text-theme-text-secondary uppercase">{p.league} • VIP SELECTION</p>
                            <h4 className="text-lg font-bold">{p.homeTeam} vs {p.awayTeam}</h4>
                            <p className="text-sm text-theme-emerald font-bold mt-1">Sugestão: {p.tip} @{p.odds}</p>
                          </div>
                        </div>
                        <ChevronRight className="text-theme-emerald" />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-theme-card border border-theme-border rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-sm">
                  <div className="flex-1 bg-black/20 border border-theme-border rounded-lg px-4 py-2.5 flex items-center gap-3 text-sm text-theme-text-secondary">
                    <Search size={16} />
                    <input 
                      type="text" 
                      placeholder="Buscar time, liga ou mercado..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="bg-transparent border-none outline-none w-full text-theme-text-primary placeholder:text-slate-600 font-medium"
                    />
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <select 
                      value={filterSport}
                      onChange={(e) => setFilterSport(e.target.value as Sport | '')}
                      className="bg-theme-bg border border-theme-border rounded-lg px-3 py-2 text-[11px] font-black text-theme-text-primary focus:border-theme-emerald outline-none cursor-pointer uppercase transition-all hover:bg-white/5"
                    >
                      <option value="">TODOS</option>
                      <option value="Futebol">⚽ FUTEBOL</option>
                      <option value="Basquete">🏀 BASQUETE</option>
                      <option value="Tênis">🎾 TÊNIS</option>
                      <option value="NFL">🏈 NFL</option>
                      <option value="MMA">🥊 MMA</option>
                    </select>
                    <div className="flex gap-2">
                      <button className="px-4 py-2 bg-theme-emerald text-theme-bg rounded-lg text-xs font-bold transition-all shadow-lg shadow-theme-emerald/20">Hoje</button>
                      <button onClick={() => setActiveTab('eventos')} className="px-4 py-2 bg-white/5 border border-theme-border text-theme-text-secondary hover:text-white rounded-lg text-xs font-bold transition-all">Próximos Dias</button>
                      <button className="px-4 py-2 bg-theme-bg border border-theme-emerald text-theme-emerald rounded-lg text-xs font-bold hidden md:block">MOTOR IA ON</button>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between mb-2">
                   <h3 className="text-xs font-black text-slate-500 uppercase tracking-widest flex items-center gap-x-2">
                      <Zap size={14} className="text-theme-emerald" /> Melhores Oportunidades (Confiança Total)
                   </h3>
                   <div className="text-[10px] font-bold text-slate-500 uppercase">
                      Exibindo <span className="text-theme-emerald">{filteredPalpites.length}</span> jogos escaneados • 7 Dias
                   </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                  {filteredPalpites.map((palpite) => (
                    <PalpiteCard 
                      key={palpite.id} 
                      palpite={palpite} 
                      onClick={() => setSelectedPalpite(palpite)}
                      onAddToSlip={() => toggleSlipItem(palpite)}
                      isInSlip={!!bettingSlip.find(s => s.id === palpite.id)}
                    />
                  ))}
                  {filteredPalpites.length === 0 && (
                    <div className="col-span-full py-20 text-center glass rounded-3xl border border-dashed border-white/10">
                      <Zap size={48} className="mx-auto text-slate-600 mb-4" />
                      <p className="text-slate-400 font-medium">Nenhum palpite encontrado para esses filtros.</p>
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {activeTab === 'eventos' && (
              <motion.div 
                key="eventos"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-12"
              >
                <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                  <div>
                    <h2 className="text-4xl font-bold tracking-tight mb-2 flex items-center gap-x-3">
                      <Search className="text-emerald-400" size={36} /> Motor de Busca
                    </h2>
                    <p className="text-slate-400 uppercase text-[10px] font-black tracking-widest bg-emerald-500/10 text-emerald-400 px-3 py-1 rounded-full w-fit">
                      Escaneamento de 7 Dias • Ligas Internacionais
                    </p>
                  </div>
                  
                  <button 
                    onClick={activateMotor}
                    disabled={isMotorLoading}
                    className="flex items-center gap-x-3 bg-gradient-to-r from-emerald-500 to-violet-600 px-8 h-14 rounded-2xl font-black text-lg shadow-xl shadow-emerald-500/20 hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50"
                  >
                    {!isMotorLoading ? <><Zap /> ATIVAR MOTOR IA</> : <><RefreshCcw className="animate-spin" /> ESCANEANDO...</>}
                  </button>
                </header>

                {!isMotorActive && !isMotorLoading && (
                  <div className="glass border border-white/10 rounded-[32px] p-20 text-center space-y-6">
                    <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mx-auto text-5xl">🔭</div>
                    <div className="max-w-md mx-auto space-y-2">
                       <h3 className="text-2xl font-bold">Escaneamento Profundo</h3>
                       <p className="text-slate-400 leading-relaxed">
                         Nossa IA buscará eventos em mais de 150 ligas para os próximos 7 dias, analisando odds, clima e forma física.
                       </p>
                    </div>
                  </div>
                )}

                {isMotorLoading && (
                  <div className="flex flex-col items-center justify-center py-20 gap-y-6 text-center">
                    <div className="relative w-24 h-24">
                      <div className="absolute inset-0 rounded-full border-4 border-emerald-500/20"></div>
                      <div className="absolute inset-0 rounded-full border-4 border-emerald-500 border-t-transparent animate-spin"></div>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Waves className="text-emerald-400 animate-pulse" />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold mb-2">Processando Ligas...</h3>
                      <p className="text-slate-500 text-sm font-mono italic">Premier League, NBA, ATP, Brasileirão, Serie A...</p>
                    </div>
                  </div>
                )}

                {isMotorActive && !isMotorLoading && (
                  <div className="space-y-10">
                    <div className="bg-theme-card border border-theme-border rounded-3xl p-6 md:p-8 space-y-6 shadow-2xl">
                       <div className="flex flex-col md:flex-row items-center gap-6">
                          <div className="flex-1 w-full relative">
                             <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-theme-text-secondary" size={20} />
                             <input 
                               type="text" 
                               placeholder="Buscar time, liga ou país nos próximos 7 dias..."
                               value={motorSearch}
                               onChange={(e) => setMotorSearch(e.target.value)}
                               className="w-full bg-theme-bg/50 border border-theme-border rounded-2xl py-4 pl-16 pr-6 text-lg focus:outline-none focus:ring-1 focus:ring-theme-emerald/50 transition-all"
                             />
                          </div>
                          <button 
                            onClick={activateMotor}
                            className="bg-white/5 border border-white/10 hover:bg-white/10 p-4 rounded-2xl transition-all"
                            title="Recarregar Busca"
                          >
                            <RefreshCcw size={20} className="text-theme-text-secondary" />
                          </button>
                       </div>
                       
                       <div className="flex flex-wrap items-center justify-between gap-4">
                          <div className="flex flex-wrap items-center gap-4">
                             <div className="flex items-center gap-2">
                               <span className="text-[10px] font-black text-theme-text-secondary uppercase tracking-widest">Esporte:</span>
                               <div className="flex gap-2">
                                  {['', 'Futebol', 'Basquete', 'NFL', 'MMA'].map((s) => (
                                    <button 
                                      key={s}
                                      onClick={() => setMotorSportFilter(s as Sport | '')}
                                      className={cn(
                                        "px-3 py-1.5 rounded-lg text-[10px] font-bold border transition-all",
                                        motorSportFilter === s ? "bg-theme-emerald border-theme-emerald text-theme-bg" : "bg-theme-bg border-theme-border text-theme-text-secondary hover:text-white"
                                      )}
                                    >
                                      {s || 'Todos'}
                                    </button>
                                  ))}
                               </div>
                             </div>
                             
                             <div className="h-4 w-px bg-theme-border hidden sm:block mx-2" />
                             
                             <div className="flex items-center gap-2">
                               <span className="text-[10px] font-black text-theme-text-secondary uppercase tracking-widest">Confiança:</span>
                               <div className="flex gap-2">
                                  {[0, 75, 85, 95].map((c) => (
                                    <button 
                                      key={c}
                                      onClick={() => setMotorConfidenceFilter(c)}
                                      className={cn(
                                        "px-3 py-1.5 rounded-lg text-[10px] font-bold border transition-all",
                                        motorConfidenceFilter === c ? "bg-theme-emerald border-theme-emerald text-theme-bg" : "bg-theme-bg border-theme-border text-theme-text-secondary hover:text-white"
                                      )}
                                    >
                                      {c === 0 ? 'Mínima' : `+${c}%`}
                                    </button>
                                  ))}
                               </div>
                             </div>
                          </div>

                          <div className="bg-theme-emerald/10 border border-theme-emerald/20 px-4 py-2 rounded-xl">
                             <span className="text-theme-emerald font-bold text-xs">{filteredMotorEvents.reduce((acc, curr) => acc + curr.events.length, 0)}</span>
                             <span className="text-theme-text-secondary text-[10px] ml-2 font-bold uppercase tracking-tighter">Eventos Filtrados</span>
                          </div>
                       </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                     <div className="lg:col-span-4 space-y-6">
                        <h3 className="text-xs font-black text-slate-500 uppercase tracking-widest flex items-center gap-x-2">
                           <Zap size={14} className="text-amber-400" /> IA Seleção (Melhores Oportunidades)
                        </h3>
                        <div className="space-y-4">
                           {filteredBestMotorPalpites.map(p => (
                             <div key={p.id} onClick={() => setSelectedPalpite(p)} className="p-4 bg-white/5 border border-white/5 hover:border-emerald-500/30 rounded-2xl cursor-pointer group transition-all">
                                <div className="flex justify-between items-start mb-2">
                                   <span className="text-[10px] font-bold text-slate-500">{p.league}</span>{ (p.leagueVolume ?? 0) > 85 && <Zap size={8} className="text-emerald-500" fill="currentColor" /> }{ (p.leagueStability ?? 0) > 90 && <ShieldCheck size={8} className="text-blue-500" /> }
                                   <span className="text-[10px] font-black text-emerald-400">{p.confidence}% CONF.</span>
                                </div>
                                <div className="text-sm font-bold flex items-center justify-between">
                                  <span>{p.homeTeam} × {p.awayTeam}</span>
                                  <ChevronRight size={14} className="text-slate-600 group-hover:text-emerald-400 transition-colors" />
                                </div>
                                <div className="text-[10px] text-emerald-500 mt-2 font-black uppercase tracking-widest">{p.tip} @{p.odds}</div>
                             </div>
                           ))}
                        </div>
                     </div>
                     
                      <div className="lg:col-span-8 space-y-12">
                        {filteredMotorEvents.length > 0 ? (
                          filteredMotorEvents.map(day => (
                            <div key={day.date} className="space-y-4">
                               <h3 className="text-lg font-bold flex items-center justify-between border-b border-white/5 pb-2">
                                  <span className={cn(day.label === 'Hoje' ? "text-emerald-400" : "text-white")}>{day.label}</span>
                                  <span className="text-slate-500 text-xs font-mono">{day.date}</span>
                               </h3>
                               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                 {day.events.map(ev => (
                                   <div key={ev.id} className={cn("p-4 rounded-2xl border border-white/5 flex gap-4 items-center group hover:bg-white/5 transition-all text-sm", ev.confidence > 80 ? "bg-emerald-500/5" : "bg-white/2")}>
                                       <div className="text-2xl">{ev.sport === 'Futebol' ? '⚽' : ev.sport === 'Basquete' ? '🏀' : '🎾'}</div>
                                       <div className="flex-1 min-w-0">
                                          <div className="flex items-center gap-x-2 mb-1">
                                            <span className="text-[9px] font-bold text-slate-500 truncate">{ev.league}</span>{ (ev.leagueVolume ?? 0) > 85 && <Zap size={8} className="text-emerald-500" fill="currentColor" /> }{ (ev.leagueStability ?? 0) > 90 && <ShieldCheck size={8} className="text-blue-500" /> }
                                            <span className="text-[9px] font-mono text-slate-400">{ev.time}h</span>
                                          </div>
                                          <div className="font-bold truncate">{ev.homeTeam} vs {ev.awayTeam}</div>
                                          <div className="text-[10px] text-emerald-500 font-bold uppercase tracking-wider mt-0.5">{ev.tip} @{ev.odds}</div>
                                          {ev.expectedValue && ev.expectedValue.startsWith('+') && (
                                             <div className="flex items-center gap-x-1 mt-1">
                                                <span className="text-[10px] font-black bg-theme-emerald/10 text-theme-emerald px-2 py-0.5 rounded uppercase tracking-widest leading-none">VALOR ESPERADO: {ev.expectedValue}</span>
                                             </div>
                                          )}
                                       </div>
                                       <button onClick={() => setSelectedPalpite(ev)} className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-emerald-500 hover:text-white transition-all opacity-0 group-hover:opacity-100">
                                          <ChevronRight size={16} />
                                       </button>
                                   </div>
                                 ))}
                               </div>
                            </div>
                          ))
                        ) : (
                          <div className="flex flex-col items-center justify-center py-20 text-center opacity-30">
                            <Search size={48} className="mb-4" />
                            <p className="text-xl font-bold">Nenhum evento encontrado</p>
                            <p className="text-sm">Tente buscar por outro time ou liga para os próximos 7 dias.</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            )}

            {activeTab === 'history' && (
              <motion.div 
                key="history"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="space-y-12"
              >
                <header>
                  <h2 className="text-4xl font-bold tracking-tight mb-2">Histórico</h2>
                  <p className="text-slate-400">Aqui estão seus últimos palpites registrados.</p>
                </header>

                <div className="space-y-4">
                  {history.map((h, i) => (
                    <motion.div 
                      key={h.id + i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="p-6 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-between group hover:bg-white/10 transition-all"
                    >
                      <div className="flex items-center gap-x-6">
                        <div className={cn(
                          "w-12 h-12 rounded-full flex items-center justify-center text-xl",
                          h.status === 'hit' ? "bg-emerald-400/20 text-emerald-400" : "bg-rose-400/20 text-rose-400"
                        )}>
                          {h.status === 'hit' ? <CheckCircle2 /> : <XCircle />}
                        </div>
                        <div>
                          <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{h.date} • {h.league}</p>
                          <h4 className="text-lg font-bold">{h.homeTeam} <span className="text-slate-500 font-normal">v</span> {h.awayTeam}</h4>
                          <p className="text-xs font-medium text-slate-400 mt-1">Palpite: <span className="text-white">{h.tip}</span> @{h.odds}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className={cn("text-2xl font-black font-mono", h.status === 'hit' ? "text-emerald-400" : "text-rose-400")}>
                          {h.status === 'hit' ? 'GREEN' : 'RED'}
                        </div>
                        <p className="text-[10px] font-bold text-slate-500">CONFIANÇA: {h.confidence}%</p>
                      </div>
                    </motion.div>
                  ))}

                  {history.length === 0 && (
                     <div className="py-32 text-center text-slate-500 space-y-4">
                        <div className="text-6xl opacity-20">📜</div>
                        <p className="font-bold">Nenhum palpite no histórico ainda.</p>
                        <p className="text-sm max-w-xs mx-auto">Vá para o Dashboard e marque seus palpites como Acerto ou Erro para começar o track.</p>
                     </div>
                  )}
                </div>
              </motion.div>
            )}

            {activeTab === 'stats' && (
              <motion.div 
                key="stats"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-12"
              >
                <header>
                  <h2 className="text-4xl font-bold tracking-tight mb-2">Seu Desempenho</h2>
                  <p className="text-slate-400">Análise detalhada baseada em {history.length + 42} palpites acompanhados.</p>
                </header>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <StatCard label="Taxa de Acerto" value="76.4%" sub="Global" color="emerald" icon={<Zap size={20} />} />
                  <StatCard label="Odds Média" value="1.85" sub="Sugerida" icon={<TrendingUp size={20} />} />
                  <StatCard label="Eventos" value="1.402" sub="Analisados" icon={<Search size={20} />} />
                  <StatCard label="Maior Lucro" value="Premier L." sub="84% Acerto" icon={<Trophy size={20} />} />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div className="glass border border-white/5 rounded-[32px] p-8 space-y-6">
                    <h3 className="text-lg font-bold flex items-center gap-x-2"><Trophy size={18} className="text-emerald-400" /> Acerto por Liga</h3>
                    <div className="h-[300px] w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={accuracyData} layout="vertical">
                          <XAxis type="number" hide />
                          <YAxis dataKey="name" type="category" width={110} tick={{ fontSize: 10, fill: '#64748b', fontWeight: 'bold' }} />
                          <Tooltip 
                            contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '12px', fontSize: '10px' }} 
                            cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                          />
                          <Bar dataKey="val" radius={[0, 4, 4, 0]} barSize={20}>
                            {accuracyData.map((entry, index) => (
                              <Cell key={index} fill={entry.val > 80 ? '#10b981' : entry.val > 70 ? '#8b5cf6' : '#f59e0b'} />
                            ))}
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  <div className="glass border border-white/5 rounded-[32px] p-8 space-y-6">
                    <h3 className="text-lg font-bold flex items-center gap-x-2"><TrendingUp size={18} className="text-violet-400" /> Evolução do Acerto</h3>
                    <div className="h-[300px] w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={evolutionData}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                          <XAxis dataKey="day" tick={{ fontSize: 10, fill: '#64748b' }} axisLine={false} />
                          <YAxis hide domain={[60, 80]} />
                          <Tooltip 
                            contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '12px', fontSize: '12px' }}
                          />
                          <Line type="monotone" dataKey="acc" stroke="#10b981" strokeWidth={3} dot={{ r: 4, fill: '#10b981', strokeWidth: 2, stroke: '#0f172a' }} />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>
      </main>

      {/* BILHETE DE APOSTAS */}
      <AnimatePresence>
        {isSlipOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSlipOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[110]"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-sm bg-theme-bg border-l border-theme-border z-[120] shadow-2xl flex flex-col"
            >
              <header className="p-6 border-b border-theme-border flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-theme-emerald/10 text-theme-emerald rounded-lg">
                    <Ticket size={20} />
                  </div>
                  <h2 className="text-xl font-bold">Bilhete de Apostas</h2>
                </div>
                <button onClick={() => setIsSlipOpen(false)} className="p-2 hover:bg-white/5 rounded-lg transition-colors">
                  <X size={20} />
                </button>
              </header>

              <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar">
                {bettingSlip.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center space-y-4 opacity-40">
                    <Ticket size={48} />
                    <p className="text-sm font-medium">Seu bilhete está vazio.<br/>Adicione palpites para montar sua múltipla.</p>
                  </div>
                ) : (
                  bettingSlip.map(item => (
                    <motion.div 
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-4 bg-white/5 border border-white/5 rounded-2xl relative group"
                      key={item.id}
                    >
                      <button 
                        onClick={() => toggleSlipItem(item)}
                        className="absolute -top-2 -right-2 w-6 h-6 bg-rose-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                      >
                        <X size={14} />
                      </button>
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-[10px] font-black text-theme-text-secondary uppercase">{item.sport} • {item.league}</span>
                        <span className="text-xs font-bold text-theme-emerald">@{item.odds}</span>
                      </div>
                      <p className="text-sm font-bold mb-1">{item.homeTeam} v {item.awayTeam}</p>
                      <div className="bg-theme-emerald/10 text-theme-emerald px-2 py-1 rounded text-[10px] font-black inline-block uppercase">
                        {item.tip}
                      </div>
                    </motion.div>
                  ))
                )}
              </div>

              {bettingSlip.length > 0 && (
                <footer className="p-6 bg-theme-card border-t border-theme-border space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-theme-text-secondary">Tipo de Aposta</span>
                      <span className="text-white font-bold">{bettingSlip.length > 1 ? 'Múltipla' : 'Simples'}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-theme-text-secondary">Total de Odds</span>
                      <span className="text-theme-emerald font-black">
                        @{bettingSlip.reduce((acc, curr) => acc * curr.odds, 1).toFixed(2)}
                      </span>
                    </div>
                  </div>

                  <button className="w-full bg-theme-emerald text-theme-bg font-black py-4 rounded-xl hover:scale-[1.02] active:scale-95 transition-all shadow-lg shadow-theme-emerald/20">
                    REGISTRAR NO HISTÓRICO
                  </button>
                  <button 
                    onClick={() => setBettingSlip([])}
                    className="w-full text-rose-400 text-xs font-bold uppercase tracking-widest hover:text-rose-300 transition-colors"
                  >
                    Limpar bilhete
                  </button>
                </footer>
              )}
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* MODAL */}
      <AnimatePresence>
        {selectedPalpite && (
          <div 
            className="fixed inset-0 z-[100] flex items-center justify-center p-4"
            onClick={() => setSelectedPalpite(null)}
          >
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl glass border border-white/10 rounded-[32px] overflow-hidden shadow-2xl"
            >
              <button 
                onClick={() => setSelectedPalpite(null)}
                className="absolute top-6 left-6 p-2 rounded-full bg-white/5 text-slate-400 hover:text-white hover:bg-white/10 transition-all z-[110]"
              >
                <ArrowLeft size={20} />
              </button>

              <div className="p-8 md:p-12 space-y-8">
                <header className="flex justify-between items-start pl-12">
                  <div>
                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">{selectedPalpite.sport} • {selectedPalpite.league}</p>
                    <h3 className="text-3xl font-bold leading-tight">{selectedPalpite.homeTeam} <span className="text-theme-text-secondary font-normal">v</span> {selectedPalpite.awayTeam}</h3>
                    <div className="flex items-center gap-x-2 mt-4 text-theme-emerald font-bold group bg-theme-emerald/10 w-fit px-4 py-1.5 rounded-full text-xs">
                      <ShieldCheck size={14} /> Cobertura Universal Ativa • {selectedPalpite.time}h
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="relative w-20 h-20">
                      <svg className="w-full h-full transform -rotate-90">
                        <circle cx="40" cy="40" r="36" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-white/5" />
                        <circle 
                          cx="40" cy="40" r="36" stroke="currentColor" strokeWidth="8" fill="transparent" 
                          strokeDasharray={2 * Math.PI * 36}
                          strokeDashoffset={2 * Math.PI * 36 * (1 - selectedPalpite.confidence / 100)}
                          className="text-emerald-400" 
                        />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center text-lg font-black">{selectedPalpite.confidence}%</div>
                    </div>
                    <p className="text-[9px] font-bold text-slate-500 mt-2 uppercase">Indice IA</p>
                  </div>
                </header>

                <div className="space-y-6">
                   <div>
                     <h4 className="text-[10px] font-black text-theme-emerald uppercase tracking-widest mb-3 flex items-center gap-x-2">
                       <Zap size={12} className="text-theme-emerald" /> ANÁLISE ALGORÍTMICA (IA UNIVERSAL)
                     </h4>
                     <p className="text-theme-text-primary leading-relaxed italic border-l-2 border-theme-emerald/30 pl-4 mb-6">{selectedPalpite.analysis}</p>
                     
                     <div className="bg-black/40 border border-theme-border rounded-xl p-5 mb-6">
                        <div className="flex items-center justify-between mb-4">
                           <h5 className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">Métricas de Precisão Quantitativa (IA Universal)</h5>
                           <span className="text-[8px] bg-theme-emerald/10 text-theme-emerald font-black px-2 py-0.5 rounded border border-theme-emerald/20">VERIFICADO PELA IA</span>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-6 gap-x-8">
                           <div className="flex flex-col gap-1">
                              <span className="text-[8px] font-black text-slate-600 uppercase italic">Posse Est.</span>
                              <span className="font-mono text-sm text-theme-emerald font-bold">{selectedPalpite.possession || '50.0%'}</span>
                              <span className="text-[7px] text-slate-500 uppercase leading-tight mt-1">Domínio territorial projetado</span>
                           </div>
                           <div className="flex flex-col gap-1">
                              <span className="text-[8px] font-black text-slate-600 uppercase italic">xG (Gols Esp.)</span>
                              <span className="font-mono text-sm text-theme-emerald font-bold">{selectedPalpite.expectedGoals || 'xG Proj.'}</span>
                              <span className="text-[7px] text-slate-500 uppercase leading-tight mt-1">Eficiência de finalização</span>
                           </div>
                           <div className="flex flex-col gap-1">
                              <span className="text-[8px] font-black text-slate-600 uppercase italic">Nível de Risco</span>
                              <span className={cn(
                                "font-mono text-sm font-bold",
                                selectedPalpite.riskLevel === 'Low' ? "text-theme-emerald" : 
                                selectedPalpite.riskLevel === 'High' ? "text-rose-500" : "text-amber-500"
                              )}>
                                {selectedPalpite.riskLevel || 'Medium'}
                              </span>
                              <span className="text-[7px] text-slate-500 uppercase leading-tight mt-1">Volatilidade de mercado</span>
                           </div>
                           <div className="flex flex-col gap-1">
                              <span className="text-[8px] font-black text-slate-600 uppercase italic">Contexto</span>
                              <span className="font-mono text-[10px] text-theme-text-primary uppercase leading-tight">{selectedPalpite.matchContext || 'Standard'}</span>
                              <span className="text-[7px] text-slate-500 uppercase leading-tight mt-1">Impacto motivacional</span>
                           </div>
                           <div className="flex flex-col gap-1">
                              <span className="text-[8px] font-black text-slate-600 uppercase italic">Fator Clima</span>
                              <span className="font-mono text-sm text-theme-text-primary underline decoration-theme-emerald/40 underline-offset-4">{selectedPalpite.weatherFactor || 'Indoor'}</span>
                              <span className="text-[7px] text-slate-500 uppercase leading-tight mt-1">Atrito e fadiga térmica</span>
                           </div>
                           <div className="flex flex-col gap-1">
                              <span className="text-[8px] font-black text-slate-600 uppercase italic">Poisson</span>
                              <span className="font-mono text-sm text-theme-text-primary">{selectedPalpite.poissonModel || 'N/A'}</span>
                              <span className="text-[7px] text-slate-500 uppercase leading-tight mt-1">Distribuição probabilística</span>
                           </div>
                           <div className="flex flex-col gap-1">
                              <span className="text-[8px] font-black text-slate-600 uppercase italic">Deep H2H</span>
                              <span className="font-mono text-sm text-theme-emerald">{selectedPalpite.h2hDeep || '75% Match'}</span>
                              <span className="text-[7px] text-slate-500 uppercase leading-tight mt-1">Sinergia tática histórica</span>
                           </div>
                           <div className="flex flex-col gap-1">
                              <span className="text-[8px] font-black text-slate-600 uppercase italic">AI Intensity</span>
                              <span className="font-mono text-sm text-theme-emerald font-bold">{selectedPalpite.aiScore}/10.0</span>
                              <span className="text-[7px] text-slate-500 uppercase leading-tight mt-1">Score IA Consolidado</span>
                           </div>
                           <div className="flex flex-col gap-1">
                              <span className="text-[8px] font-black text-slate-600 uppercase italic">Valor Esperado</span>
                              <span className={cn(
                                "font-mono text-sm font-bold",
                                selectedPalpite.expectedValue?.startsWith('+') ? "text-theme-emerald" : "text-rose-400"
                              )}>
                                {selectedPalpite.expectedValue || '0.0%'}
                              </span>
                              <span className="text-[7px] text-slate-500 uppercase leading-tight mt-1">ROI Matemático Est.</span>
                           </div>
                           <div className="flex flex-col gap-1">
                              <span className="text-[8px] font-black text-slate-600 uppercase italic">Trend Recente</span>
                              <span className="font-mono text-[10px] text-theme-emerald font-bold truncate">H: {selectedPalpite.recentPerformance?.home}% | A: {selectedPalpite.recentPerformance?.away}%</span>
                              <span className="text-[7px] text-slate-500 uppercase leading-tight mt-1">{selectedPalpite.recentPerformance?.details}</span>
                           </div>
                        </div>
                        
                        <div className="mt-6 pt-5 border-t border-white/5">
                           <div className="flex gap-4">
                              <div className="px-3 py-2 bg-theme-emerald/5 border border-theme-emerald/20 rounded-lg flex-1">
                                 <p className="text-[8px] font-black text-theme-emerald uppercase mb-1">Nota Técnica do Motor IA</p>
                                 <p className="text-[9px] text-slate-400 leading-snug">
                                    Processamento multivariável com priorização de Mercados Líquidos (Score Volume: {selectedPalpite.leagueVolume}%) e Baixa Volatilidade (Estabilidade: {selectedPalpite.leagueStability}%). Variação de odds {"<"} 5% detectada nas últimas 4h.
                                 </p>
                              </div>
                           </div>
                        </div>
                     </div>
                   </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                       <DetailItem icon={<TrendingUp size={16} />} label="FORMA" value={selectedPalpite.forma} />
                       <DetailItem icon={<History size={16} />} label="H2H" value={selectedPalpite.h2h} />
                       <DetailItem icon={<ShieldCheck size={16} />} label="PROB." value={`${selectedPalpite.confidence}%`} />
                       <DetailItem icon={<TrendingUp size={16} />} label="ODDS" value={`@${selectedPalpite.odds}`} />
                    </div>
                </div>

                <footer className="pt-8 border-t border-theme-border flex flex-col sm:flex-row gap-4">
                   <button 
                     onClick={() => markPalpite(selectedPalpite.id, 'hit')}
                     className="flex-1 bg-theme-emerald hover:bg-theme-emerald/90 text-white font-black py-4 rounded-xl flex items-center justify-center gap-x-3 transition-transform active:scale-95"
                   >
                     <CheckCircle2 /> MARCAR ACERTO
                   </button>
                   <button 
                     onClick={() => markPalpite(selectedPalpite.id, 'miss')}
                     className="flex-1 bg-rose-500 hover:bg-rose-600 text-white font-black py-4 rounded-xl flex items-center justify-center gap-x-3 transition-transform active:scale-95"
                   >
                     <XCircle /> MARCAR ERRO
                   </button>
                   <button 
                     onClick={() => setSelectedPalpite(null)}
                     className="text-theme-text-secondary font-bold px-4"
                   >
                     FECHAR
                   </button>
                </footer>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function PalpiteCard({ palpite, onClick, onAddToSlip, isInSlip }: { palpite: Palpite, onClick: () => void, onAddToSlip: (e: React.MouseEvent) => void, isInSlip: boolean, key?: React.Key }) {
  return (
    <motion.div 
      whileHover={{ y: -4, scale: 1.01 }}
      onClick={onClick}
      className={cn(
        "card-theme cursor-theme cursor-pointer group hover:border-theme-emerald/30 transition-all flex flex-col gap-4 relative overflow-hidden",
        isInSlip && "border-theme-emerald/40 ring-1 ring-theme-emerald/20 shadow-lg shadow-theme-emerald/5",
        palpite.confidence >= 92 && "border-theme-emerald/50 bg-theme-emerald/[0.03]"
      )}
    >
      {palpite.confidence >= 92 && (
        <div className="absolute top-0 right-0 bg-theme-emerald text-theme-bg text-[8px] font-black px-2 py-1 rounded-bl-lg uppercase tracking-wider flex items-center gap-1 shadow-lg z-10">
          <Zap size={8} fill="currentColor" /> Alta Probabilidade
        </div>
      )}
      <div className="flex justify-between items-center text-[11px] text-theme-text-secondary font-medium">
        <span>{palpite.league} • {palpite.date} • {palpite.time}</span>
        {palpite.status === 'pending' && (
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 bg-theme-emerald rounded-full animate-pulse" />
            <span className="text-theme-emerald font-bold tracking-tight">LIVE</span>
          </div>
        )}
      </div>

      <div className="flex flex-col gap-2.5">
        <div className="flex items-center justify-between">
           <div className="flex items-center gap-3 font-semibold text-base">
            <div className="w-6 h-6 rounded-full bg-slate-800 flex items-center justify-center text-[12px]">
              {palpite.sport === 'Futebol' ? '⚽' : palpite.sport === 'Basquete' ? '🏀' : palpite.sport === 'Tênis' ? '🎾' : '🏈'}
            </div>
            <span className="truncate max-w-[150px]">{palpite.homeTeam}</span>
          </div>
          <span className="text-[10px] text-slate-600 font-black">VS</span>
          <div className="flex items-center gap-3 font-semibold text-base text-right">
            <span className="truncate max-w-[150px]">{palpite.awayTeam}</span>
            <div className="w-6 h-6 rounded-full bg-slate-800 flex items-center justify-center text-[12px]">
               {palpite.sport === 'Futebol' ? '⚽' : palpite.sport === 'Basquete' ? '🏀' : palpite.sport === 'Tênis' ? '🎾' : '🏈'}
            </div>
          </div>
        </div>
      </div>

      <div className="pt-4 border-t border-theme-border flex items-center justify-between mt-auto">
        <div className="flex flex-col gap-0.5">
          <span className="text-[9px] font-black text-theme-text-secondary uppercase tracking-widest">CONFIANÇA</span>
          <span className="text-lg font-bold text-theme-emerald">{palpite.confidence}%</span>
        </div>
        
        <div className="flex items-center gap-2">
           <div className="bg-theme-emerald/10 text-theme-emerald px-3 py-1.5 rounded-lg text-[11px] font-black uppercase tracking-wide border border-theme-emerald/20">
             {palpite.tip}
           </div>
           <button 
             onClick={(e) => {
               e.stopPropagation();
               onAddToSlip(e);
             }}
             className={cn(
               "w-9 h-9 rounded-lg flex items-center justify-center transition-all",
               isInSlip ? "bg-theme-emerald text-theme-bg" : "bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white"
             )}
           >
             <Plus size={18} className={cn(isInSlip && "rotate-45 transition-transform")} />
           </button>
        </div>
      </div>
    </motion.div>
  );
}

function StatCard({ label, value, sub, icon, color = 'slate' }: { label: string, value: string, sub: string, icon: React.ReactNode, color?: 'slate' | 'emerald' }) {
  return (
    <div className="stat-box">
      <span className="text-[11px] font-bold text-theme-text-secondary uppercase tracking-widest mb-1 block">{label}</span>
      <div className={cn("text-2xl font-bold", color === 'emerald' ? "text-theme-emerald" : "text-theme-text-primary")}>{value}</div>
      {sub && <p className="text-[10px] text-theme-text-secondary mt-1">{sub}</p>}
    </div>
  );
}

function DetailItem({ icon, label, value }: { icon: React.ReactNode, label: string, value: string }) {
  return (
    <div className="p-4 bg-white/5 rounded-2xl border border-white/5 space-y-2">
       <div className="flex items-center gap-x-2 text-[10px] font-black text-slate-500 uppercase tracking-widest">
         {React.cloneElement(icon as React.ReactElement, { size: 12 })} <span>{label}</span>
       </div>
       <div className="text-sm font-bold text-slate-200">{value}</div>
    </div>
  );
}
