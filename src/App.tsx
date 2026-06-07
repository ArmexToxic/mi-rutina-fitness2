import { useState, useEffect } from 'react';
import { 
  Dumbbell, TrendingUp, Moon, 
  Edit2, Check, X, Plus, Trash2, 
  Activity, ChevronDown, ChevronUp,
  Save, RotateCcw, Settings, BarChart3
} from 'lucide-react';

// ==================== TYPES ====================
interface Exercise {
  id: string;
  name: string;
  sets: number;
  reps: string;
  notes: string;
  completed?: boolean;
}

interface WorkoutDay {
  id: string;
  name: string;
  focus: string;
  exercises: Exercise[];
  color: string;
}

interface NutritionGoals {
  protein: number;
  carbs: number;
  fats: number;
  calories: number;
  water: string;
}

interface CurrentStats {
  weight: number;
  waist: number | null;
  bodyFat: number | null;
  activeWeeks: number;
}

interface Supplement {
  id: string;
  name: string;
  amount: string;
  timing: string;
}

interface SleepGoal {
  hours: number;
  wakeTime: string;
  bedTime: string;
}

// ==================== DEFAULT DATA ====================
const defaultWorkoutDays: WorkoutDay[] = [
  {
    id: 'mon',
    name: 'Lunes',
    focus: 'Push A — Pecho, Hombro, Tríceps',
    color: 'bg-blue-500',
    exercises: [
      { id: '1', name: 'Press banca plano con barra', sets: 4, reps: '6-8', notes: 'Ejercicio principal, progresa peso cada semana' },
      { id: '2', name: 'Press inclinado con mancuernas', sets: 3, reps: '8-12', notes: 'Enfoque en pecho superior' },
      { id: '3', name: 'Aperturas con mancuernas', sets: 3, reps: '12-15', notes: 'Contracción lenta en el pecho' },
      { id: '4', name: 'Press militar con mancuernas', sets: 4, reps: '8-12', notes: 'Hombro completo' },
      { id: '5', name: 'Elevaciones laterales', sets: 4, reps: '12-15', notes: 'Clave para ancho de hombros' },
      { id: '6', name: 'Extensiones de tríceps polea', sets: 3, reps: '12-15', notes: '' },
      { id: '7', name: 'Fondos en paralelas', sets: 3, reps: '8-12', notes: '' },
    ]
  },
  {
    id: 'tue',
    name: 'Martes',
    focus: 'Pull A — Espalda, Bíceps, Antebrazo',
    color: 'bg-emerald-500',
    exercises: [
      { id: '1', name: 'Jalón al pecho con polea', sets: 4, reps: '8-12', notes: 'Simula dominadas, trabajas hacia las 10 dominadas' },
      { id: '2', name: 'Remo con barra T', sets: 4, reps: '8-12', notes: 'Tu gym lo tiene — úsalo' },
      { id: '3', name: 'Remo con mancuerna a una mano', sets: 3, reps: '10-12', notes: '' },
      { id: '4', name: 'Face pulls con polea', sets: 3, reps: '15-20', notes: 'Clave para postura y hombro posterior' },
      { id: '5', name: 'Curl con barra', sets: 3, reps: '8-12', notes: '' },
      { id: '6', name: 'Curl martillo con mancuernas', sets: 3, reps: '10-12', notes: '' },
      { id: '7', name: 'Curl de muñeca', sets: 2, reps: '15-20', notes: 'Antebrazo' },
    ]
  },
  {
    id: 'wed',
    name: 'Miércoles',
    focus: 'Legs A — Cuádriceps dominante',
    color: 'bg-amber-500',
    exercises: [
      { id: '1', name: 'Sentadilla con barra', sets: 4, reps: '6-10', notes: 'Progresa de 30 kg — este es tu ejercicio rey' },
      { id: '2', name: 'Prensa de pierna', sets: 3, reps: '10-12', notes: '' },
      { id: '3', name: 'Extensión de cuádriceps en máquina', sets: 3, reps: '12-15', notes: '' },
      { id: '4', name: 'Peso muerto rumano con mancuernas', sets: 3, reps: '10-12', notes: 'Empieza a practicar el patrón de bisagra' },
      { id: '5', name: 'Curl femoral en máquina', sets: 3, reps: '12-15', notes: '' },
      { id: '6', name: 'Elevación de talones de pie', sets: 4, reps: '15-20', notes: 'Pantorrilla' },
    ]
  },
  {
    id: 'thu',
    name: 'Jueves',
    focus: 'Push B — Variante',
    color: 'bg-cyan-500',
    exercises: [
      { id: '1', name: 'Press inclinado con barra', sets: 4, reps: '6-8', notes: '' },
      { id: '2', name: 'Press pecho en máquina o Pec Deck', sets: 3, reps: '12-15', notes: '' },
      { id: '3', name: 'Crossover en polea', sets: 3, reps: '12-15', notes: '' },
      { id: '4', name: 'Press Arnold', sets: 4, reps: '10-12', notes: '' },
      { id: '5', name: 'Elevaciones laterales cable', sets: 4, reps: '15-20', notes: '' },
      { id: '6', name: 'Jalón de tríceps en polea', sets: 3, reps: '12-15', notes: '' },
      { id: '7', name: 'Press francés con mancuerna', sets: 3, reps: '10-12', notes: '' },
    ]
  },
  {
    id: 'fri',
    name: 'Viernes',
    focus: 'Pull B — Variante',
    color: 'bg-teal-500',
    exercises: [
      { id: '1', name: 'Dominadas o jalón agarre neutro', sets: 4, reps: 'máx o 8-12', notes: '' },
      { id: '2', name: 'Remo sentado en polea', sets: 4, reps: '10-12', notes: '' },
      { id: '3', name: 'Pull over con mancuerna', sets: 3, reps: '12-15', notes: '' },
      { id: '4', name: 'Encogimientos con mancuernas', sets: 3, reps: '12-15', notes: '' },
      { id: '5', name: 'Curl concentrado', sets: 3, reps: '12-15', notes: '' },
      { id: '6', name: 'Curl inclinado con mancuernas', sets: 3, reps: '10-12', notes: '' },
    ]
  },
  {
    id: 'sat',
    name: 'Sábado',
    focus: 'Legs B — Glúteo y femoral dominante',
    color: 'bg-orange-500',
    exercises: [
      { id: '1', name: 'Peso muerto convencional', sets: 4, reps: '5-8', notes: '' },
      { id: '2', name: 'Sentadilla búlgara', sets: 3, reps: '10 por pierna', notes: '' },
      { id: '3', name: 'Hip thrust con barra o mancuerna', sets: 4, reps: '10-12', notes: '' },
      { id: '4', name: 'Curl femoral tumbado', sets: 4, reps: '12-15', notes: '' },
      { id: '5', name: 'Abducción en máquina', sets: 3, reps: '15-20', notes: '' },
      { id: '6', name: 'Elevación de talones sentado', sets: 4, reps: '15-20', notes: '' },
    ]
  },
  {
    id: 'sun',
    name: 'Domingo',
    focus: 'Descanso activo — caminar 8,000 pasos',
    color: 'bg-purple-500',
    exercises: []
  }
];

