import React, { useState, useEffect, useRef } from "react";
import {
  Waves,
  Wind,
  Thermometer,
  Gauge,
  MapPin,
  Fish,
  ChevronLeft,
  RefreshCw,
  AlertTriangle,
  CheckCircle,
  Clock,
  Anchor,
  Crosshair,
  HelpCircle,
  MessageSquare,
  Send,
  LayoutGrid,
  ArrowRight,
  Lock,
} from "lucide-react";

const SPOTS = [
  // --- ZONA ORIENTE ---
  {
    id: "castro",
    name: "Rompeolas / Dique Norte",
    municipality: "Castro Urdiales",
    lat: 43.385,
    lon: -3.212,
    bottomType: "Bloques de hormigón y roca artificial",
    isSheltered: false,
    aptitudes: { sargo: true, lubina: true, dorada: false },
  },
  {
    id: "ostende",
    name: "Playa de Ostende",
    municipality: "Castro Urdiales",
    lat: 43.385,
    lon: -3.225,
    bottomType: "Grava y arena oscura",
    isSheltered: false,
    aptitudes: { sargo: true, lubina: true, dorada: false },
  },
  {
    id: "orinon",
    name: "Playa de Oriñón",
    municipality: "Castro Urdiales",
    lat: 43.398,
    lon: -3.322,
    bottomType: "Arena fina, ría en margen derecho",
    isSheltered: false,
    aptitudes: { sargo: false, lubina: true, dorada: true },
  },
  {
    id: "laredo",
    name: "Playa de la Salvé",
    municipality: "Laredo",
    lat: 43.415,
    lon: -3.425,
    bottomType: "Arena muy fina, playa muy plana",
    isSheltered: false,
    aptitudes: { sargo: false, lubina: true, dorada: true },
  },
  {
    id: "puntal_laredo",
    name: "El Puntal / Ría Asón",
    municipality: "Laredo",
    lat: 43.421,
    lon: -3.44,
    bottomType: "Arena gruesa, cascajo y grandes corrientes",
    isSheltered: true,
    aptitudes: { sargo: true, lubina: true, dorada: true },
  },
  {
    id: "treto",
    name: "Ría de Treto / Colindres",
    municipality: "Colindres / Bárcena",
    lat: 43.398,
    lon: -3.454,
    bottomType: "Fango, arena y limo. Fuerte vaciante",
    isSheltered: true,
    aptitudes: { sargo: false, lubina: true, dorada: true },
  },
  {
    id: "berria",
    name: "Playa de Berria",
    municipality: "Santoña",
    lat: 43.461,
    lon: -3.464,
    bottomType: "Arena fina y zonas de roca en Monte Buciero",
    isSheltered: false,
    aptitudes: { sargo: true, lubina: true, dorada: true },
  },
  {
    id: "pasaje",
    name: "El Pasaje / Puerto",
    municipality: "Santoña",
    lat: 43.441,
    lon: -3.454,
    bottomType: "Fango, cantos rodados, roca",
    isSheltered: true,
    aptitudes: { sargo: true, lubina: true, dorada: true },
  },
  {
    id: "trengandin",
    name: "Playa de Trengandín",
    municipality: "Noja",
    lat: 43.486,
    lon: -3.513,
    bottomType: "Arena con extensas formaciones rocosas",
    isSheltered: false,
    aptitudes: { sargo: true, lubina: true, dorada: true },
  },
  {
    id: "ris",
    name: "Playa de Ris",
    municipality: "Noja",
    lat: 43.495,
    lon: -3.535,
    bottomType: "Arena fina rodeada de islotes",
    isSheltered: false,
    aptitudes: { sargo: true, lubina: true, dorada: true },
  },
  {
    id: "isla",
    name: "El Sable / Arena",
    municipality: "Isla",
    lat: 43.496,
    lon: -3.57,
    bottomType: "Arena encajada",
    isSheltered: false,
    aptitudes: { sargo: true, lubina: true, dorada: true },
  },
  {
    id: "cuberris",
    name: "Playa de Cuberris",
    municipality: "Ajo",
    lat: 43.494,
    lon: -3.613,
    bottomType: "Arena fina, muy expuesta al norte",
    isSheltered: false,
    aptitudes: { sargo: true, lubina: true, dorada: false },
  },
  {
    id: "galizano",
    name: "Playa de Galizano",
    municipality: "Ribamontán al Mar",
    lat: 43.475,
    lon: -3.666,
    bottomType: "Arena y acantilados",
    isSheltered: false,
    aptitudes: { sargo: true, lubina: true, dorada: false },
  },
  {
    id: "langre",
    name: "Playa de Langre",
    municipality: "Ribamontán al Mar",
    lat: 43.476,
    lon: -3.693,
    bottomType: "Arena fina, fondo rocoso y laminar",
    isSheltered: false,
    aptitudes: { sargo: true, lubina: true, dorada: true },
  },
  {
    id: "somo",
    name: "Somo / Loredo",
    municipality: "Ribamontán al Mar",
    lat: 43.458,
    lon: -3.735,
    bottomType: "Arena fina, mixta en los extremos",
    isSheltered: false,
    aptitudes: { sargo: true, lubina: true, dorada: true },
  },
  {
    id: "cubas",
    name: "Ría de Cubas",
    municipality: "Marina de Cudeyo",
    lat: 43.442,
    lon: -3.766,
    bottomType: "Arena, fango y praderas de algas",
    isSheltered: true,
    aptitudes: { sargo: false, lubina: true, dorada: true },
  },

  // --- ZONA CENTRO ---
  {
    id: "sardinero",
    name: "El Sardinero",
    municipality: "Santander",
    lat: 43.473,
    lon: -3.782,
    bottomType: "Arena fina dorada",
    isSheltered: false,
    aptitudes: { sargo: true, lubina: true, dorada: true },
  },
  {
    id: "maruca",
    name: "La Maruca / Batería",
    municipality: "Santander",
    lat: 43.486,
    lon: -3.837,
    bottomType: "Roca viva, pozas y calados de arena",
    isSheltered: true,
    aptitudes: { sargo: true, lubina: true, dorada: false },
  },
  {
    id: "virgen_mar",
    name: "Virgen del Mar",
    municipality: "Santander",
    lat: 43.475,
    lon: -3.874,
    bottomType: "Arena mixta y roquedo abrupto",
    isSheltered: false,
    aptitudes: { sargo: true, lubina: true, dorada: true },
  },
  {
    id: "raos",
    name: "Espigón de Raos / Puerto",
    municipality: "Camargo",
    lat: 43.43,
    lon: -3.805,
    bottomType: "Roca de escollera, fango y arena interior",
    isSheltered: true,
    aptitudes: { sargo: true, lubina: true, dorada: true },
  },
  {
    id: "sanjuan",
    name: "San Juan de la Canal",
    municipality: "Soto de la Marina",
    lat: 43.47,
    lon: -3.888,
    bottomType: "Arena encajada entre acantilados bajos",
    isSheltered: false,
    aptitudes: { sargo: true, lubina: true, dorada: false },
  },
  {
    id: "covachos",
    name: "Covachos",
    municipality: "Soto de la Marina",
    lat: 43.47,
    lon: -3.905,
    bottomType: "Arena y tómbolo rocoso (accesible en bajamar)",
    isSheltered: false,
    aptitudes: { sargo: true, lubina: true, dorada: true },
  },
  {
    id: "liencres",
    name: "Valdearenas (Liencres)",
    municipality: "Piélagos",
    lat: 43.472,
    lon: -3.953,
    bottomType: "Arena gruesa, fuertes corrientes del Pas, rocas aisladas",
    isSheltered: false,
    aptitudes: { sargo: true, lubina: true, dorada: false },
  },

  // --- ZONA OCCIDENTE ---
  {
    id: "cuchia",
    name: "Playa de Cuchía / Ría",
    municipality: "Miengo",
    lat: 43.448,
    lon: -4.015,
    bottomType: "Arena de ría, fango y grandes vaciantes",
    isSheltered: true,
    aptitudes: { sargo: true, lubina: true, dorada: true },
  },
  {
    id: "suances",
    name: "Espigón / Ría San Martín",
    municipality: "Suances",
    lat: 43.437,
    lon: -4.043,
    bottomType: "Arena de ría y bloques. Fuerte corriente",
    isSheltered: true,
    aptitudes: { sargo: true, lubina: true, dorada: true },
  },
  {
    id: "locos",
    name: "Los Locos",
    municipality: "Suances",
    lat: 43.438,
    lon: -4.048,
    bottomType: "Arena fina bajo acantilado",
    isSheltered: false,
    aptitudes: { sargo: true, lubina: true, dorada: false },
  },
  {
    id: "luana",
    name: "Playa de Luaña",
    municipality: "Alfoz de Lloredo",
    lat: 43.395,
    lon: -4.205,
    bottomType: "Arena expuesta",
    isSheltered: false,
    aptitudes: { sargo: true, lubina: true, dorada: true },
  },
  {
    id: "comillas",
    name: "Playa de Comillas",
    municipality: "Comillas",
    lat: 43.39,
    lon: -4.288,
    bottomType: "Arena fina (parcialmente resguardada por espigón)",
    isSheltered: true,
    aptitudes: { sargo: true, lubina: true, dorada: true },
  },
  {
    id: "oyambre",
    name: "Playa de Oyambre",
    municipality: "San V. de la Barquera",
    lat: 43.393,
    lon: -4.331,
    bottomType: "Arena muy fina, inmenso arenal abierto",
    isSheltered: false,
    aptitudes: { sargo: false, lubina: true, dorada: true },
  },
  {
    id: "meron",
    name: "Playa de Merón",
    municipality: "San V. de la Barquera",
    lat: 43.394,
    lon: -4.394,
    bottomType: "Extenso arenal con zonas de gran arrastre (El Brazo)",
    isSheltered: false,
    aptitudes: { sargo: true, lubina: true, dorada: true },
  },
  {
    id: "rosal",
    name: "El Rosal / Ría San Vicente",
    municipality: "San V. de la Barquera",
    lat: 43.385,
    lon: -4.39,
    bottomType: "Arena, fango y cascajo. Zonas someras",
    isSheltered: true,
    aptitudes: { sargo: false, lubina: true, dorada: true },
  },
  {
    id: "faro_sv",
    name: "Escollera del Faro",
    municipality: "San V. de la Barquera",
    lat: 43.395,
    lon: -4.385,
    bottomType: "Grandes bloques de hormigón. Fuerte batiente",
    isSheltered: false,
    aptitudes: { sargo: true, lubina: true, dorada: false },
  },
  {
    id: "pechon",
    name: "Amió / Pechón",
    municipality: "Val de San Vicente",
    lat: 43.393,
    lon: -4.485,
    bottomType: "Arena encajada entre fuertes roquedos",
    isSheltered: false,
    aptitudes: { sargo: true, lubina: true, dorada: true },
  },
];

