import React, { useState, useEffect } from 'react';
import { Match, User, LeaderboardEntry, Prediction } from './types';
import { MOCK_MATCHES, SCORING_RULES } from './constants';
import { MatchCard } from './components/MatchCard';
import { Leaderboard } from './components/Leaderboard';

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeTab, setActiveTab] = useState<'matches' | 'ranking'>('matches');
  const [user, setUser] = useState<User | null>(null);
  const [usernameInput, setUsernameInput] = useState('');

  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([
    { userId: '1', name: 'Zizou', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Zizou', points: 42, exactScores: 12 },
    { userId: '2', name: 'D10S', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Diego', points: 38, exactScores: 10 },
    { userId: '3', name: 'O Rei', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Pele', points: 35, exactScores: 9 },
  ]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!usernameInput.trim()) return;

    const newUser: User = {
      id: 'me',
      name: usernameInput,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${usernameInput}`,
      totalPoints: 0,
      predictions: {}
    };

    setUser(newUser);
    setIsLoggedIn(true);

    setLeaderboard(prev => [...prev, {
      userId: 'me',
      name: usernameInput,
      avatar: newUser.avatar,
      points: 0,
      exactScores: 0
    }].sort((a, b) => b.points - a.points));
  };

  const calculatePoints = (predHome: number, predAway: number, actHome?: number, actAway?: number): number => {
    if (actHome === undefined || actAway === undefined) return 0;
    if (predHome === actHome && predAway === actAway) return SCORING_RULES.EXACT_SCORE;
    const predDiff = predHome - predAway;
    const actDiff = actHome - actAway;
    const sameOutcome = (predDiff > 0 && actDiff > 0) || 
                        (predDiff < 0 && actDiff < 0) || 
                        (predDiff === 0 && actDiff === 0);
    return sameOutcome ? SCORING_RULES.OUTCOME_ONLY : SCORING_RULES.WRONG;
  };

  const onSavePrediction = (matchId: string, homeScore: number, awayScore: number) => {
    if (!user) return;
    const match = MOCK_MATCHES.find(m => m.id === matchId);
    const points = calculatePoints(homeScore, awayScore, match?.actualHomeScore, match?.actualAwayScore);
    const newPrediction: Prediction = { matchId, homeScore, awayScore, pointsEarned: points };
    
    const updatedPredictions = { ...user.predictions, [matchId]: newPrediction };
    const newTotalPoints = (Object.values(updatedPredictions) as Prediction[])
      .reduce((acc, p) => acc + (p.pointsEarned || 0), 0);
    const newExactCount = (Object.values(updatedPredictions) as Prediction[])
      .filter(p => p.pointsEarned === SCORING_RULES.EXACT_SCORE).length;

    setUser({ ...user, predictions: updatedPredictions, totalPoints: newTotalPoints });

    setLeaderboard(prev => 
      prev.map(entry => 
        entry.userId === 'me' 
          ? { ...entry, points: newTotalPoints, exactScores: newExactCount } 
          : entry
      ).sort((a, b) => b.points - a.points)
    );
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 bg-[#020617]">
        <div className="glass w-full max-w-md p-10 rounded-[2.5rem] shadow-2xl border border-blue-500/20 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent"></div>
          <div className="mb-10">
            <div className="inline-block p-4 bg-blue-600/10 rounded-full mb-4 animate-pulse">
                <span className="text-5xl block">⚽</span>
            </div>
            <h1 className="text-4xl font-black text-white tracking-tighter uppercase italic">
              Pro<span className="text-blue-500">Predictor</span>
            </h1>
            <p className="text-slate-400 mt-3 font-medium text-sm">Copa del Mundo 2026 • Acceso Fanáticos</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-5">
            <div className="text-left">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-4 mb-2 block">Nombre de Jugador</label>
              <input 
                type="text" 
                placeholder="Escribe tu alias..."
                value={usernameInput}
                onChange={(e) => setUsernameInput(e.target.value)}
                className="w-full bg-slate-900/60 border border-slate-700/50 rounded-2xl px-6 py-4 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all placeholder:text-slate-600 font-bold"
                required
              />
            </div>
            <button className="w-full bg-blue-600 hover:bg-blue-500 text-white font-black py-4 rounded-2xl shadow-xl shadow-blue-600/20 transition-all transform hover:scale-[1.02] active:scale-95 uppercase tracking-wide">
              Entrar al Estadio
            </button>
          </form>
          <div className="mt-10 pt-8 border-t border-slate-800">
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest flex items-center justify-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-ping"></span> Servidores Activos 2026
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <nav className="glass sticky top-0 z-50 border-b border-white/5 shadow-2xl">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-3 group cursor-pointer">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-xl shadow-lg shadow-blue-600/20 group-hover:rotate-12 transition-transform">🏆</div>
            <div>
              <h1 className="font-black text-xl tracking-tighter leading-none italic uppercase">PREDICTOR<span className="text-blue-500">26</span></h1>
              <p className="text-[9px] text-blue-400 font-bold uppercase tracking-[0.2em]">World Cup Edition</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4 md:space-x-8">
            <div className="hidden sm:flex flex-col items-end">
              <p className="text-[10px] font-bold text-slate-500 uppercase">Puntuación</p>
              <p className="text-2xl font-black text-white leading-none tracking-tight">{user?.totalPoints || 0} <span className="text-xs text-blue-500 ml-1">PTS</span></p>
            </div>
            <div className="flex items-center space-x-3 pl-4 md:pl-8 border-l border-slate-800">
              <div className="hidden md:block text-right">
                <p className="text-sm font-black text-white leading-none mb-1">{user?.name}</p>
                <div className="flex items-center justify-end gap-1">
                   <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                   <p className="text-[9px] text-slate-500 font-bold uppercase">Nivel Experto</p>
                </div>
              </div>
              <img src={user?.avatar} className="w-11 h-11 rounded-2xl border-2 border-blue-500/30 p-0.5 bg-slate-900" alt="Avatar" />
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-6 py-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-8">
          <div className="animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-black text-white tracking-tighter uppercase italic leading-none mb-2">Mi Tablero</h2>
            <p className="text-slate-400 font-medium max-w-md">Lidera el ranking mundial acertando los resultados de la mayor fiesta del fútbol.</p>
          </div>
          
          <div className="flex bg-slate-900/80 p-1.5 rounded-2xl border border-slate-800/50 backdrop-blur shadow-inner">
            <button 
              onClick={() => setActiveTab('matches')}
              className={`px-8 py-3 rounded-xl font-black text-xs transition-all uppercase tracking-widest ${activeTab === 'matches' ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'text-slate-500 hover:text-white'}`}
            >
              Partidos
            </button>
            <button 
              onClick={() => setActiveTab('ranking')}
              className={`px-8 py-3 rounded-xl font-black text-xs transition-all uppercase tracking-widest ${activeTab === 'ranking' ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'text-slate-500 hover:text-white'}`}
            >
              Ranking
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className={`lg:col-span-8 space-y-8 ${activeTab === 'ranking' ? 'hidden lg:block' : 'block animate-fade-up'}`}>
            <div className="flex items-center justify-between px-2">
                <h3 className="font-bold text-slate-400 text-xs uppercase tracking-[0.2em]">Fase de Grupos • Jornada 1</h3>
                <div className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                    <span className="text-[10px] font-bold text-slate-500 uppercase">En Vivo</span>
                </div>
            </div>
            {MOCK_MATCHES.map(match => (
              <MatchCard 
                key={match.id} 
                match={match} 
                onSavePrediction={onSavePrediction}
                existingPrediction={user?.predictions[match.id]}
              />
            ))}
          </div>

          <div className={`lg:col-span-4 space-y-8 ${activeTab === 'matches' ? 'hidden lg:block' : 'block animate-fade-up'}`}>
            <Leaderboard entries={leaderboard} currentUserId="me" />
            
            <div className="bg-gradient-to-br from-blue-600/10 to-transparent p-8 rounded-[2rem] border border-blue-500/20 shadow-2xl relative overflow-hidden group">
              <div className="absolute -right-8 -bottom-8 text-8xl opacity-10 group-hover:rotate-12 transition-transform duration-700">⚽</div>
              <h3 className="text-xl font-black text-white mb-6 flex items-center italic uppercase">
                <span className="w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center mr-3 text-sm">💡</span> Reglas
              </h3>
              <div className="space-y-4 relative z-10">
                <div className="group/item flex justify-between items-center p-4 bg-slate-900/40 rounded-2xl border border-white/5 hover:border-blue-500/30 transition-colors">
                  <span className="text-sm font-bold text-slate-300">Marcador Exacto</span>
                  <span className="bg-green-500 text-white px-3 py-1 rounded-lg font-black text-[10px] tracking-widest uppercase">+{SCORING_RULES.EXACT_SCORE} PTS</span>
                </div>
                <div className="group/item flex justify-between items-center p-4 bg-slate-900/40 rounded-2xl border border-white/5 hover:border-blue-500/30 transition-colors">
                  <span className="text-sm font-bold text-slate-300">Acierto Ganador</span>
                  <span className="bg-blue-600 text-white px-3 py-1 rounded-lg font-black text-[10px] tracking-widest uppercase">+{SCORING_RULES.OUTCOME_ONLY} PTS</span>
                </div>
              </div>
              <button className="w-full mt-8 py-4 bg-slate-800 hover:bg-slate-700 text-white font-black text-xs rounded-2xl transition-all uppercase tracking-widest border border-white/5">
                Ver Guía Completa
              </button>
            </div>
          </div>
        </div>
      </main>

      <footer className="max-w-6xl mx-auto px-6 py-20 mt-10 border-t border-white/5 text-center">
        <div className="flex flex-col items-center gap-6">
            <div className="flex items-center space-x-2 grayscale opacity-50">
                <span className="text-2xl">🏆</span>
                <span className="font-black text-xl tracking-tighter italic uppercase">PREDICTOR<span className="text-blue-500">26</span></span>
            </div>
            <p className="text-xs font-bold text-slate-600 uppercase tracking-widest">Competición web independiente • 2026 World Cup Fans</p>
            <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-slate-900 border border-white/5 flex items-center justify-center text-xs">𝕏</div>
                <div className="w-8 h-8 rounded-full bg-slate-900 border border-white/5 flex items-center justify-center text-xs">📸</div>
            </div>
        </div>
      </footer>
    </div>
  );
};

export default App;