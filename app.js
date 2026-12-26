(() => {
  'use strict';

  // ============================================================
  // PREMIUM DUOTONE CATEGORY ICONS & WORD BANKS (168 subtle hints)
  // ============================================================
  const BUILTIN_CATEGORIES = [
    {
      id: 'arg',
      name: 'Cultura Argenta',
      color: '#5ba8d8',
      tint: 'rgba(91, 168, 216, 0.16)',
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="4.3" fill="currentColor" fill-opacity="0.24"/>
        <path d="M12 2.4v2.3M12 19.3v2.3M2.4 12h2.3M19.3 12h2.3M5.2 5.2l1.6 1.6M17.2 17.2l1.6 1.6M18.8 5.2l-1.6 1.6M6.8 17.2l-1.6 1.6"/>
      </svg>`,
      words: [
        { w: 'Mate', h: 'Ronda' },
        { w: 'Asado', h: 'Domingo' },
        { w: 'Obelisco', h: 'Encuentro' },
        { w: 'Dulce de leche', h: 'Tarde' },
        { w: 'Colectivo', h: 'Ventanilla' },
        { w: 'Truco', h: 'Mentira' },
        { w: 'Milanesa', h: 'Clásico' },
        { w: 'Empanada', h: 'Docena' },
        { w: 'Choripán', h: 'Aroma' },
        { w: 'Subte', h: 'Apuro' },
        { w: 'Fernet', h: 'Medida' },
        { w: 'Alfajor', h: 'Antojo' },
        { w: 'Tango', h: 'Nostalgia' },
        { w: 'Quincho', h: 'Reunión' },
        { w: 'Boliche', h: 'Madrugada' },
        { w: 'Medialuna', h: 'Mañana' },
        { w: 'Chimichurri', h: 'Toque' },
        { w: 'Bombilla', h: 'Metal' },
        { w: 'Previa', h: 'Música' },
        { w: 'Sobremesa', h: 'Tiempo' },
        { w: 'Siesta', h: 'Persiana' },
        { w: 'Feriado', h: 'Plan' },
        { w: 'Tribuna', h: 'Euforia' },
        { w: 'Carpincho', h: 'Calma' },
        { w: 'Chipa', h: 'Viaje' },
        { w: 'Tereré', h: 'Sombra' },
        { w: 'Birra', h: 'Brindis' },
        { w: 'Parrilla', h: 'Calor' }
      ]
    },
    {
      id: 'food',
      name: 'Comida',
      color: '#e59a42',
      tint: 'rgba(229, 154, 66, 0.16)',
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        <path d="M4 16.5a8 8 0 0 1 16 0Z" fill="currentColor" fill-opacity="0.22"/>
        <path d="M2.5 16.5h19"/>
        <path d="M6.5 19.5h11"/>
        <path d="M12 8.5V6"/>
        <circle cx="12" cy="5.2" r="1.1" fill="currentColor" stroke="none"/>
      </svg>`,
      words: [
        { w: 'Pizza', h: 'Viernes' },
        { w: 'Sushi', h: 'Detalle' },
        { w: 'Hamburguesa', h: 'Rápido' },
        { w: 'Helado', h: 'Excusa' },
        { w: 'Tacos', h: 'Servilleta' },
        { w: 'Ñoquis', h: 'Tradición' },
        { w: 'Chocolate', h: 'Pausa' },
        { w: 'Café', h: 'Rutina' },
        { w: 'Pochoclo', h: 'Ruido' },
        { w: 'Tostado', h: 'Merienda' },
        { w: 'Tortilla', h: 'Paciencia' },
        { w: 'Flan', h: 'Infancia' },
        { w: 'Tiramisú', h: 'Sobremesa' },
        { w: 'Licuado', h: 'Fresco' },
        { w: 'Locro', h: 'Abundante' },
        { w: 'Ravioles', h: 'Domingo' },
        { w: 'Picada', h: 'Charla' },
        { w: 'Panqueques', h: 'Doblez' },
        { w: 'Ensalada', h: 'Liviano' },
        { w: 'Guiso', h: 'Cuchara' },
        { w: 'Croissant', h: 'Vitrina' },
        { w: 'Waffles', h: 'Desayuno' }
      ]
    },
    {
      id: 'places',
      name: 'Lugares',
      color: '#38b885',
      tint: 'rgba(56, 184, 133, 0.16)',
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        <path d="M12 21s-7-6.4-7-11.5a7 7 0 0 1 14 0C19 14.6 12 21 12 21Z" fill="currentColor" fill-opacity="0.22"/>
        <circle cx="12" cy="9.5" r="2.6" fill="var(--surface)"/>
      </svg>`,
      words: [
        { w: 'Playa', h: 'Horizonte' },
        { w: 'Hospital', h: 'Blanco' },
        { w: 'Escuela', h: 'Pasillo' },
        { w: 'Cine', h: 'Silencio' },
        { w: 'Aeropuerto', h: 'Espera' },
        { w: 'Supermercado', h: 'Lista' },
        { w: 'Gimnasio', h: 'Constancia' },
        { w: 'Biblioteca', h: 'Orden' },
        { w: 'Museo', h: 'Paso lento' },
        { w: 'Plaza', h: 'Sombra' },
        { w: 'Estadio', h: 'Coro' },
        { w: 'Banco', h: 'Paciencia' },
        { w: 'Farmacia', h: 'Esquina' },
        { w: 'Peluquería', h: 'Charla' },
        { w: 'Camping', h: 'Mosquitos' },
        { w: 'Montaña', h: 'Eco' },
        { w: 'Casino', h: 'Madrugada' },
        { w: 'Hotel', h: 'Temporal' },
        { w: 'Shopping', h: 'Aire' },
        { w: 'Teatro', h: 'Reserva' },
        { w: 'Estación de servicio', h: 'Ruta' },
        { w: 'Cementerio', h: 'Tiempo' }
      ]
    },
    {
      id: 'sports',
      name: 'Deportes',
      color: '#5fb8c7',
      tint: 'rgba(95, 184, 199, 0.16)',
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="14" r="6.5" fill="currentColor" fill-opacity="0.22"/>
        <path d="M8.5 3.5h7L14 8.2h-4L8.5 3.5Z" fill="currentColor" fill-opacity="0.14"/>
        <path d="m12 11.4.85 1.72 1.9.28-1.38 1.34.33 1.9-1.7-.9-1.7.9.33-1.9-1.38-1.34 1.9-.28.85-1.72Z" fill="currentColor" stroke="none"/>
      </svg>`,
      words: [
        { w: 'Fútbol', h: 'Multitud' },
        { w: 'Tenis', h: 'Respeto' },
        { w: 'Básquet', h: 'Ritmo' },
        { w: 'Natación', h: 'Respiración' },
        { w: 'Vóley', h: 'Coordinación' },
        { w: 'Boxeo', h: 'Resistencia' },
        { w: 'Rugby', h: 'Unión' },
        { w: 'Hockey', h: 'Agilidad' },
        { w: 'Ciclismo', h: 'Viento' },
        { w: 'Golf', h: 'Calma' },
        { w: 'Surf', h: 'Espera' },
        { w: 'Ping-pong', h: 'Velocidad' },
        { w: 'Ajedrez', h: 'Estrategia' },
        { w: 'Pádel', h: 'Rebote' },
        { w: 'Skate', h: 'Estilo' },
        { w: 'Escalada', h: 'Confianza' },
        { w: 'Handball', h: 'Potencia' },
        { w: 'Karate', h: 'Disciplina' }
      ]
    },
    {
      id: 'animals',
      name: 'Animales',
      color: '#d9b44a',
      tint: 'rgba(217, 180, 74, 0.16)',
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        <ellipse cx="7.4" cy="7.8" rx="1.9" ry="2.4" transform="rotate(-18 7.4 7.8)" fill="currentColor" fill-opacity="0.24"/>
        <ellipse cx="12" cy="5.6" rx="1.9" ry="2.5" fill="currentColor" fill-opacity="0.24"/>
        <ellipse cx="16.6" cy="7.8" rx="1.9" ry="2.4" transform="rotate(18 16.6 7.8)" fill="currentColor" fill-opacity="0.24"/>
        <path d="M12 11c3.2 0 5.6 2.6 5.6 5.5 0 2-1.4 3.4-3.2 3.4-.9 0-1.6-.4-2.4-.4s-1.5.4-2.4.4c-1.8 0-3.2-1.4-3.2-3.4C6.4 13.6 8.8 11 12 11Z" fill="currentColor" fill-opacity="0.24"/>
      </svg>`,
      words: [
        { w: 'Perro', h: 'Compañía' },
        { w: 'Gato', h: 'Independencia' },
        { w: 'Elefante', h: 'Peso' },
        { w: 'Tiburón', h: 'Silencio' },
        { w: 'Pingüino', h: 'Grupo' },
        { w: 'León', h: 'Territorio' },
        { w: 'Jirafa', h: 'Perspectiva' },
        { w: 'Pulpo', h: 'Ingenio' },
        { w: 'Águila', h: 'Distancia' },
        { w: 'Delfín', h: 'Juego' },
        { w: 'Caballo', h: 'Nobleza' },
        { w: 'Tortuga', h: 'Constancia' },
        { w: 'Canguro', h: 'Impulso' },
        { w: 'Panda', h: 'Calma' },
        { w: 'Serpiente', h: 'Paciencia' },
        { w: 'Búho', h: 'Atención' },
        { w: 'Cocodrilo', h: 'Inmovilidad' },
        { w: 'Flamenco', h: 'Equilibrio' },
        { w: 'Koala', h: 'Tranquilidad' },
        { w: 'Murciélago', h: 'Oscuridad' }
      ]
    },
    {
      id: 'movies',
      name: 'Cine y Series',
      color: '#e25f58',
      tint: 'rgba(226, 95, 88, 0.16)',
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        <rect x="3.2" y="9" width="17.6" height="11" rx="2.4" fill="currentColor" fill-opacity="0.22"/>
        <path d="M3.2 9 20 5l1 4H3.2Z" fill="currentColor" fill-opacity="0.12"/>
        <path d="m7.5 8 1.8-2.4M12.8 6.8l1.8-2.4"/>
        <path d="m10.5 12.2 4.2 2.4-4.2 2.4v-4.8Z" fill="currentColor" stroke="none"/>
      </svg>`,
      words: [
        { w: 'Titanic', h: 'Memoria' },
        { w: 'Harry Potter', h: 'Destino' },
        { w: 'Star Wars', h: 'Legado' },
        { w: 'Batman', h: 'Doble vida' },
        { w: 'Los Simpson', h: 'Costumbre' },
        { w: 'Stranger Things', h: 'Nostalgia' },
        { w: 'Toy Story', h: 'Crecer' },
        { w: 'Jurassic Park', h: 'Ambición' },
        { w: 'Shrek', h: 'Apariencia' },
        { w: 'Spider-Man', h: 'Culpa' },
        { w: 'Friends', h: 'Rutina' },
        { w: 'Breaking Bad', h: 'Cambio' },
        { w: 'La Casa de Papel', h: 'Plan' },
        { w: 'Matrix', h: 'Duda' },
        { w: 'Rocky', h: 'Orgullo' },
        { w: 'Intensamente', h: 'Etapa' },
        { w: 'El Rey León', h: 'Herencia' },
        { w: 'Avatar', h: 'Origen' },
        { w: 'El Padrino', h: 'Lealtad' },
        { w: 'El Eternauta', h: 'Supervivencia' }
      ]
    },
    {
      id: 'jobs',
      name: 'Profesiones',
      color: '#c9a67a',
      tint: 'rgba(201, 166, 122, 0.17)',
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        <rect x="3" y="7.5" width="18" height="12" rx="2.6" fill="currentColor" fill-opacity="0.22"/>
        <path d="M9 7.5V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1.5"/>
        <path d="M3 12.8h18"/>
        <rect x="10.2" y="11.6" width="3.6" height="2.4" rx="0.8" fill="currentColor" stroke="none"/>
      </svg>`,
      words: [
        { w: 'Médico', h: 'Vocación' },
        { w: 'Bombero', h: 'Riesgo' },
        { w: 'Astronauta', h: 'Soledad' },
        { w: 'Chef', h: 'Presión' },
        { w: 'Abogado', h: 'Argumento' },
        { w: 'Piloto', h: 'Precisión' },
        { w: 'Arquitecto', h: 'Espacio' },
        { w: 'Fotógrafo', h: 'Instante' },
        { w: 'Electricista', h: 'Cuidado' },
        { w: 'Veterinario', h: 'Paciencia' },
        { w: 'Periodista', h: 'Curiosidad' },
        { w: 'Mecánico', h: 'Diagnóstico' },
        { w: 'Maestro', h: 'Ejemplo' },
        { w: 'Dentista', h: 'Nervios' },
        { w: 'DJ', h: 'Clima' },
        { w: 'Científico', h: 'Duda' },
        { w: 'Actor', h: 'Empatía' },
        { w: 'Plomero', h: 'Urgencia' }
      ]
    },
    {
      id: 'objects',
      name: 'Objetos',
      color: '#a9b2c3',
      tint: 'rgba(169, 178, 195, 0.16)',
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        <path d="M12 2.8 20 7.2v9.6L12 21.2 4 16.8V7.2L12 2.8Z" fill="currentColor" fill-opacity="0.2"/>
        <path d="M12 12 20 7.2M12 12v9.2M12 12 4 7.2"/>
      </svg>`,
      words: [
        { w: 'Celular', h: 'Costumbre' },
        { w: 'Llaves', h: 'Confianza' },
        { w: 'Paraguas', h: 'Previsión' },
        { w: 'Almohada', h: 'Alivio' },
        { w: 'Espejo', h: 'Verdad' },
        { w: 'Auriculares', h: 'Refugio' },
        { w: 'Mochila', h: 'Compañía' },
        { w: 'Reloj', h: 'Presión' },
        { w: 'Sartén', h: 'Calor' },
        { w: 'Billetera', h: 'Olvido' },
        { w: 'Anteojos', h: 'Claridad' },
        { w: 'Guitarra', h: 'Paciencia' },
        { w: 'Control remoto', h: 'Comodidad' },
        { w: 'Termo', h: 'Rutina' },
        { w: 'Cargador', h: 'Dependencia' },
        { w: 'Candado', h: 'Cuidado' },
        { w: 'Ventilador', h: 'Murmullo' },
        { w: 'Cuaderno', h: 'Memoria' },
        { w: 'Tijera', h: 'Precisión' },
        { w: 'Lámpara', h: 'Rincón' }
      ]
    }
  ];

  const CUSTOM_ICON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <path d="m12 3 2.1 5.6L20 10.5l-5.9 1.9L12 18l-2.1-5.6L4 10.5l5.9-1.9L12 3Z" fill="currentColor" fill-opacity="0.22"/>
    <path d="M19 16.5v3M17.5 18h3"/>
  </svg>`;

  const AVATAR_COLORS = [
    'var(--avatar-1)',
    'var(--avatar-2)',
    'var(--avatar-3)',
    'var(--avatar-4)',
    'var(--avatar-5)',
    'var(--avatar-6)'
  ];

  const CHECK_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5 9.5 17 19 7.5"/></svg>`;

  const SHIELD_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
    <path d="M12 2.8 19.5 6v6c0 4.8-3.1 8.1-7.5 9.4C7.6 20.1 4.5 16.8 4.5 12V6L12 2.8Z" fill="currentColor" fill-opacity="0.2"/>
    <path d="m8.8 12.3 2.2 2.2 4.4-4.6"/>
  </svg>`;

  const ALERT_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="12" cy="12" r="9.2" fill="currentColor" fill-opacity="0.18"/>
    <path d="M12 8v4.5"/>
    <circle cx="12" cy="16" r="0.9" fill="currentColor" stroke="none"/>
  </svg>`;

  const CROSS_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round">
    <path d="m7 7 10 10M17 7 7 17"/>
  </svg>`;

  const EYE_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
    <path d="M2.2 12s3.8-7 9.8-7 9.8 7 9.8 7-3.8 7-9.8 7-9.8-7-9.8-7Z" fill="currentColor" fill-opacity="0.18"/>
    <circle cx="12" cy="12" r="3"/>
  </svg>`;

  const STORAGE_KEY = 'el_impostor_pwa_v1';

  // ============================================================
  // STATE
  // ============================================================
  const defaultState = {
    players: ['Federico', 'Nadia', 'Germán', 'Vanessa'],
    selectedCategories: ['arg', 'food', 'places', 'movies'],
    customPacks: [],
    impostorsSetting: '1',
    timerSeconds: 120,
    showCategoryToImpostor: true,
    showHintToImpostor: true,
    impostorsKnowEachOther: true,
    sfxEnabled: true,
    theme: 'dark', // 'dark' | 'light'
    installBannerDismissed: false,
    scores: {},
    roundsPlayed: 0,
    usedWords: {},
    impostorHistory: { counts: {}, lastNames: [], lastRound: {}, roundSeq: 0 },
    lastStarterName: ''
  };

  let state = loadState();
  let match = null;
  let timerInterval = null;
  let timerRemaining = 0;
  let timerRunning = false;
  let currentScreen = 'setup';
  let lastToastTimer = null;
  let deferredInstallPrompt = null;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(defaultState);
      const parsed = JSON.parse(raw);
      const rawHist = parsed.impostorHistory && typeof parsed.impostorHistory === 'object' ? parsed.impostorHistory : {};
      return {
        ...structuredClone(defaultState),
        ...parsed,
        players: Array.isArray(parsed.players) ? parsed.players : defaultState.players.slice(),
        selectedCategories: Array.isArray(parsed.selectedCategories) ? parsed.selectedCategories : defaultState.selectedCategories.slice(),
        customPacks: Array.isArray(parsed.customPacks) ? parsed.customPacks : [],
        scores: parsed.scores && typeof parsed.scores === 'object' ? parsed.scores : {},
        usedWords: parsed.usedWords && typeof parsed.usedWords === 'object' ? parsed.usedWords : {},
        impostorHistory: {
          counts: rawHist.counts && typeof rawHist.counts === 'object' ? rawHist.counts : {},
          lastNames: Array.isArray(rawHist.lastNames) ? rawHist.lastNames : [],
          lastRound: rawHist.lastRound && typeof rawHist.lastRound === 'object' ? rawHist.lastRound : {},
          roundSeq: typeof rawHist.roundSeq === 'number' ? rawHist.roundSeq : 0
        },
        lastStarterName: typeof parsed.lastStarterName === 'string' ? parsed.lastStarterName : ''
      };
    } catch {
      return structuredClone(defaultState);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage errors
    }
  }

  function getAllCategories() {
    const customCats = state.customPacks.map(p => ({
      id: p.id,
      name: p.name,
      color: '#e8b354',
      tint: 'rgba(232, 179, 84, 0.16)',
      icon: CUSTOM_ICON,
      words: p.words,
      isCustom: true
    }));
    return [...BUILTIN_CATEGORIES, ...customCats];
  }

  // ============================================================
  // WEB AUDIO ENGINE
  // - Warm intro melody on session start ("Entrar a jugar")
  // - 100% SILENT on role reveal & hide (never betrays impostor!)
  // - 100% SILENT on secret vote submissions
  // ============================================================
  let audioCtx = null;

  function ensureAudio() {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playTone(freq, duration = 0.08, type = 'sine', volume = 0.06, delay = 0) {
    if (!state.sfxEnabled) return;
    try {
      const ctx = ensureAudio();
      if (!ctx) return;
      const now = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.03);
    } catch {
      // ignore audio errors
    }
  }

  // Silky celesta/marimba plucked note for the intro music
  function playWarmNote(ctx, freq, startOffset, duration, gainPeak, master) {
    const t = ctx.currentTime + startOffset;

    const osc1 = ctx.createOscillator();
    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, t);

    const osc2 = ctx.createOscillator();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2, t);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, t);
    env.gain.linearRampToValueAtTime(gainPeak, t + 0.018);
    env.gain.exponentialRampToValueAtTime(0.0001, t + duration);

    const overtoneGain = ctx.createGain();
    overtoneGain.gain.setValueAtTime(0.24, t);

    osc1.connect(env);
    osc2.connect(overtoneGain);
    overtoneGain.connect(env);
    env.connect(master);

    osc1.start(t);
    osc2.start(t);
    osc1.stop(t + duration + 0.05);
    osc2.stop(t + duration + 0.05);
  }

  // Warm, inviting espionage-meets-tabletop intro jingle (~2.1s)
  function playIntroJingle() {
    if (!state.sfxEnabled) return;
    try {
      const ctx = ensureAudio();
      if (!ctx) return;

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(2400, ctx.currentTime);
      filter.Q.setValueAtTime(0.8, ctx.currentTime);

      const master = ctx.createGain();
      master.gain.setValueAtTime(0.85, ctx.currentTime);
      filter.connect(master);
      master.connect(ctx.destination);

      // Subtle warm bass groove (E minor)
      playWarmNote(ctx, 164.81, 0.02, 0.55, 0.085, filter); // E3
      playWarmNote(ctx, 196.00, 0.44, 0.45, 0.070, filter); // G3
      playWarmNote(ctx, 220.00, 0.86, 0.48, 0.070, filter); // A3
      playWarmNote(ctx, 164.81, 1.18, 1.05, 0.080, filter); // E3

      // Playful spy-game celesta motif
      const melody = [
        [329.63, 0.02, 0.34, 0.11], // E4
        [392.00, 0.20, 0.34, 0.11], // G4
        [493.88, 0.38, 0.36, 0.12], // B4
        [440.00, 0.60, 0.32, 0.10], // A4
        [392.00, 0.78, 0.32, 0.10], // G4
        [369.99, 0.96, 0.30, 0.095], // F#4
      ];
      melody.forEach(([f, t, d, g]) => {
        playWarmNote(ctx, f, t, d, g, filter);
        // Gentle echo tail
        playWarmNote(ctx, f, t + 0.14, d * 0.85, g * 0.18, filter);
      });

      // Resolved warm Em9 shimmer chord
      [329.63, 392.00, 493.88, 587.33, 739.99].forEach((f, idx) => {
        playWarmNote(ctx, f, 1.18 + idx * 0.032, 1.05, 0.068, filter);
      });
    } catch {
      // ignore audio errors
    }
  }

  const sfx = {
    tap: () => playTone(520, 0.04, 'triangle', 0.035),
    tick: () => playTone(880, 0.05, 'sine', 0.045),
    alarm: () => {
      playTone(659.25, 0.18, 'triangle', 0.07, 0);
      playTone(659.25, 0.18, 'triangle', 0.07, 0.22);
      playTone(880.00, 0.34, 'triangle', 0.075, 0.44);
    },
    win: () => {
      playTone(523.25, 0.13, 'triangle', 0.065, 0);
      playTone(659.25, 0.13, 'triangle', 0.065, 0.1);
      playTone(783.99, 0.28, 'triangle', 0.075, 0.2);
    },
    lose: () => {
      playTone(329.63, 0.16, 'triangle', 0.06, 0);
      playTone(261.63, 0.30, 'triangle', 0.06, 0.14);
    }
  };

  // ============================================================
  // HELPERS
  // ============================================================
  const $ = (id) => document.getElementById(id);

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function initials(name) {
    const parts = name.trim().split(/\s+/);
    if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
    return name.trim().slice(0, 2).toUpperCase();
  }

  function avatarColor(index) {
    return AVATAR_COLORS[index % AVATAR_COLORS.length];
  }

  function avatarStyle(index) {
    const color = avatarColor(index);
    return `background: color-mix(in srgb, ${color} 18%, transparent); color: ${color};`;
  }

  function showToast(msg) {
    const toast = $('toast');
    toast.textContent = msg;
    toast.classList.remove('hidden');
    clearTimeout(lastToastTimer);
    lastToastTimer = setTimeout(() => toast.classList.add('hidden'), 2200);
  }

  function maxImpostorsForCount(count) {
    if (count <= 2) return 1;
    return Math.min(3, Math.max(1, Math.floor((count - 1) / 2)));
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function isStandaloneMode() {
    return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  }

  function switchScreen(name) {
    currentScreen = name;
    ['setup', 'reveal', 'discuss', 'vote', 'outcome'].forEach(s => {
      const el = $(`screen-${s}`);
      if (s === name) {
        el.classList.remove('hidden', 'animate-view');
        void el.offsetWidth;
        el.classList.add('animate-view');
      } else {
        el.classList.add('hidden');
      }
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
    updateHeaderSubtitle();
  }

  function updateHeaderSubtitle() {
    const sub = $('header-subtitle');
    if (currentScreen === 'setup') {
      sub.textContent = 'Juego de deducción';
    } else if (match) {
      sub.textContent = `Ronda ${state.roundsPlayed + (match.finished ? 0 : 1)} · ${match.aliveIds.length} en juego`;
    }
  }

  function openModal(id) {
    sfx.tap();
    $(id).classList.remove('hidden');
  }

  function closeModal(id) {
    sfx.tap();
    $(id).classList.add('hidden');
  }

  function applyTheme() {
    const isLight = state.theme === 'light';
    document.documentElement.dataset.theme = isLight ? 'light' : 'dark';
    $('meta-theme-color').setAttribute('content', isLight ? '#f5f2eb' : '#0f1014');
    $('icon-theme-light').classList.toggle('hidden', isLight);
    $('icon-theme-dark').classList.toggle('hidden', !isLight);
  }

  function updateSfxIcon() {
    $('icon-sfx-on').classList.toggle('hidden', !state.sfxEnabled);
    $('icon-sfx-off').classList.toggle('hidden', state.sfxEnabled);
  }

  function updateInstallUI() {
    const banner = $('install-banner');
    const nativeBtn = $('btn-install-native-modal');
    if (isStandaloneMode()) {
      banner.classList.add('hidden');
      nativeBtn.classList.add('hidden');
      return;
    }
    nativeBtn.classList.toggle('hidden', !deferredInstallPrompt);
    const showBanner = !state.installBannerDismissed && (Boolean(deferredInstallPrompt) || /iPhone|iPad|iPod|Android/i.test(navigator.userAgent));
    banner.classList.toggle('hidden', !showBanner);
  }

  // ============================================================
  // SETUP RENDERING
  // ============================================================
  function renderPlayers() {
    const count = state.players.length;
    $('player-count-badge').textContent = `${count} / 14`;
    $('players-warning').classList.toggle('hidden', count >= 3);

    $('players-list').innerHTML = state.players.map((name, i) => `
      <div class="player-chip">
        <span class="avatar-dot" style="${avatarStyle(i)}">${escapeHtml(initials(name))}</span>
        <span>${escapeHtml(name)}</span>
        <button type="button" data-remove-player="${i}" class="player-remove" aria-label="Quitar ${escapeHtml(name)}">×</button>
      </div>
    `).join('');

    renderImpostorOptions();
  }

  function renderCategories() {
    const cats = getAllCategories();
    const validIds = new Set(cats.map(c => c.id));
    state.selectedCategories = state.selectedCategories.filter(id => validIds.has(id));

    let totalWords = 0;
    $('categories-grid').innerHTML = cats.map(cat => {
      const selected = state.selectedCategories.includes(cat.id);
      if (selected) totalWords += cat.words.length;
      return `
        <button
          type="button"
          data-cat-id="${escapeHtml(cat.id)}"
          class="cat-card btn-press ${selected ? 'is-selected' : ''}"
          style="--cat-color:${cat.color};--cat-tint:${cat.tint};"
        >
          <div class="cat-card-top">
            <span class="cat-icon-badge">${cat.icon}</span>
            <span class="cat-check">${CHECK_SVG}</span>
          </div>
          <div>
            <p class="cat-name">${escapeHtml(cat.name)}</p>
            <p class="cat-count tabular-nums">${cat.words.length} palabras</p>
          </div>
        </button>
      `;
    }).join('');

    $('selected-words-count').textContent = `${totalWords} ${totalWords === 1 ? 'palabra lista' : 'palabras listas'}`;
    $('categories-warning').classList.toggle('hidden', totalWords > 0);
    const allSelected = cats.length > 0 && state.selectedCategories.length === cats.length;
    $('btn-toggle-all-cats').textContent = allSelected ? 'Ninguna' : 'Todas';
  }

  function renderImpostorOptions() {
    const maxImp = maxImpostorsForCount(state.players.length);
    $('impostor-hint-cap').textContent = `Máx. ${maxImp} con ${state.players.length} jug.`;

    if (state.impostorsSetting !== 'random' && Number(state.impostorsSetting) > maxImp) {
      state.impostorsSetting = String(maxImp);
      saveState();
    }

    document.querySelectorAll('.impostor-btn').forEach(btn => {
      const val = btn.dataset.impostors;
      const disabled = val !== 'random' && Number(val) > maxImp;
      btn.disabled = disabled;
      btn.classList.toggle('is-active', state.impostorsSetting === val);
    });

    $('toggle-impostors-know').classList.toggle('is-muted', maxImp < 2);
  }

  function renderTimerOptions() {
    document.querySelectorAll('.timer-btn').forEach(btn => {
      btn.classList.toggle('is-active', Number(btn.dataset.timer) === state.timerSeconds);
    });
  }

  function renderToggles() {
    $('toggle-show-category').querySelector('.switch-track').dataset.on = String(state.showCategoryToImpostor);
    $('toggle-show-hint').querySelector('.switch-track').dataset.on = String(state.showHintToImpostor);
    $('toggle-impostors-know').querySelector('.switch-track').dataset.on = String(state.impostorsKnowEachOther);
  }

  // ============================================================
  // MATCH LOGIC
  // ============================================================
  function pickRandomWord() {
    const cats = getAllCategories().filter(c => state.selectedCategories.includes(c.id) && c.words.length > 0);
    if (cats.length === 0) return null;

    const pool = [];
    cats.forEach(cat => {
      const used = Array.isArray(state.usedWords[cat.id]) ? state.usedWords[cat.id] : [];
      let available = cat.words.filter(item => !used.includes(item.w));
      if (available.length === 0) {
        state.usedWords[cat.id] = [];
        available = cat.words;
      }
      available.forEach(item => pool.push({ catId: cat.id, catName: cat.name, word: item.w, hint: item.h }));
    });

    const chosen = pool[Math.floor(Math.random() * pool.length)];
    if (!Array.isArray(state.usedWords[chosen.catId])) state.usedWords[chosen.catId] = [];
    state.usedWords[chosen.catId].push(chosen.word);
    saveState();
    return chosen;
  }

  function pickFairImpostors(names, impostorCount) {
    if (!state.impostorHistory || typeof state.impostorHistory !== 'object') {
      state.impostorHistory = { counts: {}, lastNames: [], lastRound: {}, roundSeq: 0 };
    }
    const hist = state.impostorHistory;
    if (!hist.counts || typeof hist.counts !== 'object') hist.counts = {};
    if (!Array.isArray(hist.lastNames)) hist.lastNames = [];
    if (!hist.lastRound || typeof hist.lastRound !== 'object') hist.lastRound = {};
    if (typeof hist.roundSeq !== 'number') hist.roundSeq = 0;

    const keys = names.map(n => n.trim().toLowerCase());
    const existingCounts = keys
      .filter(k => typeof hist.counts[k] === 'number')
      .map(k => hist.counts[k]);
    // New players joining mid-session start at the current minimum so they don't hog impostor
    const baseCount = existingCounts.length > 0 ? Math.min(...existingCounts) : 0;
    keys.forEach(k => {
      if (typeof hist.counts[k] !== 'number') hist.counts[k] = baseCount;
      if (typeof hist.lastRound[k] !== 'number') hist.lastRound[k] = hist.roundSeq;
    });

    const lastSet = new Set(hist.lastNames);
    const chosen = [];
    const chosenKeys = new Set();
    const nextRound = hist.roundSeq + 1;

    for (let slot = 0; slot < impostorCount; slot++) {
      const remaining = names
        .map((name, idx) => ({ idx, name, key: keys[idx] }))
        .filter(p => !chosenKeys.has(p.key));

      // Avoid repeating anyone who was impostor in the immediately preceding round
      let eligible = remaining.filter(p => !lastSet.has(p.key));
      if (eligible.length === 0) eligible = remaining;

      const minCount = Math.min(...eligible.map(p => hist.counts[p.key]));
      // Anti-drought guarantee: nobody goes more than N rounds without being impostor
      const overdue = eligible.filter(p => (nextRound - hist.lastRound[p.key]) >= names.length + 1);

      let pick;
      if (overdue.length > 0) {
        const maxGap = Math.max(...overdue.map(p => nextRound - hist.lastRound[p.key]));
        const topOverdue = overdue.filter(p => (nextRound - hist.lastRound[p.key]) === maxGap);
        pick = topOverdue[Math.floor(Math.random() * topOverdue.length)];
      } else {
        const minPool = eligible.filter(p => hist.counts[p.key] === minCount);
        const decoyPool = eligible.filter(p => hist.counts[p.key] === minCount + 1);
        // Keep ~22% surprise when only 1 player remains at minCount so players can't count rounds
        if (minPool.length === 1 && decoyPool.length > 0 && Math.random() < 0.22) {
          pick = decoyPool[Math.floor(Math.random() * decoyPool.length)];
        } else {
          pick = minPool[Math.floor(Math.random() * minPool.length)];
        }
      }

      chosen.push(pick.idx);
      chosenKeys.add(pick.key);
    }

    hist.roundSeq = nextRound;
    hist.lastNames = [...chosenKeys];
    chosenKeys.forEach(k => {
      hist.counts[k] = (hist.counts[k] || 0) + 1;
      hist.lastRound[k] = nextRound;
    });

    return chosen;
  }

  function pickFairStarter(names) {
    const keys = names.map(n => n.trim().toLowerCase());
    let candidates = names.map((_, idx) => idx);
    if (state.lastStarterName && names.length > 1) {
      const filtered = candidates.filter(idx => keys[idx] !== state.lastStarterName);
      if (filtered.length > 0) candidates = filtered;
    }
    const chosenIdx = candidates[Math.floor(Math.random() * candidates.length)];
    state.lastStarterName = keys[chosenIdx];
    return chosenIdx;
  }

  function startMatch() {
    if (state.players.length < 3) {
      showToast('Necesitás al menos 3 jugadores');
      $('players-warning').classList.remove('hidden');
      return;
    }
    const picked = pickRandomWord();
    if (!picked) {
      showToast('Elegí al menos una categoría');
      $('categories-warning').classList.remove('hidden');
      return;
    }

    const count = state.players.length;
    const maxImp = maxImpostorsForCount(count);
    let impostorCount = 1;
    if (state.impostorsSetting === 'random') {
      impostorCount = maxImp >= 2 ? (Math.random() < 0.65 ? 1 : 2) : 1;
    } else {
      impostorCount = Math.min(maxImp, Math.max(1, Number(state.impostorsSetting)));
    }

    const impostorIndices = pickFairImpostors(state.players, impostorCount);
    const impostorIds = new Set(impostorIndices);
    const starterId = pickFairStarter(state.players);
    saveState();

    const players = state.players.map((name, idx) => ({
      id: idx,
      name,
      isImpostor: impostorIds.has(idx)
    }));

    match = {
      players,
      aliveIds: players.map(p => p.id),
      impostorIds: [...impostorIds],
      isMysteryCount: state.impostorsSetting === 'random',
      word: picked.word,
      hint: picked.hint || '',
      categoryName: picked.catName,
      starterId,
      revealIndex: 0,
      cardFlipped: false,
      hasSeenCurrent: false,
      advancing: false,
      clueRound: 1,
      voteMode: 'group',
      selectedCandidate: null,
      secretVoterIdx: 0,
      secretVotes: {},
      finished: false,
      winners: null,
      pointsAwarded: false
    };

    stopTimer();
    renderRevealScreen();
    switchScreen('reveal');
  }

  // ============================================================
  // REVEAL SCREEN (100% SILENT SO NOBODY HEARS WHO IS IMPOSTOR)
  // ============================================================
  function renderRevealScreen() {
    const idx = match.revealIndex;
    const total = match.players.length;
    const player = match.players[idx];

    $('reveal-progress-label').textContent = `Jugador ${idx + 1} de ${total}`;
    $('reveal-round-chip').textContent = `Ronda ${state.roundsPlayed + 1}`;
    $('reveal-progress-bar').style.width = `${((idx + 1) / total) * 100}%`;

    const avatar = $('reveal-avatar');
    avatar.textContent = initials(player.name);
    avatar.setAttribute('style', avatarStyle(player.id));
    $('reveal-player-name').textContent = player.name;

    const back = $('reveal-back-face');
    back.classList.remove('is-impostor', 'is-innocent');

    const badge = $('role-badge');
    const iconWrap = $('role-icon-wrap');
    const metaBox = $('role-meta-box');
    const mainText = $('role-main-text');

    if (player.isImpostor) {
      back.classList.add('is-impostor');
      badge.textContent = 'Sos el impostor';
      badge.className = 'role-badge role-badge--impostor';

      iconWrap.setAttribute('style', 'box-shadow: 0 0 0 1px var(--danger-border);');
      iconWrap.innerHTML = `<img src="./icons/brand-emblem.png" alt="Impostor" />`;

      $('role-eyebrow').textContent = 'Disimulá y escuchá las pistas';
      mainText.textContent = '¡No sabés la palabra!';
      mainText.className = 'role-main-word role-main-word--impostor';

      const rows = [];
      if (state.showCategoryToImpostor) {
        rows.push(`<div class="role-meta-row"><span>Categoría</span><strong class="truncate">${escapeHtml(match.categoryName)}</strong></div>`);
      }
      if (state.showHintToImpostor) {
        rows.push(`<div class="role-meta-row"><span>Pista sutil</span><strong class="text-danger truncate">${escapeHtml(match.hint || 'Sin pista')}</strong></div>`);
      }
      if (state.impostorsKnowEachOther && match.impostorIds.length > 1) {
        const others = match.impostorIds
          .filter(id => id !== player.id)
          .map(id => match.players[id].name)
          .join(', ');
        rows.push(`<div class="role-meta-row role-meta-row--divider"><span>Cómplice</span><strong class="truncate">${escapeHtml(others)}</strong></div>`);
      }

      metaBox.classList.toggle('hidden', rows.length === 0);
      metaBox.innerHTML = rows.join('');
      $('role-tip').textContent = 'Tirá una pista ambigua e intentá adivinar de qué hablan los demás.';
    } else {
      back.classList.add('is-innocent');
      badge.textContent = 'Inocente';
      badge.className = 'role-badge role-badge--innocent';

      iconWrap.setAttribute('style', 'background: var(--success-soft); color: var(--success); border: 1px solid var(--success-border);');
      iconWrap.innerHTML = SHIELD_SVG;

      $('role-eyebrow').textContent = 'La palabra secreta es';
      mainText.textContent = match.word;
      mainText.className = 'role-main-word';

      metaBox.classList.remove('hidden');
      metaBox.innerHTML = `<div class="role-meta-row"><span>Categoría</span><strong class="truncate">${escapeHtml(match.categoryName)}</strong></div>`;
      $('role-tip').textContent = 'Demostrá que sabés la palabra sin regalársela al impostor.';
    }

    match.cardFlipped = false;
    match.hasSeenCurrent = false;
    $('reveal-card').classList.remove('is-flipped');
    updateRevealButton();
  }

  function updateRevealButton() {
    const btn = $('btn-reveal-action');
    const isLast = match.revealIndex >= match.players.length - 1;
    btn.style.height = '';
    btn.style.borderRadius = '';
    btn.style.fontSize = '';
    if (!match.cardFlipped) {
      btn.textContent = match.hasSeenCurrent ? 'Volver a ver mi rol' : 'Ver mi rol';
      btn.className = 'btn-primary btn-press';
    } else {
      btn.textContent = isLast ? 'Ocultar y empezar debate' : 'Ocultar y pasar el celu';
      btn.className = 'btn-secondary btn-press';
      btn.style.height = '50px';
      btn.style.borderRadius = '16px';
      btn.style.fontSize = '15px';
    }
  }

  // COMPLETELY SILENT flip/hide — zero audio leak for either role!
  function toggleRevealCard() {
    if (!match || match.advancing) return;
    if (!match.cardFlipped) {
      match.cardFlipped = true;
      match.hasSeenCurrent = true;
      $('reveal-card').classList.add('is-flipped');
      updateRevealButton();
    } else {
      match.advancing = true;
      $('reveal-card').classList.remove('is-flipped');
      match.cardFlipped = false;
      setTimeout(() => {
        if (!match) return;
        match.advancing = false;
        if (match.revealIndex < match.players.length - 1) {
          match.revealIndex += 1;
          renderRevealScreen();
        } else {
          enterDiscussScreen(true);
        }
      }, 280);
    }
  }

  // ============================================================
  // DISCUSS SCREEN & TIMER
  // ============================================================
  function formatTime(secs) {
    const s = Math.max(0, Math.floor(secs));
    const m = Math.floor(s / 60);
    return `${String(m).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  }

  function updateTimerUI() {
    const total = Math.max(1, state.timerSeconds);
    const pct = Math.max(0, Math.min(1, timerRemaining / total));
    const ring = $('timer-ring');
    const display = $('timer-display');
    ring.style.strokeDashoffset = String(326.73 * (1 - pct));
    display.textContent = formatTime(timerRemaining);

    if (timerRemaining === 0) {
      ring.style.stroke = 'var(--danger)';
      display.classList.add('is-danger');
      $('timer-status').textContent = '¡Tiempo!';
    } else if (timerRemaining <= 15) {
      ring.style.stroke = 'var(--danger)';
      display.classList.add('is-danger');
      $('timer-status').textContent = timerRunning ? '¡Apuren!' : 'En pausa';
    } else if (timerRemaining <= 30) {
      ring.style.stroke = 'var(--warning)';
      display.classList.remove('is-danger');
      $('timer-status').textContent = timerRunning ? 'Corriendo' : 'En pausa';
    } else {
      ring.style.stroke = 'var(--gold)';
      display.classList.remove('is-danger');
      $('timer-status').textContent = timerRunning ? 'Corriendo' : 'En pausa';
    }

    $('btn-timer-toggle').textContent = timerRunning ? 'Pausar' : (timerRemaining === 0 ? 'Reiniciar' : 'Iniciar');
    display.classList.toggle('animate-urgent', timerRunning && timerRemaining <= 10 && timerRemaining > 0);
  }

  function stopTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
    timerRunning = false;
  }

  function startTimer() {
    if (state.timerSeconds <= 0) return;
    if (timerRemaining <= 0) timerRemaining = state.timerSeconds;
    stopTimer();
    timerRunning = true;
    updateTimerUI();
    timerInterval = setInterval(() => {
      timerRemaining = Math.max(0, timerRemaining - 1);
      if (timerRemaining <= 5 && timerRemaining > 0) sfx.tick();
      updateTimerUI();
      if (timerRemaining === 0) {
        stopTimer();
        sfx.alarm();
        updateTimerUI();
      }
    }, 1000);
  }

  function enterDiscussScreen(resetClock) {
    if (resetClock) {
      stopTimer();
      timerRemaining = state.timerSeconds;
    }

    $('discuss-round-label').textContent = `Vuelta ${match.clueRound}`;
    const aliveImps = match.impostorIds.filter(id => match.aliveIds.includes(id)).length;
    $('discuss-impostor-label').textContent = match.isMysteryCount
      ? 'Impostor(es): ¿?'
      : `${aliveImps} ${aliveImps === 1 ? 'impostor' : 'impostores'}`;

    if (!match.aliveIds.includes(match.starterId)) {
      match.starterId = match.aliveIds[Math.floor(Math.random() * match.aliveIds.length)];
    }
    const starter = match.players[match.starterId];
    const sAvatar = $('starter-avatar');
    sAvatar.textContent = initials(starter.name);
    sAvatar.setAttribute('style', avatarStyle(starter.id));
    $('starter-name').textContent = starter.name;

    $('discuss-category-chip').textContent = state.showCategoryToImpostor ? match.categoryName : 'Categoría oculta';

    $('discuss-players-list').innerHTML = match.players.map(p => {
      const alive = match.aliveIds.includes(p.id);
      return `
        <div class="alive-chip ${alive ? '' : 'is-out'}">
          <span class="alive-dot" style="background:${alive ? avatarColor(p.id) : 'var(--muted)'};"></span>
          <span>${escapeHtml(p.name)}</span>
        </div>
      `;
    }).join('');

    const hasTimer = state.timerSeconds > 0;
    $('timer-container').classList.toggle('hidden', !hasTimer);
    if (hasTimer) updateTimerUI();

    switchScreen('discuss');
  }

  // ============================================================
  // VOTE SCREEN
  // ============================================================
  function enterVoteScreen() {
    stopTimer();
    match.selectedCandidate = null;
    match.secretVoterIdx = 0;
    match.secretVotes = {};
    renderVoteScreen();
    switchScreen('vote');
  }

  function renderVoteScreen() {
    const isSecret = match.voteMode === 'secret';
    $('btn-vote-mode-group').classList.toggle('is-active', !isSecret);
    $('btn-vote-mode-secret').classList.toggle('is-active', isSecret);

    const banner = $('secret-voter-banner');
    let currentVoterId = null;

    if (isSecret) {
      banner.classList.remove('hidden');
      currentVoterId = match.aliveIds[match.secretVoterIdx];
      const voter = match.players[currentVoterId];
      const av = $('secret-voter-avatar');
      av.textContent = initials(voter.name);
      av.setAttribute('style', avatarStyle(voter.id));
      $('secret-voter-name').textContent = voter.name;
      $('secret-vote-progress').textContent = `${match.secretVoterIdx + 1}/${match.aliveIds.length}`;
      $('vote-subtitle').textContent = 'Pasale el celu a cada jugador para votar en privado.';
    } else {
      banner.classList.add('hidden');
      $('vote-subtitle').textContent = 'Tocá a quién deciden expulsar entre todos.';
    }

    $('vote-candidates').innerHTML = match.aliveIds.map(id => {
      const p = match.players[id];
      const isSelf = isSecret && id === currentVoterId;
      const selected = match.selectedCandidate === id;
      return `
        <button
          type="button"
          data-candidate-id="${id}"
          ${isSelf ? 'disabled' : ''}
          class="vote-card btn-press ${selected ? 'is-selected' : ''}"
        >
          <span class="avatar-dot avatar-dot--md" style="${avatarStyle(p.id)}">${escapeHtml(initials(p.name))}</span>
          <div style="min-width:0">
            <p class="vote-card-name">${escapeHtml(p.name)}</p>
            ${isSelf ? '<p class="vote-card-note">Vos</p>' : ''}
          </div>
        </button>
      `;
    }).join('');

    const confirmBtn = $('btn-confirm-vote');
    if (match.selectedCandidate === null) {
      confirmBtn.disabled = true;
      confirmBtn.textContent = 'Elegí un jugador';
    } else {
      const name = match.players[match.selectedCandidate].name;
      confirmBtn.disabled = false;
      confirmBtn.textContent = isSecret ? `Votar a ${name}` : `Expulsar a ${name}`;
    }
  }

  function submitVote() {
    if (match.selectedCandidate === null) return;

    if (match.voteMode === 'group') {
      sfx.tap();
      resolveExpulsion(match.selectedCandidate, null);
      return;
    }

    // Secret vote: completely silent so nobody hears clicks
    const id = match.selectedCandidate;
    match.secretVotes[id] = (match.secretVotes[id] || 0) + 1;
    match.selectedCandidate = null;
    match.secretVoterIdx += 1;

    if (match.secretVoterIdx < match.aliveIds.length) {
      showToast('Voto guardado · Pasá el celu');
      renderVoteScreen();
    } else {
      let topVotes = 0;
      let topIds = [];
      Object.entries(match.secretVotes).forEach(([cid, votes]) => {
        if (votes > topVotes) {
          topVotes = votes;
          topIds = [Number(cid)];
        } else if (votes === topVotes) {
          topIds.push(Number(cid));
        }
      });
      if (topIds.length > 1) showTieOutcome(match.secretVotes);
      else resolveExpulsion(topIds[0], match.secretVotes);
    }
  }

  // ============================================================
  // OUTCOME / END SCREEN
  // ============================================================
  function renderTally(tallyMap) {
    const box = $('outcome-tally');
    if (!tallyMap || Object.keys(tallyMap).length === 0) {
      box.classList.add('hidden');
      return;
    }
    box.classList.remove('hidden');
    const sorted = Object.entries(tallyMap).sort((a, b) => b[1] - a[1]);
    $('outcome-tally-rows').innerHTML = sorted.map(([cid, count]) => `
      <div class="tally-row">
        <span>${escapeHtml(match.players[Number(cid)].name)}</span>
        <strong class="mono tabular-nums">${count} ${count === 1 ? 'voto' : 'votos'}</strong>
      </div>
    `).join('');
  }

  function showTieOutcome(tallyMap) {
    match.finished = false;
    $('outcome-icon').setAttribute('style', 'background: var(--warning-soft); color: var(--warning); border: 1px solid var(--warning-border);');
    $('outcome-icon').innerHTML = ALERT_SVG;
    $('outcome-eyebrow').textContent = 'Empate';
    $('outcome-eyebrow').className = 'outcome-eyebrow text-warning';
    $('outcome-title').textContent = 'Nadie fue expulsado';
    $('outcome-desc').textContent = 'La votación quedó empatada. Pueden tirar otra vuelta de pistas o volver a votar.';
    $('outcome-summary').classList.add('hidden');
    $('last-chance-box').classList.add('hidden');
    renderTally(tallyMap);

    $('outcome-actions').innerHTML = `
      <button id="btn-out-next-clue" type="button" class="btn-primary btn-press">Otra vuelta de debate</button>
      <button id="btn-out-revote" type="button" class="btn-secondary btn-press">Votar de nuevo</button>
    `;
    $('btn-out-next-clue').onclick = () => {
      sfx.tap();
      match.clueRound += 1;
      enterDiscussScreen(true);
    };
    $('btn-out-revote').onclick = () => {
      sfx.tap();
      enterVoteScreen();
    };
    switchScreen('outcome');
  }

  function resolveExpulsion(expelledId, tallyMap) {
    const expelled = match.players[expelledId];
    match.aliveIds = match.aliveIds.filter(id => id !== expelledId);

    const aliveImpostors = match.impostorIds.filter(id => match.aliveIds.includes(id));
    const aliveInnocents = match.aliveIds.filter(id => !match.impostorIds.includes(id));

    renderTally(tallyMap);
    $('outcome-summary').classList.add('hidden');
    $('last-chance-box').classList.add('hidden');

    if (aliveImpostors.length === 0) {
      awardPoints('innocents');
      showFinalOutcome('innocents', `${expelled.name} era el último impostor.`, true);
    } else if (aliveInnocents.length <= aliveImpostors.length) {
      awardPoints('impostors');
      showFinalOutcome('impostors', `Expulsaron a ${expelled.name} (Inocente). Ya no alcanza para frenar al impostor.`, false);
    } else {
      if (expelled.isImpostor) {
        sfx.win();
        $('outcome-icon').setAttribute('style', 'background: var(--success-soft); color: var(--success); border: 1px solid var(--success-border);');
        $('outcome-icon').innerHTML = SHIELD_SVG;
        $('outcome-eyebrow').textContent = '¡Buena lectura!';
        $('outcome-eyebrow').className = 'outcome-eyebrow text-success';
        $('outcome-title').textContent = `${expelled.name} era impostor`;
        $('outcome-desc').textContent = `Pero ojo: todavía ${aliveImpostors.length === 1 ? 'queda 1 impostor' : `quedan ${aliveImpostors.length} impostores`} en juego.`;
      } else {
        sfx.lose();
        $('outcome-icon').setAttribute('style', 'background: var(--danger-soft); color: var(--danger); border: 1px solid var(--danger-border);');
        $('outcome-icon').innerHTML = CROSS_SVG;
        $('outcome-eyebrow').textContent = '¡Le pifiaron!';
        $('outcome-eyebrow').className = 'outcome-eyebrow text-danger';
        $('outcome-title').textContent = `${expelled.name} era inocente`;
        $('outcome-desc').textContent = 'El verdadero impostor sigue suelto. ¡Sigan debatiendo!';
      }

      $('outcome-actions').innerHTML = `
        <button id="btn-out-continue" type="button" class="btn-primary btn-press">Seguir debatiendo</button>
        <button id="btn-out-revote" type="button" class="btn-secondary btn-press">Votar de nuevo</button>
      `;
      $('btn-out-continue').onclick = () => {
        sfx.tap();
        match.clueRound += 1;
        enterDiscussScreen(true);
      };
      $('btn-out-revote').onclick = () => {
        sfx.tap();
        enterVoteScreen();
      };
      switchScreen('outcome');
    }
  }

  function awardPoints(winnerSide) {
    if (match.pointsAwarded) return;
    match.pointsAwarded = true;
    match.finished = true;
    match.winners = winnerSide;
    state.roundsPlayed += 1;

    match.players.forEach(p => {
      if (typeof state.scores[p.name] !== 'number') state.scores[p.name] = 0;
      if (winnerSide === 'impostors' && p.isImpostor) state.scores[p.name] += 2;
      else if (winnerSide === 'innocents' && !p.isImpostor) state.scores[p.name] += 1;
    });
    saveState();
  }

  function stealWinForImpostors() {
    if (!match || match.winners !== 'innocents') return;
    match.players.forEach(p => {
      if (!p.isImpostor) state.scores[p.name] = Math.max(0, (state.scores[p.name] || 0) - 1);
      else state.scores[p.name] = (state.scores[p.name] || 0) + 2;
    });
    match.winners = 'impostors';
    saveState();
    showFinalOutcome('impostors', '¡El impostor adivinó la palabra secreta y se robó la ronda!', false);
  }

  function populateSummary() {
    $('outcome-summary').classList.remove('hidden');
    $('summary-word').textContent = match.word;
    $('summary-category').textContent = match.categoryName;
    $('summary-hint').textContent = match.hint || 'Sin pista';
    $('summary-impostors').innerHTML = match.impostorIds.map(id =>
      `<span class="impostor-tag">${escapeHtml(match.players[id].name)}</span>`
    ).join('');
  }

  function showFinalOutcome(winnerSide, description, allowSteal) {
    if (winnerSide === 'innocents') {
      sfx.win();
      $('outcome-icon').setAttribute('style', 'background: var(--success-soft); color: var(--success); border: 1px solid var(--success-border);');
      $('outcome-icon').innerHTML = SHIELD_SVG;
      $('outcome-eyebrow').textContent = 'Fin de la ronda';
      $('outcome-eyebrow').className = 'outcome-eyebrow text-success';
      $('outcome-title').textContent = '¡Ganaron los inocentes!';
    } else {
      sfx.lose();
      $('outcome-icon').setAttribute('style', 'box-shadow: 0 0 0 1px var(--danger-border);');
      $('outcome-icon').innerHTML = `<img src="./icons/brand-emblem.png" alt="Impostor" />`;
      $('outcome-eyebrow').textContent = 'Fin de la ronda';
      $('outcome-eyebrow').className = 'outcome-eyebrow text-danger';
      $('outcome-title').textContent = match.impostorIds.length > 1 ? '¡Ganaron los impostores!' : '¡Ganó el impostor!';
    }

    $('outcome-desc').textContent = description;
    populateSummary();
    $('last-chance-box').classList.toggle('hidden', !allowSteal);

    $('outcome-actions').innerHTML = `
      <button id="btn-play-again" type="button" class="btn-primary btn-press">Nueva ronda (mismos jugadores)</button>
      <div class="btn-row">
        <button id="btn-end-scores" type="button" class="btn-secondary btn-press">Ver puntajes</button>
        <button id="btn-end-setup" type="button" class="btn-secondary btn-press">Configuración</button>
      </div>
    `;
    $('btn-play-again').onclick = startMatch;
    $('btn-end-scores').onclick = () => {
      renderScoreboard();
      openModal('modal-scores');
    };
    $('btn-end-setup').onclick = () => {
      sfx.tap();
      match = null;
      switchScreen('setup');
    };
    switchScreen('outcome');
  }

  function revealDirectAnswer() {
    stopTimer();
    match.finished = true;
    match.pointsAwarded = true;
    $('outcome-tally').classList.add('hidden');
    $('last-chance-box').classList.add('hidden');
    $('outcome-icon').setAttribute('style', 'background: var(--primary-soft); color: var(--gold); border: 1px solid var(--border-strong);');
    $('outcome-icon').innerHTML = EYE_SVG;
    $('outcome-eyebrow').textContent = 'Respuesta revelada';
    $('outcome-eyebrow').className = 'outcome-eyebrow text-gold';
    $('outcome-title').textContent = match.word;
    $('outcome-desc').textContent = 'Ronda revelada sin sumar puntos automáticos.';
    populateSummary();

    $('outcome-actions').innerHTML = `
      <button id="btn-play-again" type="button" class="btn-primary btn-press">Nueva ronda</button>
      <button id="btn-end-setup" type="button" class="btn-secondary btn-press">Volver a configuración</button>
    `;
    $('btn-play-again').onclick = startMatch;
    $('btn-end-setup').onclick = () => {
      sfx.tap();
      match = null;
      switchScreen('setup');
    };
    sfx.tap();
    switchScreen('outcome');
  }

  // ============================================================
  // MODALS
  // ============================================================
  function renderScoreboard() {
    $('scores-rounds-played').textContent = `${state.roundsPlayed} ${state.roundsPlayed === 1 ? 'ronda jugada' : 'rondas jugadas'}`;
    const entries = Object.entries(state.scores).sort((a, b) => b[1] - a[1]);
    const list = $('scores-list');
    if (entries.length === 0) {
      list.innerHTML = `<p class="text-xs text-muted" style="text-align:center;padding:22px 0;margin:0;">Todavía no hay puntajes. ¡Arranquen una ronda!</p>`;
      return;
    }
    list.innerHTML = entries.map(([name, pts], i) => `
      <div class="score-row">
        <div class="flex-row-gap" style="gap:10px;min-width:0;">
          <span class="score-rank ${i === 0 && pts > 0 ? 'score-rank--first' : ''}">${i + 1}</span>
          <span class="font-bold truncate">${escapeHtml(name)}</span>
        </div>
        <span class="mono font-bold tabular-nums">${pts} ${pts === 1 ? 'pt' : 'pts'}</span>
      </div>
    `).join('');
  }

  function renderCustomPacks() {
    const container = $('custom-packs-list');
    if (state.customPacks.length === 0) {
      container.innerHTML = `<p class="text-xs text-muted" style="text-align:center;padding:12px 0;margin:0;">Todavía no creaste listas personalizadas.</p>`;
      return;
    }
    container.innerHTML = state.customPacks.map(pack => `
      <div class="pack-item">
        <div style="min-width:0;">
          <p class="cat-name">${escapeHtml(pack.name)}</p>
          <p class="cat-count">${pack.words.length} palabras</p>
        </div>
        <button type="button" data-delete-pack="${escapeHtml(pack.id)}" class="btn-chip text-danger btn-press">Borrar</button>
      </div>
    `).join('');
  }

  // ============================================================
  // INSTALL PROMPT (ANDROID / iOS)
  // ============================================================
  async function triggerNativeInstall() {
    if (!deferredInstallPrompt) {
      openModal('modal-install');
      return;
    }
    try {
      deferredInstallPrompt.prompt();
      const { outcome } = await deferredInstallPrompt.userChoice;
      if (outcome === 'accepted') {
        showToast('¡App instalada!');
      }
    } catch {
      // ignore prompt errors
    }
    deferredInstallPrompt = null;
    updateInstallUI();
  }

  // ============================================================
  // EVENT LISTENERS
  // ============================================================
  // Splash entry: unlocks AudioContext & plays welcome melody!
  $('btn-enter-app').addEventListener('click', () => {
    const splash = $('splash-screen');
    playIntroJingle();
    document.body.classList.remove('has-splash');
    splash.classList.add('is-leaving');
    setTimeout(() => {
      splash.classList.add('hidden');
    }, 380);
  });

  $('btn-brand-home').addEventListener('click', () => {
    if (currentScreen === 'setup') return;
    stopTimer();
    sfx.tap();
    match = null;
    switchScreen('setup');
  });

  $('btn-toggle-sfx').addEventListener('click', () => {
    state.sfxEnabled = !state.sfxEnabled;
    saveState();
    updateSfxIcon();
    if (state.sfxEnabled) sfx.tap();
    showToast(state.sfxEnabled ? 'Sonidos activados' : 'Sonidos silenciados');
  });

  $('btn-toggle-theme').addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    saveState();
    applyTheme();
    sfx.tap();
  });

  $('btn-open-rules').addEventListener('click', () => openModal('modal-rules'));
  $('btn-open-scores').addEventListener('click', () => {
    renderScoreboard();
    openModal('modal-scores');
  });
  $('btn-open-custom').addEventListener('click', () => {
    renderCustomPacks();
    $('custom-pack-error').classList.add('hidden');
    openModal('modal-custom');
  });
  $('btn-open-install').addEventListener('click', () => openModal('modal-install'));
  $('btn-install-action').addEventListener('click', triggerNativeInstall);
  $('btn-install-native-modal').addEventListener('click', () => {
    closeModal('modal-install');
    triggerNativeInstall();
  });
  $('btn-install-dismiss').addEventListener('click', () => {
    state.installBannerDismissed = true;
    saveState();
    updateInstallUI();
  });

  document.querySelectorAll('[data-close-modal]').forEach(btn => {
    btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
  });

  ['modal-rules', 'modal-scores', 'modal-custom', 'modal-install'].forEach(id => {
    $(id).addEventListener('click', (e) => {
      if (e.target.id === id) closeModal(id);
    });
  });

  // Players
  $('form-add-player').addEventListener('submit', (e) => {
    e.preventDefault();
    const input = $('input-player-name');
    const raw = input.value.trim();
    if (!raw) return;
    if (state.players.length >= 14) {
      showToast('Máximo 14 jugadores');
      return;
    }
    if (state.players.some(p => p.toLowerCase() === raw.toLowerCase())) {
      showToast('Ese nombre ya está en la lista');
      return;
    }
    state.players.push(raw);
    input.value = '';
    saveState();
    sfx.tap();
    renderPlayers();
  });

  $('players-list').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-remove-player]');
    if (!btn) return;
    state.players.splice(Number(btn.dataset.removePlayer), 1);
    saveState();
    sfx.tap();
    renderPlayers();
  });

  // Categories
  $('categories-grid').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-cat-id]');
    if (!btn) return;
    const id = btn.dataset.catId;
    if (state.selectedCategories.includes(id)) {
      state.selectedCategories = state.selectedCategories.filter(c => c !== id);
    } else {
      state.selectedCategories.push(id);
    }
    saveState();
    sfx.tap();
    renderCategories();
  });

  $('btn-toggle-all-cats').addEventListener('click', () => {
    const cats = getAllCategories();
    state.selectedCategories = state.selectedCategories.length === cats.length ? [] : cats.map(c => c.id);
    saveState();
    sfx.tap();
    renderCategories();
  });

  // Config
  $('impostor-options').addEventListener('click', (e) => {
    const btn = e.target.closest('.impostor-btn');
    if (!btn || btn.disabled) return;
    state.impostorsSetting = btn.dataset.impostors;
    saveState();
    sfx.tap();
    renderImpostorOptions();
  });

  $('timer-options').addEventListener('click', (e) => {
    const btn = e.target.closest('.timer-btn');
    if (!btn) return;
    state.timerSeconds = Number(btn.dataset.timer);
    saveState();
    sfx.tap();
    renderTimerOptions();
  });

  $('toggle-show-category').addEventListener('click', () => {
    state.showCategoryToImpostor = !state.showCategoryToImpostor;
    saveState();
    sfx.tap();
    renderToggles();
  });

  $('toggle-show-hint').addEventListener('click', () => {
    state.showHintToImpostor = !state.showHintToImpostor;
    saveState();
    sfx.tap();
    renderToggles();
  });

  $('toggle-impostors-know').addEventListener('click', () => {
    state.impostorsKnowEachOther = !state.impostorsKnowEachOther;
    saveState();
    sfx.tap();
    renderToggles();
  });

  $('btn-start-game').addEventListener('click', startMatch);

  // Reveal (silent!)
  $('reveal-card').addEventListener('click', toggleRevealCard);
  $('btn-reveal-action').addEventListener('click', toggleRevealCard);
  $('btn-cancel-round').addEventListener('click', () => {
    stopTimer();
    sfx.tap();
    match = null;
    switchScreen('setup');
  });

  // Discuss
  $('btn-timer-toggle').addEventListener('click', () => {
    sfx.tap();
    if (timerRunning) {
      stopTimer();
      updateTimerUI();
    } else {
      startTimer();
    }
  });
  $('btn-timer-plus').addEventListener('click', () => {
    sfx.tap();
    timerRemaining += 30;
    updateTimerUI();
  });
  $('btn-timer-reset').addEventListener('click', () => {
    sfx.tap();
    stopTimer();
    timerRemaining = state.timerSeconds;
    updateTimerUI();
  });
  $('btn-go-vote').addEventListener('click', () => {
    sfx.tap();
    enterVoteScreen();
  });
  $('btn-reveal-direct').addEventListener('click', revealDirectAnswer);

  // Vote
  $('btn-vote-mode-group').addEventListener('click', () => {
    if (match.voteMode === 'group') return;
    sfx.tap();
    match.voteMode = 'group';
    match.selectedCandidate = null;
    renderVoteScreen();
  });
  $('btn-vote-mode-secret').addEventListener('click', () => {
    if (match.voteMode === 'secret') return;
    sfx.tap();
    match.voteMode = 'secret';
    match.selectedCandidate = null;
    match.secretVoterIdx = 0;
    match.secretVotes = {};
    renderVoteScreen();
  });
  $('vote-candidates').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-candidate-id]');
    if (!btn || btn.disabled) return;
    match.selectedCandidate = Number(btn.dataset.candidateId);
    if (match.voteMode === 'group') sfx.tap();
    renderVoteScreen();
  });
  $('btn-confirm-vote').addEventListener('click', submitVote);
  $('btn-back-discuss').addEventListener('click', () => {
    sfx.tap();
    enterDiscussScreen(false);
  });
  $('btn-skip-vote').addEventListener('click', () => {
    sfx.tap();
    showTieOutcome(null);
  });

  $('btn-steal-win').addEventListener('click', stealWinForImpostors);

  // Scoreboard
  $('btn-reset-scores').addEventListener('click', () => {
    state.scores = {};
    state.roundsPlayed = 0;
    state.impostorHistory = { counts: {}, lastNames: [], lastRound: {}, roundSeq: 0 };
    state.lastStarterName = '';
    saveState();
    sfx.tap();
    renderScoreboard();
    showToast('Puntajes y rotación reiniciados');
  });

  // Custom packs
  $('form-custom-pack').addEventListener('submit', (e) => {
    e.preventDefault();
    const nameInput = $('custom-pack-name');
    const wordsInput = $('custom-pack-words');
    const err = $('custom-pack-error');
    err.classList.add('hidden');

    const name = nameInput.value.trim();
    const lines = wordsInput.value.split(/\r?\n/).map(l => l.trim()).filter(Boolean);

    if (!name) {
      err.textContent = 'Ponele un nombre a tu categoría.';
      err.classList.remove('hidden');
      return;
    }
    const words = lines.map(line => {
      const sep = line.indexOf(':');
      if (sep > 0) return { w: line.slice(0, sep).trim(), h: line.slice(sep + 1).trim() };
      return { w: line, h: '' };
    }).filter(item => item.w.length > 0);

    if (words.length < 3) {
      err.textContent = 'Agregá al menos 3 palabras (una por línea).';
      err.classList.remove('hidden');
      return;
    }

    const id = 'custom_' + Date.now();
    state.customPacks.push({ id, name, words });
    if (!state.selectedCategories.includes(id)) state.selectedCategories.push(id);
    saveState();

    nameInput.value = '';
    wordsInput.value = '';
    sfx.win();
    renderCustomPacks();
    renderCategories();
    showToast(`"${name}" guardada y seleccionada`);
  });

  $('custom-packs-list').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-delete-pack]');
    if (!btn) return;
    const id = btn.dataset.deletePack;
    state.customPacks = state.customPacks.filter(p => p.id !== id);
    state.selectedCategories = state.selectedCategories.filter(cid => cid !== id);
    saveState();
    sfx.tap();
    renderCustomPacks();
    renderCategories();
  });

  // PWA Events
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    updateInstallUI();
  });

  window.addEventListener('appinstalled', () => {
    deferredInstallPrompt = null;
    updateInstallUI();
    showToast('¡El Impostor ya quedó instalada!');
  });

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  // ============================================================
  // INIT
  // ============================================================
  applyTheme();
  updateSfxIcon();
  renderPlayers();
  renderCategories();
  renderTimerOptions();
  renderToggles();
  updateInstallUI();
})();