const getMoonPhase = (date = new Date()) => {
  let year = date.getFullYear();
  let month = date.getMonth() + 1;
  const day = date.getDate();
  if (month < 3) {
    year--;
    month += 12;
  }
  month++;
  let jd = 365.25 * year + 30.6 * month + day - 694039.09;
  jd /= 29.5305882;
  let b = parseInt(String(jd));
  jd -= b;
  let phaseIndex = Math.round(jd * 8);
  if (phaseIndex >= 8) phaseIndex = 0;

  const phases = [
    {
      name: "Luna Nueva",
      type: "viva",
      icon: "🌑",
      effect: "Mareas Vivas: Máximo flujo.",
    },
    {
      name: "Cuarto Creciente",
      type: "media",
      icon: "🌒",
      effect: "Mareas Medias: Buen balance.",
    },
    {
      name: "Cuarto Creciente",
      type: "muerta",
      icon: "🌓",
      effect: "Mareas Muertas: Pescar fino.",
    },
    {
      name: "Luna Llena",
      type: "media",
      icon: "🌔",
      effect: "Mareas Medias: Creciendo.",
    },
    {
      name: "Luna Llena",
      type: "viva",
      icon: "🌕",
      effect: "Mareas Vivas: Noches de caza.",
    },
    {
      name: "Cuarto Menguante",
      type: "media",
      icon: "🌖",
      effect: "Mareas Medias.",
    },
    {
      name: "Cuarto Menguante",
      type: "muerta",
      icon: "🌗",
      effect: "Mareas Muertas: Poco arrastre.",
    },
    { name: "Luna Nueva", type: "media", icon: "🌘", effect: "Mareas Medias." },
  ];
  return phases[phaseIndex];
};

