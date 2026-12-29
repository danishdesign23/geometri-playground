import { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  Box,
  Boxes,
  CircleDot,
  Droplets,
  Layers,
  MessageSquareMore,
  PackageOpen,
  Phone,
  Puzzle,
  Ruler,
  Search,
  Shapes,
  UserRound,
} from 'lucide-react';
import {
  calculateMetrics,
  GEOHOO_GREETINGS,
  GEOHOO_QUIZZES,
  GEOHOO_TIPS,
  INITIAL_DIMS,
  SHAPE_DATA,
  SHAPE_ORDER,
  type AnalysisFlags,
  type Dimensions,
  type QuizItem,
  type ShapeId,
} from './data/shapes';
import { GeohooCard } from './components/GeohooCard';
import { GeometryViewport } from './components/GeometryViewport';
import { ShapeIcon } from './components/ShapeIcon';

function AnimatedNumber({ value }: { value: number }) {
  const [display, setDisplay] = useState(value);
  const currentRef = useRef(0);

  useEffect(() => {
    const from = currentRef.current;
    const to = value;
    currentRef.current = to;
    const t0 = performance.now();
    const dur = 550;
    let raf = 0;

    const step = (now: number) => {
      const k = Math.min(1, (now - t0) / dur);
      const e = 1 - Math.pow(1 - k, 3);
      setDisplay(from + (to - from) * e);
      if (k < 1) {
        raf = requestAnimationFrame(step);
      } else {
        setDisplay(to);
      }
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [value]);

  return (
    <>
      {display.toLocaleString('id-ID', { maximumFractionDigits: 1 })}
    </>
  );
}

export default function App() {
  const [currentShape, setCurrentShape] = useState<ShapeId>('cube');
  const [dims, setDims] = useState<Dimensions>(INITIAL_DIMS);
  const [lastDimLabel, setLastDimLabel] = useState<number>(30);
  const [isNetOpen, setIsNetOpen] = useState(false);
  const [flags, setFlags] = useState<AnalysisFlags>({
    edges: false,
    faces: false,
    corners: false,
  });

  const [speechHtml, setSpeechHtml] = useState<string>(
    'Halo Sobat Geometri! Aku <span class="text-orange-600">Geohoo</span>! Yuk klik bangun ruang di samping atau putar objek 3D di bawah ini untuk melihat keajaiban geometri! 🚀',
  );
  const [speechKey, setSpeechKey] = useState(0);
  const [activeQuiz, setActiveQuiz] = useState<QuizItem | null>(null);
  const [toastMsg, setToastMsg] = useState('');
  const [toastShow, setToastShow] = useState(false);
  const toastTimerRef = useRef<number | null>(null);
  const sliderCooldownRef = useRef(false);

  const shapeDef = SHAPE_DATA[currentShape];
  const metrics = useMemo(
    () => calculateMetrics(currentShape, dims),
    [currentShape, dims],
  );

  const talk = (html: string, hideQuiz = true) => {
    if (hideQuiz) setActiveQuiz(null);
    setSpeechHtml(html);
    setSpeechKey((k) => k + 1);
  };

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setToastShow(true);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastShow(false), 3400);
  };

  const handleSelectShape = (shape: ShapeId) => {
    setCurrentShape(shape);
    const nextNet = shape === 'sphere' ? false : isNetOpen;
    if (shape === 'sphere' && isNetOpen) setIsNetOpen(false);
    if (nextNet) {
      talk(SHAPE_DATA[shape].geohooNet.replace('{s}', String(dims.dim1)));
    } else {
      talk(SHAPE_DATA[shape].geohooIntro);
    }
  };

  const handleSliderChange = (key: keyof Dimensions, val: number) => {
    setDims((prev) => ({ ...prev, [key]: val }));
    setLastDimLabel(val);

    if (!sliderCooldownRef.current) {
      sliderCooldownRef.current = true;
      talk(
        `Wushh! Ukuran diubah ke <b>${val} cm</b>! Lihat bagaimana bentuk serta Volume dan Luas Permukaannya ikut menyesuaikan! 📐`,
      );
      window.setTimeout(() => {
        sliderCooldownRef.current = false;
      }, 3500);
    }
  };

  const toggleAnalysis = (type: keyof AnalysisFlags) => {
    if (isNetOpen) setIsNetOpen(false);
    setFlags((prev) => {
      const next = !prev[type];
      if (type === 'edges') {
        talk(
          next
            ? 'Garis <b>Rusuk (Merah)</b> aktif! Rusuk adalah garis pertemuan antara dua sisi bangun ruang. 🔴'
            : 'Mode sorotan Rusuk (Merah) dimatikan.',
        );
      } else if (type === 'faces') {
        talk(
          next
            ? 'Mode <b>Sisi Transparan (Putih)</b> aktif! Sekarang kamu bisa menembus pandang melihat bidang sisi bangun ruang! ⚪'
            : 'Mode Sisi Transparan (Putih) dimatikan.',
        );
      } else {
        talk(
          next
            ? 'Titik <b>Sudut (Hitam)</b> aktif! Titik sudut adalah titik pojok tempat bertemunya tiga rusuk atau lebih! ⚫'
            : 'Mode sorotan Titik Sudut (Hitam) dimatikan.',
        );
      }
      return { ...prev, [type]: next };
    });
  };

  const handleToggleNet = () => {
    if (currentShape === 'sphere') {
      showToast('Bola tidak memiliki jaring-jaring bidang datar 2D!');
      talk(SHAPE_DATA.sphere.geohooNet);
      return;
    }
    const next = !isNetOpen;
    setIsNetOpen(next);
    if (next) {
      talk(shapeDef.geohooNet.replace('{s}', String(dims.dim1)));
    } else {
      talk(
        `Hap! Jaring-jaring 2D sudah dilipat kembali menjadi <b>${shapeDef.name} 3D</b> yang utuh! 📦`,
      );
    }
  };

  const handleRandomTip = () => {
    const tip = GEOHOO_TIPS[Math.floor(Math.random() * GEOHOO_TIPS.length)];
    talk(tip);
  };

  const handleMiniQuiz = () => {
    const quiz = GEOHOO_QUIZZES[Math.floor(Math.random() * GEOHOO_QUIZZES.length)];
    talk(`<b>${quiz.q}</b>`, false);
    setActiveQuiz(quiz);
  };

  const handleAnswerQuiz = (idx: number) => {
    if (!activeQuiz) return;
    if (idx === activeQuiz.answer) {
      talk(`✅ <b>BENAR!</b> ${activeQuiz.explain}`);
    } else {
      talk(
        `❌ <b>Ups, kurang tepat!</b> Jawaban yang benar adalah <b>${activeQuiz.options[activeQuiz.answer]}</b>. Yuk coba kuis lagi!`,
      );
    }
  };

  const handlePokeGeohoo = () => {
    const pick = GEOHOO_GREETINGS[Math.floor(Math.random() * GEOHOO_GREETINGS.length)];
    talk(pick);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* NOTIFIKASI TOAST KARTUN */}
      <div className={`cartoon-toast fixed top-24 z-[10000] ${toastShow ? 'show' : ''}`}>
        <div className="bg-amber-300 border-3 border-slate-800 rounded-2xl px-5 py-3 shadow-[4px_4px_0px_#1e293b] flex items-center gap-3 font-bold text-slate-900 text-sm">
          <span className="text-xl">🦉</span>
          <span>{toastMsg}</span>
        </div>
      </div>

      {/* HEADER UTAMA */}
      <header className="bg-gradient-to-r from-sky-400 via-blue-500 to-indigo-500 border-b-4 border-slate-800 sticky top-0 z-50 px-4 md:px-6 py-3 shadow-[0_4px_0px_#1e293b]">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row justify-between items-center gap-3">
          {/* Logo & Judul */}
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-orange-500 border-3 border-slate-800 shadow-[3px_3px_0px_#1e293b] logo-wobble flex items-center justify-center text-white font-cartoon font-bold text-2xl -rotate-3 flex-shrink-0">
              <Boxes className="w-6 h-6" aria-hidden="true" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-white drop-shadow-[2px_2px_0px_#1e293b]">
                  GEOMETRI PLAYGROUND
                </h1>
                <span className="badge-pulse bg-yellow-300 text-slate-900 border-2 border-slate-800 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full shadow-[2px_2px_0px_#1e293b] uppercase tracking-wider">
                  Edisi Interaktif
                </span>
              </div>
              <p className="text-xs md:text-sm text-sky-50 font-extrabold drop-shadow-[1px_1px_0px_#1e293b]">
                Belajar Bangun Ruang 3D Seru Bareng{' '}
                <span className="text-yellow-300 underline decoration-wavy">Geohoo!</span>
              </p>
            </div>
          </div>

          {/* Kredit Pembuat & Kontak WhatsApp */}
          <div className="bg-white border-3 border-slate-800 rounded-2xl px-3.5 py-2 shadow-[3px_3px_0px_#1e293b] flex flex-col sm:flex-row items-center gap-2 sm:gap-3 text-xs">
            <div className="flex flex-wrap justify-center items-center gap-2">
              <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-300 px-2 py-1 rounded-xl">
                <span className="bg-sky-200 border border-slate-800 px-1.5 py-0.5 rounded-md text-sky-900">
                  <UserRound className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
                <span className="font-extrabold text-slate-800">Setyo Angga Maulana</span>
                <a
                  href="https://wa.me/6288227587161"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-emerald-400 hover:bg-emerald-300 text-slate-900 border-2 border-slate-800 px-2 py-0.5 rounded-lg font-extrabold transition transform hover:scale-105 inline-flex items-center gap-1"
                >
                  <Phone className="w-3 h-3" aria-hidden="true" /> 0882-2758-7161
                </a>
              </div>
              <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-300 px-2 py-1 rounded-xl">
                <span className="bg-purple-200 border border-slate-800 px-1.5 py-0.5 rounded-md text-purple-900">
                  <UserRound className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
                <span className="font-extrabold text-slate-800">Akmal Muqsidinata</span>
                <a
                  href="https://wa.me/6285198227067"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-emerald-400 hover:bg-emerald-300 text-slate-900 border-2 border-slate-800 px-2 py-0.5 rounded-lg font-extrabold transition transform hover:scale-105 inline-flex items-center gap-1"
                >
                  <Phone className="w-3 h-3" aria-hidden="true" /> 0851-9822-7067
                </a>
              </div>
            </div>
            <div className="bg-amber-200 border-2 border-slate-800 text-slate-900 px-3 py-1 rounded-xl font-extrabold text-[11px] flex items-center gap-1.5 text-center shadow-[2px_2px_0px_#1e293b]">
              <MessageSquareMore className="w-4 h-4 text-orange-600 shrink-0" aria-hidden="true" />
              <span>Mau tanya-tanya seputar Geometri Playground? Chat no ini ya! Gausah sungkan 😊</span>
            </div>
          </div>
        </div>
      </header>

      {/* KONTEN UTAMA */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* PANEL KONTROL & NAVIGASI (KIRI - 4 KOLOM) */}
        <section className="lg:col-span-4 space-y-5">
          {/* 1. Pilih Bangun Ruang */}
          <div className="cartoon-card p-5 bg-white">
            <h2 className="text-base font-bold text-slate-800 mb-3.5 flex items-center gap-2">
              <span className="w-7 h-7 rounded-lg bg-orange-400 border-2 border-slate-800 text-white flex items-center justify-center text-sm shadow-[2px_2px_0px_#1e293b]">
                <Shapes className="w-4 h-4" aria-hidden="true" />
              </span>
              Pilih Bangun Ruang
            </h2>
            <div className="grid grid-cols-3 gap-2.5">
              {SHAPE_ORDER.map((id) => {
                const item = SHAPE_DATA[id];
                const active = currentShape === id;
                const isSphere = id === 'sphere';
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => handleSelectShape(id)}
                    aria-pressed={active}
                    className={`cartoon-btn py-2.5 px-2 font-cartoon text-xs flex ${
                      isSphere
                        ? 'items-center justify-center gap-2 col-span-3'
                        : 'flex-col items-center gap-1'
                    } ${
                      active
                        ? `${item.btnActiveBg} font-bold ring-2 ring-slate-900 scale-[1.03]`
                        : `${item.btnInactiveBg} font-semibold`
                    }`}
                  >
                    <ShapeIcon shape={id} className="w-5 h-5" active={active} />
                    <span>{isSphere ? 'Bola (Sphere)' : item.name === 'Limas Segi Empat' ? 'Limas' : item.name === 'Prisma Segitiga' ? 'Prisma' : item.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Pengaturan Dimensi Objek */}
          <div className="cartoon-card p-5 bg-sky-50 space-y-4">
            <h2 className="text-base font-bold text-slate-800 flex items-center justify-between">
              <span className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-lg bg-sky-400 border-2 border-slate-800 text-white flex items-center justify-center text-sm shadow-[2px_2px_0px_#1e293b]">
                  <Ruler className="w-4 h-4" aria-hidden="true" />
                </span>
                Atur Ukuran (cm)
              </span>
              <span className="text-xs font-extrabold bg-yellow-300 border-2 border-slate-800 text-slate-900 px-2.5 py-0.5 rounded-full shadow-[2px_2px_0px_#1e293b]">
                {lastDimLabel} cm
              </span>
            </h2>

            <div className="space-y-3.5">
              {currentShape === 'cuboid' ? (
                <>
                  <div>
                    <div className="flex justify-between text-xs font-extrabold text-slate-700 mb-1">
                      <span>Panjang (p)</span>
                      <span className="bg-white border border-slate-800 px-2 rounded-md text-orange-600">
                        {dims.dim1} cm
                      </span>
                    </div>
                    <input
                      type="range"
                      min={1}
                      max={100}
                      value={dims.dim1}
                      className="cartoon-slider"
                      onChange={(e) => handleSliderChange('dim1', Number(e.target.value))}
                    />
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-extrabold text-slate-700 mb-1">
                      <span>Lebar (l)</span>
                      <span className="bg-white border border-slate-800 px-2 rounded-md text-emerald-600">
                        {dims.dim2} cm
                      </span>
                    </div>
                    <input
                      type="range"
                      min={1}
                      max={100}
                      value={dims.dim2}
                      className="cartoon-slider"
                      onChange={(e) => handleSliderChange('dim2', Number(e.target.value))}
                    />
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-extrabold text-slate-700 mb-1">
                      <span>Tinggi (t)</span>
                      <span className="bg-white border border-slate-800 px-2 rounded-md text-sky-600">
                        {dims.dim3} cm
                      </span>
                    </div>
                    <input
                      type="range"
                      min={1}
                      max={100}
                      value={dims.dim3}
                      className="cartoon-slider"
                      onChange={(e) => handleSliderChange('dim3', Number(e.target.value))}
                    />
                  </div>
                </>
              ) : currentShape === 'cone' || currentShape === 'cylinder' ? (
                <>
                  <div>
                    <div className="flex justify-between text-xs font-extrabold text-slate-700 mb-1">
                      <span>Jari-jari Alas (r)</span>
                      <span className="bg-white border border-slate-800 px-2 rounded-md text-orange-600">
                        {dims.dim1} cm
                      </span>
                    </div>
                    <input
                      type="range"
                      min={1}
                      max={100}
                      value={dims.dim1}
                      className="cartoon-slider"
                      onChange={(e) => handleSliderChange('dim1', Number(e.target.value))}
                    />
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-extrabold text-slate-700 mb-1">
                      <span>Tinggi (t)</span>
                      <span className="bg-white border border-slate-800 px-2 rounded-md text-sky-600">
                        {dims.dim3} cm
                      </span>
                    </div>
                    <input
                      type="range"
                      min={1}
                      max={100}
                      value={dims.dim3}
                      className="cartoon-slider"
                      onChange={(e) => handleSliderChange('dim3', Number(e.target.value))}
                    />
                  </div>
                </>
              ) : (
                <div>
                  <div className="flex justify-between text-xs font-extrabold text-slate-700 mb-1">
                    <span>
                      {currentShape === 'sphere'
                        ? 'Jari-jari Bola (r)'
                        : 'Panjang Sisi / Alas (s)'}
                    </span>
                    <span className="bg-white border border-slate-800 px-2 rounded-md text-orange-600">
                      {dims.dim1} cm
                    </span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={100}
                    value={dims.dim1}
                    className="cartoon-slider"
                    onChange={(e) => handleSliderChange('dim1', Number(e.target.value))}
                  />
                </div>
              )}
            </div>
          </div>

          {/* 3. Detektor Unsur Ruang */}
          <div className="cartoon-card p-5 bg-white space-y-3">
            <h2 className="text-base font-bold text-slate-800 flex items-center gap-2">
              <span className="w-7 h-7 rounded-lg bg-emerald-400 border-2 border-slate-800 text-white flex items-center justify-center text-sm shadow-[2px_2px_0px_#1e293b]">
                <Search className="w-4 h-4" aria-hidden="true" />
              </span>
              Detektor Unsur Ruang
            </h2>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => toggleAnalysis('edges')}
                aria-pressed={flags.edges}
                className={`cartoon-btn py-2.5 px-1.5 font-extrabold text-[11px] flex flex-col items-center gap-1 ${
                  flags.edges
                    ? 'bg-rose-400 text-slate-900 ring-2 ring-slate-900'
                    : 'bg-rose-50 hover:bg-rose-100 text-slate-800'
                }`}
              >
                <span className="font-cartoon font-extrabold text-base text-rose-600 leading-none">
                  ///
                </span>
                Rusuk (Merah)
              </button>
              <button
                type="button"
                onClick={() => toggleAnalysis('faces')}
                aria-pressed={flags.faces}
                className={`cartoon-btn py-2.5 px-1.5 font-extrabold text-[11px] flex flex-col items-center gap-1 ${
                  flags.faces
                    ? 'bg-white text-slate-900 ring-2 ring-slate-900'
                    : 'bg-slate-100 hover:bg-white text-slate-800'
                }`}
              >
                <span className="w-4 h-4 rounded bg-white border-2 border-slate-800 inline-block" />
                Sisi (Putih)
              </button>
              <button
                type="button"
                onClick={() => toggleAnalysis('corners')}
                aria-pressed={flags.corners}
                className={`cartoon-btn py-2.5 px-1.5 font-extrabold text-[11px] flex flex-col items-center gap-1 ${
                  flags.corners
                    ? 'bg-slate-800 text-white ring-2 ring-orange-400'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-800'
                }`}
              >
                <CircleDot
                  className={`w-4 h-4 ${flags.corners ? 'text-white' : 'text-slate-900'}`}
                  aria-hidden="true"
                />
                Sudut (Hitam)
              </button>
            </div>
          </div>

          {/* 4. Bedah Jaring-Jaring 2D */}
          <div className="cartoon-card p-5 bg-amber-50 space-y-3">
            <h2 className="text-base font-bold text-slate-800 flex items-center gap-2">
              <span className="w-7 h-7 rounded-lg bg-amber-400 border-2 border-slate-800 text-slate-900 flex items-center justify-center text-sm shadow-[2px_2px_0px_#1e293b]">
                <PackageOpen className="w-4 h-4" aria-hidden="true" />
              </span>
              Bedah Jaring-Jaring 2D
            </h2>
            <button
              type="button"
              onClick={handleToggleNet}
              className={`cartoon-btn w-full py-3 px-4 font-cartoon font-bold text-sm tracking-wide flex items-center justify-center gap-2 ${
                isNetOpen
                  ? 'bg-yellow-300 hover:bg-yellow-200 text-slate-900 ring-2 ring-slate-900'
                  : 'bg-orange-400 hover:bg-orange-300 text-slate-900'
              }`}
            >
              {isNetOpen ? (
                <>
                  <Box className="w-4 h-4 text-orange-600" aria-hidden="true" />
                  <span>Lipat Kembali ke 3D</span>
                </>
              ) : (
                <>
                  <Puzzle className="w-4 h-4 text-white drop-shadow-[1px_1px_0px_#1e293b]" aria-hidden="true" />
                  <span>Buka Jaring-Jaring 2D</span>
                </>
              )}
            </button>
          </div>

          {/* 5. Catatan Rumus Geohoo */}
          <div className="cartoon-card p-5 bg-purple-50 space-y-3">
            <h2 className="text-base font-bold text-slate-800 flex items-center gap-2">
              <span className="w-7 h-7 rounded-lg bg-purple-500 border-2 border-slate-800 text-white flex items-center justify-center text-sm shadow-[2px_2px_0px_#1e293b]">
                <BookOpen className="w-4 h-4" aria-hidden="true" />
              </span>
              Catatan Rumus Geohoo
            </h2>
            <div key={currentShape} className="info-panel-anim space-y-3 text-xs text-slate-800 font-semibold">
              <div className="bg-white p-3 rounded-xl border-2 border-slate-800 shadow-[2px_2px_0px_#1e293b]">
                <span className="text-orange-600 font-cartoon font-bold text-sm">
                  {shapeDef.name}:
                </span>{' '}
                {shapeDef.desc}
              </div>
              <div className="p-3 bg-white rounded-xl border-2 border-slate-800 shadow-[2px_2px_0px_#1e293b] space-y-1.5">
                <div>
                  <span className="bg-sky-200 border border-slate-800 px-1.5 py-0.5 rounded text-slate-900 font-extrabold">
                    Volume:
                  </span>{' '}
                  <code className="font-bold text-sky-800">{shapeDef.vFormula}</code>
                </div>
                <div>
                  <span className="bg-purple-200 border border-slate-800 px-1.5 py-0.5 rounded text-slate-900 font-extrabold">
                    Luas:
                  </span>{' '}
                  <code className="font-bold text-purple-800">{shapeDef.sFormula}</code>
                </div>
                <div>
                  <span className="bg-emerald-200 border border-slate-800 px-1.5 py-0.5 rounded text-slate-900 font-extrabold">
                    Rusuk:
                  </span>{' '}
                  <code className="font-bold text-emerald-800">{shapeDef.rFormula}</code>
                </div>
              </div>
              <div className="bg-amber-100 p-2.5 rounded-xl border-2 border-slate-800 text-slate-800 font-extrabold leading-relaxed">
                {shapeDef.properties.map((p) => (
                  <div key={p}>• {p}</div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* AREA 3D, MASKOT GEOHOO & KALKULASI (KANAN - 8 KOLOM) */}
        <section className="lg:col-span-8 flex flex-col gap-5">
          {/* BANNER MASKOT INTERAKTIF: GEOHOO */}
          <GeohooCard
            speechHtml={speechHtml}
            speechKey={speechKey}
            activeQuiz={activeQuiz}
            onClickTip={handleRandomTip}
            onClickQuiz={handleMiniQuiz}
            onAnswerQuiz={handleAnswerQuiz}
            onPokeGeohoo={handlePokeGeohoo}
          />

          {/* KANVAS SIMULASI 3D & JARING-JARING 2D */}
          <GeometryViewport
            shape={currentShape}
            dims={dims}
            flags={flags}
            isNetOpen={isNetOpen}
            onToggleNet={handleToggleNet}
            onResetTalk={() =>
              talk('Sudut pandang kamera 3D sudah dikembalikan ke posisi awal! 🔄')
            }
          />

          {/* KARTU HASIL PERHITUNGAN REAL-TIME */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
            <div className="cartoon-card p-4 bg-gradient-to-br from-sky-200 to-blue-100">
              <div className="inline-flex items-center gap-1.5 bg-white border-2 border-slate-800 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold text-sky-800 uppercase">
                <Droplets className="w-3.5 h-3.5" aria-hidden="true" /> Volume (V)
              </div>
              <div className="text-2xl font-cartoon font-bold text-slate-900 mt-1.5">
                <AnimatedNumber value={metrics.volume} />
              </div>
              <div className="text-[11px] font-bold text-slate-600">cm³ (satuan kubik)</div>
            </div>

            <div className="cartoon-card p-4 bg-gradient-to-br from-purple-200 to-pink-100">
              <div className="inline-flex items-center gap-1.5 bg-white border-2 border-slate-800 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold text-purple-800 uppercase">
                <Layers className="w-3.5 h-3.5" aria-hidden="true" /> Luas Permukaan (L)
              </div>
              <div className="text-2xl font-cartoon font-bold text-slate-900 mt-1.5">
                <AnimatedNumber value={metrics.surface} />
              </div>
              <div className="text-[11px] font-bold text-slate-600">cm² (satuan persegi)</div>
            </div>

            <div className="cartoon-card p-4 bg-gradient-to-br from-emerald-200 to-teal-100">
              <div className="inline-flex items-center gap-1.5 bg-white border-2 border-slate-800 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold text-emerald-800 uppercase">
                <Ruler className="w-3.5 h-3.5" aria-hidden="true" /> Total Panjang Rusuk
              </div>
              <div className="text-2xl font-cartoon font-bold text-slate-900 mt-1.5">
                <AnimatedNumber value={metrics.edges} />
              </div>
              <div className="text-[11px] font-bold text-slate-600">cm (keliling kerangka)</div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER CERIA */}
      <footer className="mt-6 border-t-4 border-slate-800 bg-amber-300 py-3 px-4 text-xs font-extrabold text-slate-900">
        <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="shrink-0 bg-white border-2 border-slate-800 rounded-xl px-2.5 py-1 shadow-[2px_2px_0px_#1e293b]">
            <img
              src="/assets/aistudio/logo_danish_09f9d459.png"
              alt="Logo Danish Printcopy"
              className="h-7 sm:h-8 w-auto object-contain block"
            />
          </div>
          <p className="flex-1 text-center leading-relaxed">
            GEOMETRI PLAYGROUND &copy; 2026 &bull; Belajar Matematika Jadi Seru Bareng Geohoo! &bull; Karya{' '}
            <span className="underline">Setyo Angga Maulana</span> &amp;{' '}
            <span className="underline">Akmal Muqsidinata</span>
          </p>
          <div className="hidden lg:block w-[134px] shrink-0" aria-hidden="true" />
        </div>
      </footer>
    </div>
  );
}