const defaultNutrition: NutritionGoals = {
  protein: 150,
  carbs: 220,
  fats: 80,
  calories: 2200,
  water: '2-2.5 L'
};

const defaultStats: CurrentStats = {
  weight: 60,
  waist: null,
  bodyFat: 20,
  activeWeeks: 0
};

const defaultSupplements: Supplement[] = [
  { id: '1', name: 'Creatina', amount: '5g / día', timing: 'Cualquier momento con agua' },
  { id: '2', name: 'Proteína whey', amount: '30-40g', timing: 'Post entreno o si falta proteína' },
  { id: '3', name: 'Omega 3', amount: '2-3g / día', timing: 'Con una comida' }
];

const defaultSleep: SleepGoal = {
  hours: 7.5,
  wakeTime: '7:00 AM',
  bedTime: '11:00-11:30 PM'
};

// ==================== COMPONENTS ====================

function EditableField({ 
  value, 
  onSave, 
  type = 'text',
  suffix = '' 
}: { 
  value: string | number; 
  onSave: (val: string) => void;
  type?: 'text' | 'number';
  suffix?: string;
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(String(value));

  const handleSave = () => {
    onSave(editValue);
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <div className="flex items-center gap-2">
        <input
          type={type}
          value={editValue}
          onChange={(e) => setEditValue(e.target.value)}
          className="bg-zinc-800 border border-zinc-600 rounded px-2 py-1 text-white w-24"
          autoFocus
        />
        <button onClick={handleSave} className="text-green-400 hover:text-green-300">
          <Check size={16} />
        </button>
        <button onClick={() => { setEditValue(String(value)); setIsEditing(false); }} className="text-red-400 hover:text-red-300">
          <X size={16} />
        </button>
      </div>
    );
  }

  return (
    <button 
      onClick={() => setIsEditing(true)}
      className="flex items-center gap-1 hover:text-zinc-300 transition-colors group"
    >
      <span className="font-semibold">{value}{suffix}</span>
      <Edit2 size={14} className="opacity-0 group-hover:opacity-50" />
    </button>
  );
}