const analyzeConditions = (data, spot, moon) => {
  let score = 50;
  const pros = [];
  const cons = [];
  const species = [];
  let baits = [];
  let timeAdvice = "Buscar los repuntes de marea (Pleamar o Bajamar).";
  let tackle = { line: "", rig: "", sinker: "", reason: "" };

  const { waveHeight, wavePeriod, windSpeed, pressure, temp } = data;
  const isSheltered = spot.isSheltered;

  if (moon.type === "viva") {
    score += 10;
    pros.push("Mareas Vivas: Mayor movimiento de nutrientes.");
  } else if (moon.type === "muerta") {
    score -= 5;
    cons.push("Mareas Muertas: Menor actividad alimenticia en la orilla.");
  }

  if (waveHeight < 0.5) {
    if (!isSheltered) score -= 15;
    cons.push("Aguas muy calmadas y claras. Las especies desconfiarán.");
    tackle = {
      line: "Fino (0.14mm - 0.18mm) con puente cónico.",
      rig: "Cametas extra largas (>1.5m) de fluorocarbono (0.20-0.22mm) para máxima invisibilidad.",
      sinker: "Plomo Bala o Portugués aerodinámico (100g - 120g).",
      reason:
        "Las aguas claras obligan a afinar los hilos para no ser vistos y lanzar extremadamente lejos.",
    };
    if (spot.aptitudes.dorada) {
      if (!isSheltered)
        pros.push("Opciones de Dorada a larga distancia en arenales.");
      species.push("Dorada", "Herrera");
      baits.push("Tita de palangre", "Cangrejo verde", "Catalana");
      timeAdvice = "Horas centrales del día con sol.";
    }
    if (isSheltered && spot.aptitudes.lubina) {
      species.push("Lubina (Ría)");
      baits.push("Cangrejo vivo", "Muérgo");
    }
  } else if (waveHeight >= 0.5 && waveHeight <= 1.5) {
    score += 30;
    pros.push(
      "Condiciones de ola óptimas. Espuma perfecta para que cacen sin comprometer el aparejo."
    );
    tackle = {
      line: "Medio (0.18mm - 0.25mm) con puente cónico.",
      rig: "Bajo de urfe. Cameta fluorocarbono 0.30mm (1.2m).",
      sinker: "Plomo de Pirámide suave o Portugués (120g - 130g).",
      reason:
        "El mar empuja. Se requiere plomo con agarre en la arena y cameta que no se enrede con la turbulencia.",
    };
    if (spot.aptitudes.lubina) species.push("Lubina");
    if (spot.aptitudes.sargo) species.push("Sargo");
    if (spot.aptitudes.dorada && waveHeight < 1.0) species.push("Dorada");
    baits.push("Sardina", "Choco", "Americano", "Navaja");
    timeAdvice = "Últimas 3 horas de subida y primeras de bajada. Alba/Ocaso.";
  } else if (waveHeight > 1.5 && waveHeight <= 2.5) {
    if (!isSheltered) score += 5;
    pros.push(
      "Mar de fondo considerable. Ideal para buscar piezas de gran porte en la espuma."
    );
    if (!isSheltered) cons.push("Requiere dominio técnico y equipos potentes.");
    tackle = {
      line: "Grueso directo (0.35mm - 0.40mm) o trenzado grueso.",
      rig: "Urfe extra corto. Cameta única, muy corta (0.5m) y rígida (0.40mm+).",
      sinker: "Plomo de Grapa (130g - 150g).",
      reason:
        "La grapa ancla el cebo en la zona de espuma frente a la resaca. Gametas cortas y rígidas evitan enredos.",
    };
    if (spot.aptitudes.sargo) species.push("Sargo Picudo");
    if (spot.aptitudes.lubina) species.push("Gran Lubina");
    baits.push("Pata de pulpo", "Sardina entera", "Muergo entero");
    timeAdvice =
      "Pescar exclusivamente en los momentos de menor flujo (repunte exacto).";
  } else {
    if (isSheltered) {
      score += 40;
      pros.push(
        "¡TEMPORAL EN MAR ABIERTO! Las grandes Lubinas y Doradas se refugian en esta ría/puerto hoy. Es el escenario ideal."
      );
      tackle = {
        line: "Medio/Fuerte (0.25mm - 0.30mm) por riesgo a roces con estructuras.",
        rig: "Bajos de 1 o 2 anzuelos, pegados al fondo.",
        sinker:
          "Plomo de varilla, pera o grapa suave (según la corriente vaciante de la ría).",
        reason:
          "Pescamos al refugio del gran oleaje exterior, pero las corrientes internas del estuario pueden ser fuertes.",
      };
      species.push("Lubina", "Sargo", "Dorada");
      baits.push("Cangrejo de ría", "Choco", "Macizo/Sardina");
    } else {
      score -= 40;
      cons.push(
        `¡Alerta! Oleaje excesivo (${waveHeight}m). Pesca en playa abierta IMPRACTICABLE y peligrosa.`
      );
      tackle = {
        line: "-",
        rig: "-",
        sinker: "-",
        reason:
          "Condiciones extremas. Busca escenarios marcados como Ría o Puerto.",
      };
    }
  }

  if (windSpeed > 25) {
    if (isSheltered) score -= 10;
    else score -= 20;
    cons.push(
      `Viento fuerte (${Math.round(
        windSpeed
      )} km/h). Restará metros de lance y falseará picadas.`
    );
  }

  if (pressure > 1020) score += 5;
  else if (pressure < 1010) {
    score -= 5;
    cons.push("Bajas presiones (borrasca/inestabilidad).");
  }

  score = Math.max(0, Math.min(100, score));
  if (species.length === 0) species.push("Actividad residual");

  return { score, pros, cons, species, baits, timeAdvice, tackle };
};

export default function App() {
  // SISTEMA DE SEGURIDAD PRIVADO
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [pinCode, setPinCode] = useState("");
  const [pinError, setPinError] = useState(false);

  // ---> NUEVA CONTRASEÑA 2308 <---
  const SECRET_PIN = "2308";

  // Estado general de la app
  const [spotsData, setSpotsData] = useState([]);
  const [selectedSpot, setSelectedSpot] = useState(null);
  const [loading, setLoading] = useState(true);
  const [moonPhase, setMoonPhase] = useState(null);
  const [activeTab, setActiveTab] = useState("home");

  useEffect(() => {
    const savedAuth = localStorage.getItem("surfcaster_auth_granted");
    if (savedAuth === "true") {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    if (pinCode === SECRET_PIN) {
      setIsAuthenticated(true);
      localStorage.setItem("surfcaster_auth_granted", "true");
    } else {
      setPinError(true);
      setPinCode("");
      setTimeout(() => setPinError(false), 2000);
    }
  };

  const fetchRealData = async () => {
    if (!isAuthenticated) return;
    setLoading(true);
    const moon = getMoonPhase();
    setMoonPhase(moon);

    try {
      const updatedSpots = await Promise.all(
        SPOTS.map(async (spot) => {
          const marineUrl = `https://marine-api.open-meteo.com/v1/marine?latitude=${spot.lat}&longitude=${spot.lon}&current=wave_height,wave_period`;
          const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${spot.lat}&longitude=${spot.lon}&current=temperature_2m,surface_pressure,wind_speed_10m`;

          const [marineRes, weatherRes] = await Promise.all([
            fetch(marineUrl).then((res) => res.json()),
            fetch(weatherUrl).then((res) => res.json()),
          ]);

          const currentData = {
            waveHeight: marineRes.current.wave_height,
            wavePeriod: marineRes.current.wave_period,
            temp: weatherRes.current.temperature_2m,
            pressure: weatherRes.current.surface_pressure,
            windSpeed: weatherRes.current.wind_speed_10m,
          };

          const analysis = analyzeConditions(currentData, spot, moon);
          return { ...spot, currentData, analysis };
        })
      );

      updatedSpots.sort((a, b) => b.analysis.score - a.analysis.score);
      setSpotsData(updatedSpots);
    } catch (err) {
      console.error("Error obteniendo datos meteorológicos:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) fetchRealData();
  }, [isAuthenticated]);

  const getScoreColor = (score) => {
    if (score >= 75) return "text-emerald-500";
    if (score >= 50) return "text-amber-500";
    return "text-rose-500";
  };

  // PANTALLA DE LOGIN (Cerradura)
  if (!isAuthenticated) {
    return (
      <div className="flex flex-col h-screen bg-[#0F172A] items-center justify-center p-6 text-white overflow-hidden relative">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1518503856114-142f9b2d83c3?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-10 pointer-events-none" />

        <div className="relative z-10 w-full max-w-sm bg-slate-900/80 backdrop-blur-xl p-8 rounded-3xl border border-slate-700 shadow-2xl flex flex-col items-center">
          <div className="w-16 h-16 bg-blue-600/20 rounded-full flex items-center justify-center mb-6 border border-blue-500/50">
            <Lock className="text-blue-400" size={32} />
          </div>

          <h1 className="text-2xl font-black tracking-tight mb-2">
            Acceso Privado
          </h1>
          <p className="text-sm text-slate-400 text-center mb-8">
            Esta aplicación de análisis oceanográfico es de uso exclusivo.
          </p>

          <form onSubmit={handleLogin} className="w-full flex flex-col gap-4">
            <div>
              <input
                type="password"
                inputMode="numeric"
                placeholder="Introduce tu PIN"
                value={pinCode}
                onChange={(e) => setPinCode(e.target.value)}
                className={`w-full bg-slate-950 border ${
                  pinError
                    ? "border-rose-500 text-rose-500"
                    : "border-slate-700 text-white"
                } rounded-xl px-5 py-4 text-center text-xl tracking-[0.5em] focus:outline-none focus:border-blue-500 transition-colors`}
              />
              {pinError && (
                <p className="text-rose-500 text-xs text-center mt-2 font-bold animate-pulse">
                  PIN INCORRECTO
                </p>
              )}
            </div>
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-xl transition shadow-lg shadow-blue-900/50"
            >
              DESBLOQUEAR
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen bg-[#0F172A] text-slate-200 font-sans overflow-hidden">
      {/* HEADER */}
      {!selectedSpot && (
        <header className="px-6 py-5 bg-[#0F172A] flex justify-between items-center z-10 sticky top-0 border-b border-slate-800">
          <div>
            <h1 className="text-2xl font-black text-white tracking-tight flex items-center gap-2">
              <Crosshair className="text-blue-500" size={26} strokeWidth={3} />
              SURFCASTER
            </h1>
            <p className="text-[10px] text-slate-400 uppercase tracking-widest mt-1">
              Catálogo Cantabria MAX
            </p>
          </div>
          {activeTab === "home" && (
            <button
              onClick={fetchRealData}
              className={`p-3 rounded-full bg-slate-800 hover:bg-slate-700 transition shadow-lg ${
                loading ? "animate-spin" : ""
              }`}
            >
              <RefreshCw size={20} className="text-blue-400" />
            </button>
          )}
        </header>
      )}

      {/* CONTENIDO PRINCIPAL */}
      <main className="flex-1 overflow-y-auto relative scroll-smooth">
        {/* PESTAÑA 1: LISTADO DE ESCENARIOS */}
        {activeTab === "home" && !selectedSpot && (
          <div className="px-4 py-4 pb-24 space-y-6">
            {moonPhase && (
              <div className="bg-slate-900 border border-slate-700 p-4 rounded-xl flex items-center gap-5">
                <div className="text-4xl">{moonPhase.icon}</div>
                <div>
                  <h3 className="font-bold text-white text-md leading-tight">
                    {moonPhase.name}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">
                    {moonPhase.effect}
                  </p>
                </div>
              </div>
            )}

            <div className="flex justify-between items-end px-1">
              <h2 className="text-lg font-bold text-white">
                Ranking de Escenarios
              </h2>
              <span className="text-xs text-slate-500">
                {SPOTS.length} ubicaciones
              </span>
            </div>

            {loading ? (
              <div className="flex flex-col items-center justify-center py-20 text-slate-500">
                <Anchor
                  className="animate-pulse mb-4 text-slate-600"
                  size={40}
                />
                <p className="text-sm">
                  Analizando {SPOTS.length} ubicaciones en Cantabria...
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {spotsData.map((spot) => (
                  <div
                    key={spot.id}
                    onClick={() => setSelectedSpot(spot)}
                    className="bg-slate-900 rounded-xl overflow-hidden border border-slate-800 shadow-lg cursor-pointer hover:border-blue-500/50 transition-colors"
                  >
                    <div className="flex h-32">
                      <div className="w-1/3 relative overflow-hidden bg-slate-800">
                        <div className="absolute inset-0 z-10 bg-gradient-to-r from-transparent to-slate-900 pointer-events-none" />
                        <iframe
                          src={`https://maps.google.com/maps?q=${spot.lat},${spot.lon}&t=k&z=13&ie=UTF8&iwloc=&output=embed`}
                          className="absolute w-[150%] h-[150%] -top-[25%] -left-[25%] border-0 opacity-80 pointer-events-none"
                          title={`Mapa de ${spot.name}`}
                          loading="lazy"
                        />
                        {spot.isSheltered && (
                          <div className="absolute top-2 left-2 z-20 bg-blue-600/90 backdrop-blur px-2 py-0.5 rounded text-[8px] font-bold text-white uppercase tracking-wider shadow">
                            Refugio
                          </div>
                        )}
                      </div>

                      <div className="w-2/3 p-4 flex flex-col justify-between">
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="text-[10px] text-blue-400 font-bold uppercase tracking-wider mb-0.5">
                              {spot.municipality}
                            </p>
                            <h3 className="font-bold text-white text-base leading-tight line-clamp-1">
                              {spot.name}
                            </h3>
                          </div>
                          <span
                            className={`text-xl font-black ${getScoreColor(
                              spot.analysis.score
                            )}`}
                          >
                            {spot.analysis.score}
                          </span>
                        </div>

                        <div className="flex gap-2 text-[10px] font-medium mt-2">
                          <span className="flex items-center gap-1 bg-slate-950 text-slate-300 px-2 py-1 rounded border border-slate-800">
                            <Waves size={10} className="text-blue-400" />{" "}
                            {spot.currentData.waveHeight}m
                          </span>
                          <span className="flex items-center gap-1 bg-slate-950 text-slate-300 px-2 py-1 rounded border border-slate-800">
                            <Wind size={10} className="text-teal-400" />{" "}
                            {Math.round(spot.currentData.windSpeed)}km/h
                          </span>
                        </div>

                        <div className="mt-2 text-xs text-slate-400 flex items-center justify-between">
                          <span className="truncate">
                            Target int:{" "}
                            <span className="text-slate-200">
                              {spot.analysis.species[0]}
                            </span>
                          </span>
                          <ArrowRight size={14} className="text-slate-600" />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* VISTA DETALLE DEL ESCENARIO */}
        {activeTab === "home" && selectedSpot && (
          <SpotDetails
            spot={selectedSpot}
            onBack={() => setSelectedSpot(null)}
            getScoreColor={getScoreColor}
          />
        )}

        {/* PESTAÑA 2: CONSULTORIO */}
        {activeTab === "expert" && <ExpertChat />}
      </main>

      {/* BARRA DE NAVEGACIÓN INFERIOR */}
      {!selectedSpot && (
        <nav className="bg-[#0F172A] border-t border-slate-800 pb-safe absolute bottom-0 w-full z-30">
          <div className="flex justify-around items-center h-16">
            <button
              onClick={() => setActiveTab("home")}
              className={`flex flex-col items-center justify-center w-full h-full transition-colors ${
                activeTab === "home"
                  ? "text-blue-400"
                  : "text-slate-500 hover:text-slate-300"
              }`}
            >
              <LayoutGrid size={22} />
              <span className="text-[10px] mt-1 font-bold tracking-wider">
                ESTADO REAL
              </span>
            </button>
            <button
              onClick={() => setActiveTab("expert")}
              className={`flex flex-col items-center justify-center w-full h-full transition-colors ${
                activeTab === "expert"
                  ? "text-blue-400"
                  : "text-slate-500 hover:text-slate-300"
              }`}
            >
              <MessageSquare size={22} />
              <span className="text-[10px] mt-1 font-bold tracking-wider">
                CONSULTORIO
              </span>
            </button>
          </div>
        </nav>
      )}
    </div>
  );
}

// --- COMPONENTE: DETALLE DEL ESCENARIO ---
function SpotDetails({ spot, onBack, getScoreColor }) {
  const { currentData, analysis } = spot;
  const { waveHeight, wavePeriod, windSpeed, pressure, temp } = currentData;
  const { score, pros, cons, species, baits, timeAdvice, tackle } = analysis;

  return (
    <div className="absolute inset-0 bg-[#0F172A] flex flex-col z-40 overflow-hidden">
      <header className="relative h-64 flex-shrink-0 border-b border-slate-800 overflow-hidden bg-slate-900">
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/70 to-transparent pointer-events-none" />

        <iframe
          src={`https://maps.google.com/maps?q=${spot.lat},${spot.lon}&t=k&z=15&ie=UTF8&iwloc=&output=embed`}
          className="absolute inset-0 w-[120%] h-[120%] -top-[10%] -left-[10%] border-0 opacity-60 pointer-events-none"
          title={`Mapa satélite de ${spot.name}`}
          loading="lazy"
        />

        <button
          onClick={onBack}
          className="absolute top-4 left-4 p-2.5 bg-[#0F172A]/80 rounded-full text-white backdrop-blur border border-slate-700/50 z-20 hover:bg-slate-800 transition"
        >
          <ChevronLeft size={24} />
        </button>

        <div className="absolute bottom-4 left-5 right-5 flex justify-between items-end z-20 pointer-events-none">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <p className="text-blue-400 text-[10px] font-bold uppercase tracking-widest">
                {spot.municipality}
              </p>
              {spot.isSheltered && (
                <span className="bg-blue-600/80 px-1.5 py-0.5 rounded text-[8px] font-bold text-white uppercase tracking-wider">
                  Refugio
                </span>
              )}
            </div>
            <h1 className="text-2xl font-black text-white leading-tight">
              {spot.name}
            </h1>
          </div>
          <div className="flex flex-col items-center bg-slate-900 px-3 py-2 rounded-xl border border-slate-700">
            <span
              className={`text-2xl font-black leading-none ${getScoreColor(
                score
              )}`}
            >
              {score}
            </span>
            <span className="text-[9px] text-slate-400 font-bold uppercase mt-1">
              S-Score
            </span>
          </div>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto px-4 py-5 space-y-6">
        <section>
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-3">
            Lecturas (Open-Meteo)
          </h3>
          <div className="grid grid-cols-4 gap-2">
            <div className="bg-slate-900 border border-slate-800 rounded-lg p-2 text-center">
              <Waves size={16} className="text-blue-400 mx-auto mb-1" />
              <p className="text-base font-bold text-white">
                {waveHeight}
                <span className="text-[10px] text-slate-500 font-normal">
                  m
                </span>
              </p>
              <p className="text-[9px] text-slate-400">{wavePeriod}s</p>
            </div>
            <div className="bg-slate-900 border border-slate-800 rounded-lg p-2 text-center flex flex-col justify-center">
              <Wind size={16} className="text-teal-400 mx-auto mb-1" />
              <p className="text-base font-bold text-white leading-none">
                {Math.round(windSpeed)}
                <span className="text-[10px] text-slate-500 font-normal">
                  km/h
                </span>
              </p>
            </div>
            <div className="bg-slate-900 border border-slate-800 rounded-lg p-2 text-center flex flex-col justify-center">
              <Gauge size={16} className="text-purple-400 mx-auto mb-1" />
              <p className="text-base font-bold text-white leading-none">
                {Math.round(pressure)}
                <span className="text-[10px] text-slate-500 font-normal">
                  hPa
                </span>
              </p>
            </div>
            <div className="bg-slate-900 border border-slate-800 rounded-lg p-2 text-center flex flex-col justify-center">
              <Thermometer size={16} className="text-rose-400 mx-auto mb-1" />
              <p className="text-base font-bold text-white leading-none">
                {Math.round(temp)}°
              </p>
            </div>
          </div>
        </section>

        <div className="bg-slate-900/50 rounded p-3 border border-slate-800 flex gap-3 items-center">
          <MapPin size={16} className="text-slate-500" />
          <p className="text-xs text-slate-300">
            <strong>Fondo:</strong> {spot.bottomType}
          </p>
        </div>

        <section className="bg-slate-900 rounded-xl border border-slate-800 p-4">
          <h3 className="text-sm font-bold text-white mb-3">
            Análisis de viabilidad
          </h3>
          <div className="space-y-2 text-sm">
            {pros.map((pro, i) => (
              <div key={i} className="flex items-start gap-2">
                <CheckCircle
                  size={16}
                  className="text-emerald-500 flex-shrink-0 mt-0.5"
                />
                <p className="text-slate-300">{pro}</p>
              </div>
            ))}
            {cons.map((con, i) => (
              <div key={i} className="flex items-start gap-2">
                <AlertTriangle
                  size={16}
                  className="text-rose-500 flex-shrink-0 mt-0.5"
                />
                <p className="text-slate-300">{con}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-slate-900 rounded-xl border border-slate-800 p-4">
          <div className="flex items-center gap-2 mb-3">
            <Fish className="text-blue-400" size={18} />
            <h3 className="text-sm font-bold text-white">Objetivos y Cebo</h3>
          </div>
          <div className="space-y-3">
            <div>
              <p className="text-[10px] text-slate-400 font-bold uppercase mb-1">
                Especies Probables
              </p>
              <div className="flex flex-wrap gap-2">
                {species.map((s) => (
                  <span
                    key={s}
                    className="bg-slate-950 text-slate-200 px-3 py-1 rounded text-xs border border-slate-800"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <p className="text-[10px] text-slate-400 font-bold uppercase mb-1">
                Cebos Recomendados
              </p>
              <div className="flex flex-wrap gap-2">
                {baits.map((b) => (
                  <span
                    key={b}
                    className="bg-slate-800 text-teal-100 px-3 py-1 rounded text-xs"
                  >
                    {b}
                  </span>
                ))}
              </div>
            </div>
            <div className="bg-[#0F172A] p-2.5 rounded border border-slate-800 flex gap-3 items-start mt-2">
              <Clock
                size={16}
                className="text-amber-400 flex-shrink-0 mt-0.5"
              />
              <p className="text-xs text-slate-300 font-medium leading-relaxed">
                {timeAdvice}
              </p>
            </div>
          </div>
        </section>

        {score > 10 && (
          <section className="bg-slate-900 rounded-xl border border-slate-800 p-4 mb-8">
            <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
              <Anchor size={18} className="text-slate-500" /> Configuración de
              Aparejo
            </h3>

            <div className="space-y-3">
              <div className="bg-[#0F172A] p-3 rounded border border-slate-800">
                <span className="text-[10px] text-blue-500 font-black uppercase tracking-wider block mb-1">
                  Sedal Principal
                </span>
                <p className="text-sm text-slate-200">{tackle.line}</p>
              </div>
              <div className="bg-[#0F172A] p-3 rounded border border-slate-800">
                <span className="text-[10px] text-teal-500 font-black uppercase tracking-wider block mb-1">
                  Bajo / Gametas
                </span>
                <p className="text-sm text-slate-200">{tackle.rig}</p>
              </div>
              <div className="bg-[#0F172A] p-3 rounded border border-slate-800">
                <span className="text-[10px] text-purple-500 font-black uppercase tracking-wider block mb-1">
                  Plomo Fondeo
                </span>
                <p className="text-sm text-slate-200">{tackle.sinker}</p>
              </div>

              <div className="mt-4 border-t border-slate-800 pt-3 flex gap-2">
                <HelpCircle
                  size={16}
                  className="text-slate-500 flex-shrink-0 mt-0.5"
                />
                <p className="text-xs text-slate-400 italic leading-relaxed">
                  <span className="font-semibold text-slate-300">
                    Justificación Técnica:
                  </span>{" "}
                  {tackle.reason}
                </p>
              </div>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

// --- CONSULTORIO EXPERTO ---
function ExpertChat() {
  const [messages, setMessages] = useState([
    {
      role: "ai",
      text: "¡Hola! Soy tu asistente técnico de surfcasting en Cantabria. Pregúntame dudas sobre nudos, diámetro de hilos, uso de plomos de grapa, cebos específicos o lectura del mar.",
    },
  ]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef(null);

  const scrollToBottom = () =>
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const generateAIResponse = (userText) => {
    const q = userText.toLowerCase();
    if (q.includes("nudo") || q.includes("puente") || q.includes("empalmar"))
      return "Para empalmar tu línea madre (ej. 0.16mm) al puente cónico (0.57mm), usa el **Nudo Mahin** o el **Nudo de Sangre (Blood Knot)**. Recuerda siempre lubricar con saliva antes de apretar para no quemar el nylon.";
    if (q.includes("anzuelo") || q.includes("tamaño"))
      return "El tamaño del anzuelo depende del volumen del cebo. Para gusano fino (Catalana): anzuelos nº 6-4 de ojal largo. Para cebos gruesos (Sardina, Choco, Pulpo): anzuelos tipo Chinu o Pico de Loro nº 1 al 2/0.";
    if (q.includes("lance") || q.includes("lejos") || q.includes("distancia"))
      return "Para lances extremos: 1. Línea madre muy fina (0.14mm-0.16mm). 2. Plomo aerodinámico tipo Bala o Portugués. 3. Cebo aerodinámico (bien licrado). 4. Técnica de lance OTG (Media Vuelta).";
    if (q.includes("lubina") || q.includes("robalo"))
      return "Busca zonas de espuma blanca y aguas batidas (olas de 1.0m a 2.0m). Cebos mortales en el Cantábrico: Sardina bien licrada, choco (sepia) y pata de pulpo. Pican mejor al amanecer o anochecer.";
    if (q.includes("dorada"))
      return "Condiciones opuestas a la lubina: aguas calmadas, arena fina y horas de luz y calor. Es muy desconfiada, usa cametas muy largas de fluorocarbono (hasta 2 metros). Cebo: Tita de palangre, muergo o cangrejo verde sin patas traseras.";
    if (q.includes("grapa") || q.includes("corriente"))
      return "El plomo de grapa es obligatorio con fuerte resaca frontal o corrientes laterales fuertes (ola > 1.5m). Se clava en la arena evitando que la marea te saque el aparejo. Úsalo siempre con gametas cortas y gruesas para que no se te enreden los hilos en los alambres.";
    return "La norma general es: Con el mar en calma, hilos finos, plomos aerodinámicos y cebos pequeños para lanzar lejos. Con la mar fuerte, hilos gruesos, plomos de grapa y cebos voluminosos (sardina/pulpo) pescando más cerca (en la espuma). ¿Qué cebo o especie tienes en mente?";
  };

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    const userMsg = { role: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { role: "ai", text: generateAIResponse(userMsg.text) },
      ]);
    }, 500);
  };

  return (
    <div className="absolute inset-0 bg-[#0F172A] flex flex-col z-20 pb-16">
      <div className="bg-slate-900 p-4 border-b border-slate-800 flex items-center gap-3">
        <div className="w-10 h-10 bg-blue-900/40 rounded-full flex items-center justify-center border border-blue-500/50">
          <MessageSquare className="text-blue-400" size={20} />
        </div>
        <div>
          <h2 className="text-white font-bold text-sm">Consultorio Técnico</h2>
          <p className="text-xs text-emerald-400 flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-emerald-400"></span>{" "}
            Operativo
          </p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`flex ${
              msg.role === "user" ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`max-w-[85%] rounded-2xl p-3.5 text-sm shadow-md ${
                msg.role === "user"
                  ? "bg-blue-600 text-white rounded-br-sm"
                  : "bg-slate-800 text-slate-200 rounded-bl-sm border border-slate-700"
              }`}
            >
              {msg.text.split("\n").map((line, j) => {
                const parts = line.split(/(\*\*.*?\*\*)/).map((part, k) => {
                  if (part.startsWith("**") && part.endsWith("**"))
                    return (
                      <strong key={k} className="text-white font-bold">
                        {part.slice(2, -2)}
                      </strong>
                    );
                  return part;
                });
                return (
                  <span key={j} className="block mb-1 leading-relaxed">
                    {parts}
                  </span>
                );
              })}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <form
        onSubmit={handleSend}
        className="p-3 bg-slate-900 border-t border-slate-800 flex gap-2"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Escribe tu duda técnica..."
          className="flex-1 bg-slate-950 border border-slate-700 rounded-full px-4 py-2.5 text-sm text-white focus:outline-none focus:border-blue-500"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white p-2 w-11 h-11 rounded-full flex items-center justify-center hover:bg-blue-500 transition"
        >
          <Send size={18} className="ml-0.5" />
        </button>
      </form>
    </div>
  );
}