function MacroBar({ 
  label, 
  current, 
  target, 
  onChangeTarget, 
  color 
}: { 
  label: string;
  current: number;
  target: number;
  onChangeTarget: (val: number) => void;
  color: string;
}) {
  const percentage = Math.min((current / target) * 100, 100);
  
  return (
    <div className="mb-4">
      <div className="flex justify-between items-center mb-2">
        <span className="text-zinc-400 text-sm">{label}</span>
                <div className="flex items-center gap-2">
                  <EditableField 
                    value={current} 
                    onSave={() => {}} 
                    type="number" 
                  />
          <span className="text-zinc-500">/</span>
          <EditableField 
            value={target} 
            onSave={(v) => onChangeTarget(Number(v))} 
            type="number" 
          />
          <span className="text-zinc-500 text-sm">g</span>
        </div>
      </div>
      <div className="h-3 bg-zinc-800 rounded-full overflow-hidden">
        <div 
          className={`h-full ${color} transition-all duration-500`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState<'resumen' | 'rutina' | 'registro' | 'habitos' | 'config'>('resumen');
  const [workoutDays, setWorkoutDays] = useState<WorkoutDay[]>(() => {
    const saved = localStorage.getItem('fitness-app-workout');
    return saved ? JSON.parse(saved) : defaultWorkoutDays;
  });
  const [nutrition, setNutrition] = useState<NutritionGoals>(() => {
    const saved = localStorage.getItem('fitness-app-nutrition');
    return saved ? JSON.parse(saved) : defaultNutrition;
  });
  const [stats, setStats] = useState<CurrentStats>(() => {
    const saved = localStorage.getItem('fitness-app-stats');
    return saved ? JSON.parse(saved) : defaultStats;
  });
  const [supplements, setSupplements] = useState<Supplement[]>(() => {
    const saved = localStorage.getItem('fitness-app-supplements');
    return saved ? JSON.parse(saved) : defaultSupplements;
  });
  const [sleep, setSleep] = useState<SleepGoal>(() => {
    const saved = localStorage.getItem('fitness-app-sleep');
    return saved ? JSON.parse(saved) : defaultSleep;
  });
  const [currentMacros] = useState({ protein: 0, carbs: 0, fats: 0 });
  const [expandedDay, setExpandedDay] = useState<string | null>('mon');

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem('fitness-app-workout', JSON.stringify(workoutDays));
  }, [workoutDays]);
  
  useEffect(() => {
    localStorage.setItem('fitness-app-nutrition', JSON.stringify(nutrition));
  }, [nutrition]);
  
  useEffect(() => {
    localStorage.setItem('fitness-app-stats', JSON.stringify(stats));
  }, [stats]);
  
  useEffect(() => {
    localStorage.setItem('fitness-app-supplements', JSON.stringify(supplements));
  }, [supplements]);
  
  useEffect(() => {
    localStorage.setItem('fitness-app-sleep', JSON.stringify(sleep));
  }, [sleep]);

  const updateExercise = (dayId: string, exerciseId: string, updates: Partial<Exercise>) => {
    setWorkoutDays(days => days.map(day => {
      if (day.id !== dayId) return day;
      return {
        ...day,
        exercises: day.exercises.map(ex => 
          ex.id === exerciseId ? { ...ex, ...updates } : ex
        )
      };
    }));
  };

  const addExercise = (dayId: string) => {
    setWorkoutDays(days => days.map(day => {
      if (day.id !== dayId) return day;
      return {
        ...day,
        exercises: [...day.exercises, {
          id: Date.now().toString(),
          name: 'Nuevo ejercicio',
          sets: 3,
          reps: '10-12',
          notes: ''
        }]
      };
    }));
  };

  const removeExercise = (dayId: string, exerciseId: string) => {
    setWorkoutDays(days => days.map(day => {
      if (day.id !== dayId) return day;
      return {
        ...day,
        exercises: day.exercises.filter(ex => ex.id !== exerciseId)
      };
    }));
  };

  const updateDayName = (dayId: string, newName: string) => {
    setWorkoutDays(days => days.map(day => 
      day.id === dayId ? { ...day, name: newName } : day
    ));
  };

  const updateDayFocus = (dayId: string, newFocus: string) => {
    setWorkoutDays(days => days.map(day => 
      day.id === dayId ? { ...day, focus: newFocus } : day
    ));
  };

  const addSupplement = () => {
    setSupplements([...supplements, {
      id: Date.now().toString(),
      name: 'Nuevo suplemento',
      amount: '',
      timing: ''
    }]);
  };

  const updateSupplement = (id: string, updates: Partial<Supplement>) => {
    setSupplements(sups => sups.map(sup => 
      sup.id === id ? { ...sup, ...updates } : sup
    ));
  };

  const removeSupplement = (id: string) => {
    setSupplements(sups => sups.filter(sup => sup.id !== id));
  };

  const resetAllData = () => {
    if (confirm('¿Estás seguro de que quieres restablecer todos los datos a los valores predeterminados?')) {
      setWorkoutDays(defaultWorkoutDays);
      setNutrition(defaultNutrition);
      setStats(defaultStats);
      setSupplements(defaultSupplements);
      setSleep(defaultSleep);
      localStorage.clear();
    }
  };

  const weekDays = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];
  const dayIds = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-zinc-950/95 backdrop-blur border-b border-zinc-800">
        <div className="max-w-lg mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-xl font-bold text-white">Tu plan fitness</h1>
              <p className="text-sm text-zinc-500">Seguimiento semanal • Semana {stats.activeWeeks + 1}</p>
            </div>
            <div className="text-right text-xs text-zinc-500">
              {new Date().toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' })}
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="sticky top-[73px] z-40 bg-zinc-950/95 backdrop-blur border-b border-zinc-800">
        <div className="max-w-lg mx-auto px-2">
          <div className="flex overflow-x-auto gap-1 py-2 scrollbar-hide">
            {[
              { id: 'resumen', label: 'Resumen', icon: Activity },
              { id: 'rutina', label: 'Rutina', icon: Dumbbell },
              { id: 'registro', label: 'Registro', icon: BarChart3 },
              { id: 'habitos', label: 'Hábitos', icon: Moon },
              { id: 'config', label: 'Config', icon: Settings },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                  activeTab === tab.id 
                    ? 'bg-zinc-800 text-white' 
                    : 'text-zinc-500 hover:text-zinc-300 hover:bg-zinc-900'
                }`}
              >
                <tab.icon size={16} />
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-lg mx-auto px-4 pb-24">
        {/* ========== RESUMEN TAB ========== */}
        {activeTab === 'resumen' && (
          <div className="space-y-6 py-6">
            {/* Current Metrics */}
            <section>
              <h2 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-3">Métricas actuales</h2>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-zinc-900 rounded-xl p-4 border border-zinc-800">
                  <div className="text-zinc-500 text-sm mb-1">Peso</div>
                  <EditableField 
                    value={stats.weight} 
                    onSave={(v) => setStats({ ...stats, weight: Number(v) })} 
                    type="number" 
                    suffix=" kg"
                  />
                  <div className="text-zinc-600 text-xs mt-1">— inicio</div>
                </div>
                <div className="bg-zinc-900 rounded-xl p-4 border border-zinc-800">
                  <div className="text-zinc-500 text-sm mb-1">Cintura</div>
                  <div className="flex items-center">
                    <EditableField 
                      value={stats.waist ?? '—'} 
                      onSave={(v) => setStats({ ...stats, waist: v === '—' ? null : Number(v) })} 
                      type="number" 
                      suffix=" cm"
                    />
                  </div>
                  <div className="text-zinc-600 text-xs mt-1">sin registro</div>
                </div>
                <div className="bg-zinc-900 rounded-xl p-4 border border-zinc-800">
                  <div className="text-zinc-500 text-sm mb-1">% grasa est.</div>
                  <EditableField 
                    value={stats.bodyFat ?? '~20'} 
                    onSave={(v) => setStats({ ...stats, bodyFat: Number(v) })} 
                    type="number" 
                    suffix=" %"
                  />
                  <div className="text-zinc-600 text-xs mt-1">objetivo: 12-14%</div>
                </div>
                <div className="bg-zinc-900 rounded-xl p-4 border border-zinc-800">
                  <div className="text-zinc-500 text-sm mb-1">Semanas activas</div>
                  <div className="text-2xl font-bold">{stats.activeWeeks}</div>
                  <div className="text-zinc-600 text-xs mt-1">de seguimiento</div>
                </div>
              </div>
            </section>

            {/* Nutrition Goals */}
            <section className="bg-zinc-900 rounded-2xl p-5 border border-zinc-800">
              <div className="flex items-center gap-2 mb-4">
                <Activity className="text-zinc-400" size={20} />
                <h2 className="font-semibold">Macros objetivo diario</h2>
              </div>
              
              <MacroBar 
                label="Proteína" 
                current={currentMacros.protein} 
                target={nutrition.protein}
                onChangeTarget={(v) => setNutrition({ ...nutrition, protein: v })}
                color="bg-blue-500"
              />
              <MacroBar 
                label="Carbohidratos" 
                current={currentMacros.carbs} 
                target={nutrition.carbs}
                onChangeTarget={(v) => setNutrition({ ...nutrition, carbs: v })}
                color="bg-amber-500"
              />
              <MacroBar 
                label="Grasas" 
                current={currentMacros.fats} 
                target={nutrition.fats}
                onChangeTarget={(v) => setNutrition({ ...nutrition, fats: v })}
                color="bg-red-500"
              />
              
              <div className="mt-4 pt-4 border-t border-zinc-800 grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-zinc-500 text-xs">Calorías</div>
                  <EditableField 
                    value={nutrition.calories} 
                    onSave={(v) => setNutrition({ ...nutrition, calories: Number(v) })}
                    type="number"
                    suffix=" kcal"
                  />
                </div>
                <div>
                  <div className="text-zinc-500 text-xs">Prot/kg</div>
                  <div className="font-semibold">{(nutrition.protein / stats.weight).toFixed(1)}g</div>
                </div>
                <div>
                  <div className="text-zinc-500 text-xs">Agua</div>
                  <EditableField 
                    value={nutrition.water} 
                    onSave={(v) => setNutrition({ ...nutrition, water: v })}
                  />
                </div>
              </div>
            </section>

            {/* Supplements */}
            <section>
              <h2 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-3">Suplementación</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {supplements.map((sup) => (
                  <div key={sup.id} className="bg-zinc-900 rounded-xl p-4 border border-zinc-800 relative group">
                    <button 
                      onClick={() => removeSupplement(sup.id)}
                      className="absolute top-2 right-2 p-1 text-zinc-600 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Trash2 size={14} />
                    </button>
                    <EditableField 
                      value={sup.name}
                      onSave={(v) => updateSupplement(sup.id, { name: v })}
                    />
                    <div className="text-xl font-bold mt-1">
                      <EditableField 
                        value={sup.amount}
                        onSave={(v) => updateSupplement(sup.id, { amount: v })}
                      />
                    </div>
                    <div className="text-zinc-500 text-xs mt-1">
                      <EditableField 
                        value={sup.timing}
                        onSave={(v) => updateSupplement(sup.id, { timing: v })}
                      />
                    </div>
                  </div>
                ))}
                <button 
                  onClick={addSupplement}
                  className="bg-zinc-900 rounded-xl p-4 border border-dashed border-zinc-700 hover:border-zinc-500 flex items-center justify-center gap-2 text-zinc-500 hover:text-zinc-300 transition-colors"
                >
                  <Plus size={20} />
                  Añadir
                </button>
              </div>
            </section>

            {/* Weekly Structure */}
            <section>
              <h2 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-3">Estructura semanal</h2>
              <div className="bg-zinc-900 rounded-xl border border-zinc-800 overflow-hidden">
                <div className="grid grid-cols-7 divide-x divide-zinc-800">
                  {dayIds.map((id, idx) => {
                    const day = workoutDays.find(d => d.id === id);
                    return (
                      <button
                        key={id}
                        onClick={() => { setActiveTab('rutina'); }}
                        className="p-3 text-center hover:bg-zinc-800 transition-colors"
                      >
                        <div className="text-xs text-zinc-500 mb-1">{weekDays[idx]}</div>
                        <div className={`w-full h-1 rounded-full mb-2 ${day?.color || 'bg-zinc-700'}`} />
                        <div className="text-xs font-medium truncate">
                          {day?.name.split(' ')[0] || weekDays[idx]}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ========== RUTINA TAB ========== */}
        {activeTab === 'rutina' && (
          <div className="space-y-4 py-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">Tu rutina PPL</h2>
              <span className="text-sm text-zinc-500">6 días + descanso</span>
            </div>
            
            {workoutDays.map((day) => (
              <div key={day.id} className="bg-zinc-900 rounded-xl border border-zinc-800 overflow-hidden">
                <button
                  onClick={() => setExpandedDay(expandedDay === day.id ? null : day.id)}
                  className="w-full p-4 flex items-center justify-between hover:bg-zinc-800/50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${day.color}`} />
                    <div className="text-left">
                      <div className="flex items-center gap-2">
                        <EditableField 
                          value={day.name}
                          onSave={(v) => updateDayName(day.id, v)}
                        />
                      </div>
                      <div className="text-sm text-zinc-500">
                        <EditableField 
                          value={day.focus}
                          onSave={(v) => updateDayFocus(day.id, v)}
                        />
                      </div>
                    </div>
                  </div>
                  {expandedDay === day.id ? <ChevronUp size={20} className="text-zinc-500" /> : <ChevronDown size={20} className="text-zinc-500" />}
                </button>
                
                {expandedDay === day.id && (
                  <div className="border-t border-zinc-800">
                    {day.exercises.length === 0 ? (
                      <div className="p-4 text-center text-zinc-500 text-sm">
                        Día de descanso activo
                      </div>
                    ) : (
                      <div className="divide-y divide-zinc-800">
                        <div className="grid grid-cols-12 gap-2 px-4 py-2 text-xs text-zinc-500 uppercase">
                          <div className="col-span-5">Ejercicio</div>
                          <div className="col-span-2 text-center">Series</div>
                          <div className="col-span-2 text-center">Reps</div>
                          <div className="col-span-3"></div>
                        </div>
                        {day.exercises.map((exercise) => (
                          <div key={exercise.id} className="grid grid-cols-12 gap-2 px-4 py-3 items-center hover:bg-zinc-800/30">
                            <div className="col-span-5">
                              <div className="font-medium text-sm">
                                <EditableField 
                                  value={exercise.name}
                                  onSave={(v) => updateExercise(day.id, exercise.id, { name: v })}
                                />
                              </div>
                              <div className="text-xs text-zinc-500 mt-1">
                                <EditableField 
                                  value={exercise.notes || 'Notas...'}
                                  onSave={(v) => updateExercise(day.id, exercise.id, { notes: v === 'Notas...' ? '' : v })}
                                />
                              </div>
                            </div>
                            <div className="col-span-2 text-center">
                              <EditableField 
                                value={exercise.sets}
                                onSave={(v) => updateExercise(day.id, exercise.id, { sets: Number(v) })}
                                type="number"
                              />
                            </div>
                            <div className="col-span-2 text-center">
                              <EditableField 
                                value={exercise.reps}
                                onSave={(v) => updateExercise(day.id, exercise.id, { reps: v })}
                              />
                            </div>
                            <div className="col-span-3 flex justify-end gap-1">
                              <button 
                                onClick={() => updateExercise(day.id, exercise.id, { completed: !exercise.completed })}
                                className={`p-1.5 rounded ${exercise.completed ? 'bg-green-500/20 text-green-400' : 'text-zinc-600 hover:text-zinc-400'}`}
                              >
                                <Check size={16} />
                              </button>
                              <button 
                                onClick={() => removeExercise(day.id, exercise.id)}
                                className="p-1.5 rounded text-zinc-600 hover:text-red-400"
                              >
                                <Trash2 size={16} />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                    <div className="p-3 border-t border-zinc-800">
                      <button 
                        onClick={() => addExercise(day.id)}
                        className="w-full py-2 flex items-center justify-center gap-2 text-sm text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800 rounded-lg transition-colors"
                      >
                        <Plus size={16} />
                        Añadir ejercicio
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* ========== REGISTRO TAB ========== */}
        {activeTab === 'registro' && (
          <div className="space-y-6 py-6">
            <div className="bg-zinc-900 rounded-xl p-5 border border-zinc-800">
              <h2 className="font-semibold mb-4 flex items-center gap-2">
                <TrendingUp size={20} className="text-zinc-400" />
                Registro semanal
              </h2>
              <p className="text-sm text-zinc-500 mb-4">
                Cada domingo anota tus métricas para hacer seguimiento de tu progreso.
              </p>
              
              <div className="space-y-4">
                {[
                  { key: 'weight', label: 'Peso (kg)', desc: 'Mañana, en ayunas, después de ir al baño' },
                  { key: 'waist', label: 'Cintura (cm)', desc: 'A la altura del ombligo, sin meter panza' },
                  { key: 'bicep', label: 'Bícep (cm)', desc: 'Flexionado, punto más alto' },
                  { key: 'chest', label: 'Pecho (cm)', desc: 'A la altura de los pezones' },
                  { key: 'calories', label: 'Calorías promedio', desc: 'App MyFitnessPal o Cronometer' },
                  { key: 'sleep', label: 'Sueño promedio', desc: 'Horas reales dormido' },
                  { key: 'steps', label: 'Pasos promedio', desc: 'El del teléfono sirve' },
                ].map((field) => (
                  <div key={field.key} className="flex items-start justify-between py-3 border-b border-zinc-800 last:border-0">
                    <div>
                      <div className="font-medium text-sm">{field.label}</div>
                      <div className="text-xs text-zinc-500">{field.desc}</div>
                    </div>
                    <input 
                      type="text"
                      placeholder="—"
                      className="w-20 bg-zinc-800 border border-zinc-700 rounded px-2 py-1 text-sm text-right focus:outline-none focus:border-zinc-500"
                    />
                  </div>
                ))}
              </div>
              
              <button className="w-full mt-6 bg-blue-600 hover:bg-blue-500 text-white font-medium py-3 rounded-xl transition-colors flex items-center justify-center gap-2">
                <Save size={18} />
                Guardar registro semanal
              </button>
            </div>
          </div>
        )}

        {/* ========== HÁBITOS TAB ========== */}
        {activeTab === 'habitos' && (
          <div className="space-y-6 py-6">
            {/* Sleep Section */}
            <section className="bg-zinc-900 rounded-2xl p-5 border border-zinc-800">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-indigo-500/20 flex items-center justify-center">
                  <Moon className="text-indigo-400" size={20} />
                </div>
                <div>
                  <h2 className="font-semibold">Sueño — No negociable</h2>
                  <p className="text-sm text-zinc-500">Tu mejor suplemento, y es gratis</p>
                </div>
              </div>
              
              <div className="bg-indigo-500/10 rounded-xl p-4 mb-4">
                <div className="text-indigo-300 text-sm font-medium mb-1">Objetivo inmediato</div>
                <div className="flex items-baseline gap-2">
                  <EditableField 
                    value={sleep.hours} 
                    onSave={(v) => setSleep({ ...sleep, hours: Number(v) })} 
                    type="number" 
                    suffix=" horas"
                  />
                  <span className="text-zinc-500 text-sm">de sueño real</span>
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between py-2">
                  <span className="text-zinc-400 text-sm">Alarma</span>
                  <EditableField value={sleep.wakeTime} onSave={(v) => setSleep({ ...sleep, wakeTime: v })} />
                </div>
                <div className="flex items-center justify-between py-2">
                  <span className="text-zinc-400 text-sm">Hora de acostarse</span>
                  <EditableField value={sleep.bedTime} onSave={(v) => setSleep({ ...sleep, bedTime: v })} />
                </div>
              </div>
              
              <div className="mt-4 p-3 bg-zinc-950 rounded-lg border border-zinc-800">
                <h3 className="text-sm font-medium mb-2">Plan concreto:</h3>
                <ul className="text-sm text-zinc-400 space-y-1.5">
                  <li className="flex items-start gap-2">
                    <span className="text-indigo-400">•</span>
                    Celular fuera de la cama o en modo avión al despertar
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-indigo-400">•</span>
                    Primeros 10 minutos: levantarte, agua, ventana abierta. Sin pantalla.
                  </li>
                </ul>
              </div>
              
              <p className="mt-4 text-xs text-zinc-500">
                La testosterona y la hormona de crecimiento se secretan principalmente durante el sueño profundo. A los 18 años esto es literalmente tu mejor suplemento.
              </p>
            </section>

            {/* Routine Principles */}
            <section className="bg-zinc-900 rounded-2xl p-5 border border-zinc-800">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-amber-500/20 flex items-center justify-center">
                  <Dumbbell className="text-amber-400" size={20} />
                </div>
                <div>
                  <h2 className="font-semibold">Principios de la rutina</h2>
                  <p className="text-sm text-zinc-500">Lo que realmente importa</p>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="p-3 bg-zinc-950 rounded-lg border border-zinc-800">
                  <div className="font-medium text-amber-400 text-sm mb-1">Progresión de carga</div>
                  <p className="text-sm text-zinc-400">
                    Cada semana intenta agregar 1.25–2.5 kg o 1–2 reps en los ejercicios principales. Sin progresión no hay crecimiento.
                  </p>
                </div>
                
                <div className="p-3 bg-zinc-950 rounded-lg border border-zinc-800">
                  <div className="font-medium text-amber-400 text-sm mb-1">RIR 1–2</div>
                  <p className="text-sm text-zinc-400">
                    Termina cada serie sabiendo que te quedaron 1 o 2 reps en el tanque. No al fallo total, pero cerca.
                  </p>
                </div>
                
                <div className="p-3 bg-zinc-950 rounded-lg border border-zinc-800">
                  <div className="font-medium text-amber-400 text-sm mb-1">Tempo</div>
                  <p className="text-sm text-zinc-400">
                    Baja en 2–3 segundos, sube explosivo. Especialmente en pecho y pierna.
                  </p>
                </div>
                
                <div className="p-3 bg-zinc-950 rounded-lg border border-zinc-800">
                  <div className="font-medium text-amber-400 text-sm mb-1">Descanso</div>
                  <p className="text-sm text-zinc-400">
                    90–120 segundos en ejercicios de aislamiento, 2–3 minutos en compuestos.
                  </p>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ========== CONFIG TAB ========== */}
        {activeTab === 'config' && (
          <div className="space-y-6 py-6">
            <div className="bg-zinc-900 rounded-xl p-5 border border-zinc-800">
              <h2 className="font-semibold mb-4 flex items-center gap-2">
                <Settings size={20} className="text-zinc-400" />
                Configuración
              </h2>
              
              <div className="space-y-4">
                <div className="p-4 bg-zinc-950 rounded-lg border border-zinc-800">
                  <h3 className="font-medium mb-2">Restablecer datos</h3>
                  <p className="text-sm text-zinc-500 mb-3">
                    Vuelve todos los valores a los predeterminados. Esta acción no se puede deshacer.
                  </p>
                  <button 
                    onClick={resetAllData}
                    className="flex items-center gap-2 text-red-400 hover:text-red-300 text-sm font-medium"
                  >
                    <RotateCcw size={16} />
                    Restablecer todo
                  </button>
                </div>
                
                <div className="p-4 bg-zinc-950 rounded-lg border border-zinc-800">
                  <h3 className="font-medium mb-2">Acerca de</h3>
                  <p className="text-sm text-zinc-500">
                    Plan Fitness PPL v1.0<br />
                    Todo editable para personalizar tu experiencia.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
