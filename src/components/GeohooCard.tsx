import { useState } from 'react';
import { Bot } from 'lucide-react';
import type { QuizItem } from '../data/shapes';

interface GeohooCardProps {
  speechHtml: string;
  speechKey: number;
  activeQuiz: QuizItem | null;
  onClickTip: () => void;
  onClickQuiz: () => void;
  onAnswerQuiz: (idx: number) => void;
  onPokeGeohoo: () => void;
}

export function GeohooCard({
  speechHtml,
  speechKey,
  activeQuiz,
  onClickTip,
  onClickQuiz,
  onAnswerQuiz,
  onPokeGeohoo,
}: GeohooCardProps) {
  const [jumping, setJumping] = useState(false);

  const triggerJump = () => {
    setJumping(false);
    requestAnimationFrame(() => setJumping(true));
    window.setTimeout(() => setJumping(false), 600);
  };

  return (
    <div className="cartoon-card p-4 bg-gradient-to-r from-orange-100 via-amber-50 to-sky-100 flex flex-col sm:flex-row items-center justify-between gap-4 relative overflow-visible">
      {/* Gelembung Dialog Komik */}
      <div className="speech-bubble p-3.5 sm:p-4 flex-1 w-full">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
          <span className="inline-flex items-center gap-1.5 bg-orange-500 text-white text-[11px] font-cartoon font-bold px-2.5 py-0.5 rounded-full border-2 border-slate-800">
            <Bot className="w-3.5 h-3.5" aria-hidden="true" />
            GEOHOO • Asisten Geometri
          </span>
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => {
                triggerJump();
                onClickTip();
              }}
              className="bg-sky-300 hover:bg-sky-200 text-slate-900 border-2 border-slate-800 rounded-lg px-2.5 py-0.5 text-[11px] font-extrabold shadow-[2px_2px_0px_#1e293b] active:translate-y-0.5 transition cursor-pointer"
              title="Tips Seru"
            >
              💡 Tips
            </button>
            <button
              type="button"
              onClick={() => {
                triggerJump();
                onClickQuiz();
              }}
              className="bg-emerald-300 hover:bg-emerald-200 text-slate-900 border-2 border-slate-800 rounded-lg px-2.5 py-0.5 text-[11px] font-extrabold shadow-[2px_2px_0px_#1e293b] active:translate-y-0.5 transition cursor-pointer"
              title="Tantangan Kuis Geometri"
            >
              🎯 Kuis Kilat!
            </button>
          </div>
        </div>

        <p
          key={speechKey}
          className="speech-in text-xs sm:text-sm font-extrabold text-slate-800 leading-relaxed"
          dangerouslySetInnerHTML={{ __html: speechHtml }}
        />

        {activeQuiz && (
          <div className="mt-2.5 flex flex-wrap gap-2">
            {activeQuiz.options.map((opt, idx) => (
              <button
                key={opt}
                type="button"
                onClick={() => {
                  triggerJump();
                  onAnswerQuiz(idx);
                }}
                style={{ animationDelay: `${idx * 90}ms` }}
                className="pop-in bg-yellow-300 hover:bg-yellow-200 border-2 border-slate-800 rounded-xl px-3 py-1 text-xs font-extrabold text-slate-900 shadow-[2px_2px_0px_#1e293b] active:translate-y-0.5 transition cursor-pointer"
              >
                {opt}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Karakter SVG Maskot Geohoo persis dari file HTML */}
      <button
        type="button"
        onClick={() => {
          triggerJump();
          onPokeGeohoo();
        }}
        title="Klik Geohoo untuk menyapa!"
        className="cursor-pointer select-none flex-shrink-0 flex flex-col items-center group focus:outline-none"
      >
        <div
          className={`${jumping ? 'geohoo-jump' : 'geohoo-idle'} w-32 h-32 sm:w-36 sm:h-36 drop-shadow-[3px_4px_0px_rgba(30,41,59,0.28)] transition-transform group-hover:scale-105`}
        >
          <svg
            viewBox="0 0 220 215"
            className="w-full h-full overflow-visible"
            xmlns="http://www.w3.org/2000/svg"
            aria-label="Maskot Geohoo"
          >
            <defs>
              <linearGradient id="whiteArmor" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="70%" stopColor="#f1f5f9" />
                <stop offset="100%" stopColor="#cbd5e1" />
              </linearGradient>
              <linearGradient id="orangeArmor" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fb923c" />
                <stop offset="55%" stopColor="#f97316" />
                <stop offset="100%" stopColor="#c2410c" />
              </linearGradient>
              <linearGradient id="darkArmor" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#334155" />
                <stop offset="50%" stopColor="#1e293b" />
                <stop offset="100%" stopColor="#0f172a" />
              </linearGradient>
              <radialGradient id="eyeGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#fef08a" />
                <stop offset="55%" stopColor="#facc15" />
                <stop offset="85%" stopColor="#f97316" />
                <stop offset="100%" stopColor="#ea580c" />
              </radialGradient>
            </defs>

            {/* SAYAP MEKANIK BERLAPIS */}
            <g stroke="#0f172a" strokeWidth="3" strokeLinejoin="round">
              <path d="M58 108 L18 96 C12 103, 20 112, 34 114 L56 116 Z" fill="url(#orangeArmor)" />
              <path d="M24 98 L16 96 C13 101, 17 107, 25 109 Z" fill="#0f172a" />
              <path d="M55 115 L10 118 C6 126, 16 133, 32 130 L56 124 Z" fill="url(#whiteArmor)" />
              <path d="M20 117 L10 118 C7 123, 12 128, 22 128 Z" fill="url(#orangeArmor)" />
              <path d="M56 123 L14 140 C12 148, 24 152, 38 144 L58 131 Z" fill="url(#orangeArmor)" />
              <path d="M22 137 L14 140 C13 145, 19 149, 27 146 Z" fill="#0f172a" />
              <path d="M60 130 L28 156 C28 164, 40 165, 50 154 L64 136 Z" fill="url(#whiteArmor)" />
              <path d="M35 151 L28 156 C28 161, 35 163, 41 158 Z" fill="url(#orangeArmor)" />
              <path d="M64 136 L44 166 C46 173, 56 172, 62 160 L70 142 Z" fill="url(#orangeArmor)" />
              <path d="M148 118 L174 114 C178 121, 170 128, 158 128 L146 126 Z" fill="url(#orangeArmor)" />
              <path d="M148 126 L178 130 C180 137, 170 142, 158 138 L146 133 Z" fill="url(#whiteArmor)" />
              <path d="M146 133 L172 145 C172 152, 162 154, 152 147 L144 139 Z" fill="url(#orangeArmor)" />
            </g>

            {/* KAKI ROBOT FUTURISTIK */}
            <g stroke="#0f172a" strokeWidth="3" strokeLinejoin="round">
              <rect x="74" y="150" width="22" height="22" rx="8" fill="url(#whiteArmor)" />
              <path d="M74 156 L96 156 L96 163 L74 163 Z" fill="#0f172a" />
              <circle cx="85" cy="164" r="4" fill="url(#orangeArmor)" />
              <path d="M64 182 C64 169, 98 169, 99 182 L101 193 C101 197, 62 197, 62 193 Z" fill="url(#whiteArmor)" />
              <path d="M63 185 Q81 180 100 185 L101 191 Q81 187 62 191 Z" fill="url(#orangeArmor)" />
              <path d="M62 191 Q81 188 101 191 L101 196 C101 198, 62 198, 62 196 Z" fill="#0f172a" />

              <rect x="112" y="150" width="22" height="22" rx="8" fill="url(#whiteArmor)" />
              <path d="M112 156 L134 156 L134 163 L112 163 Z" fill="#0f172a" />
              <circle cx="123" cy="164" r="4" fill="url(#orangeArmor)" />
              <path d="M109 182 C110 169, 144 169, 144 182 L146 193 C146 197, 107 197, 107 193 Z" fill="url(#whiteArmor)" />
              <path d="M108 185 Q127 180 145 185 L146 191 Q127 187 107 191 Z" fill="url(#orangeArmor)" />
              <path d="M107 191 Q127 188 146 191 L146 196 C146 198, 107 198, 107 196 Z" fill="#0f172a" />
            </g>

            {/* BADAN ARMOR */}
            <g stroke="#0f172a" strokeWidth="3" strokeLinejoin="round">
              <path d="M68 106 L140 106 C145 126, 142 148, 134 156 L74 156 C66 148, 63 126, 68 106 Z" fill="url(#whiteArmor)" />
              <path d="M68 136 Q104 150 140 136 L136 154 Q104 163 72 154 Z" fill="url(#darkArmor)" />
              <path d="M72 141 Q104 153 136 141" fill="none" stroke="#f97316" strokeWidth="3.5" strokeLinecap="round" />
              <g transform="translate(104, 124)">
                <polygon points="0,-13 11.5,-6.5 11.5,6.5 0,13 -11.5,6.5 -11.5,-6.5" fill="#ffffff" stroke="#f97316" strokeWidth="2.6" />
                <polyline points="-11.5,-6.5 0,0 11.5,-6.5" fill="none" stroke="#f97316" strokeWidth="2.4" />
                <line x1="0" y1="0" x2="0" y2="13" stroke="#f97316" strokeWidth="2.4" />
              </g>
            </g>

            {/* LENGAN KIRI + TONGKAT PENUNJUK */}
            <g className="geohoo-arm-pointer" stroke="#0f172a" strokeWidth="3" strokeLinejoin="round">
              <path d="M136 105 C148 104, 156 112, 155 122 L139 124 Z" fill="url(#whiteArmor)" />
              <path d="M142 106 C150 106, 155 111, 155 116 L142 116 Z" fill="url(#orangeArmor)" />
              <rect x="143" y="116" width="16" height="22" rx="8" fill="url(#whiteArmor)" transform="rotate(-28 151 127)" />
              <circle cx="160" cy="116" r="8.5" fill="url(#darkArmor)" />
              <line x1="161" y1="115" x2="195" y2="62" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" />
              <line x1="186" y1="76" x2="195" y2="62" stroke="#f97316" strokeWidth="5.5" strokeLinecap="round" />
              <circle cx="195.5" cy="61.5" r="3" fill="#facc15" stroke="#0f172a" strokeWidth="1.8" />
            </g>

            {/* LENGAN KANAN + BUKU GEOMETRI */}
            <g stroke="#0f172a" strokeWidth="3" strokeLinejoin="round">
              <path d="M72 105 C60 104, 52 112, 53 122 L69 124 Z" fill="url(#whiteArmor)" />
              <path d="M66 106 C58 106, 53 111, 53 116 L66 116 Z" fill="url(#orangeArmor)" />
              <g transform="translate(52, 113) rotate(-6)">
                <rect x="2" y="2" width="32" height="40" rx="4" fill="#f8fafc" />
                <rect x="0" y="5" width="30" height="39" rx="4" fill="url(#darkArmor)" />
                <g transform="translate(15, 24)">
                  <polygon points="0,-8 7,-4 7,4 0,8 -7,4 -7,-4" fill="none" stroke="#f97316" strokeWidth="2.2" />
                  <polyline points="-7,-4 0,0 7,-4" fill="none" stroke="#f97316" strokeWidth="1.8" />
                  <line x1="0" y1="0" x2="0" y2="8" stroke="#f97316" strokeWidth="1.8" />
                </g>
              </g>
              <rect x="49" y="122" width="16" height="18" rx="8" fill="url(#whiteArmor)" transform="rotate(20 57 131)" />
              <circle cx="64" cy="136" r="7.5" fill="url(#darkArmor)" />
            </g>

            {/* KEPALA BURUNG HANTU ROBOT CHIBI */}
            <g stroke="#0f172a" strokeWidth="3.2" strokeLinejoin="round">
              <polygon points="48,68 30,65 44,82 34,88 50,94" fill="url(#whiteArmor)" />
              <polygon points="160,68 178,65 164,82 174,88 158,94" fill="url(#whiteArmor)" />
              <path d="M62 52 C44 42, 30 24, 26 14 C44 20, 68 30, 84 42 Z" fill="url(#orangeArmor)" />
              <path d="M146 52 C164 42, 178 24, 182 14 C164 20, 140 30, 124 42 Z" fill="url(#orangeArmor)" />
              <ellipse cx="104" cy="72" rx="57" ry="44" fill="url(#whiteArmor)" />
              <path d="M76 31 L104 49 L132 31 L122 29 L104 41 L86 29 Z" fill="url(#orangeArmor)" />
              <path d="M88 28 L104 38 L120 28" fill="none" stroke="#0f172a" strokeWidth="2.5" />
              <path d="M56 71 C56 50, 93 48, 104 63 C115 48, 152 50, 152 71 C152 93, 120 98, 104 89 C88 98, 56 93, 56 71 Z" fill="url(#darkArmor)" />
            </g>

            {/* MATA BULAT BESAR BERCAHAYA */}
            <g className="geohoo-eyes">
              <circle cx="80" cy="73" r="16" fill="url(#eyeGlow)" stroke="#f97316" strokeWidth="1.5" />
              <circle cx="82" cy="72" r="9.5" fill="#0f172a" />
              <circle cx="77" cy="67" r="3.5" fill="#ffffff" />
              <circle cx="86" cy="76" r="1.5" fill="#fef08a" />

              <circle cx="128" cy="73" r="16" fill="url(#eyeGlow)" stroke="#f97316" strokeWidth="1.5" />
              <circle cx="126" cy="72" r="9.5" fill="#0f172a" />
              <circle cx="122" cy="67" r="3.5" fill="#ffffff" />
              <circle cx="131" cy="76" r="1.5" fill="#fef08a" />
            </g>

            {/* PARUH */}
            <g stroke="#0f172a" strokeWidth="2.8" strokeLinejoin="round">
              <path d="M96 81 Q104 74 112 81 L104 96 Z" fill="url(#orangeArmor)" />
              <path d="M98 84 Q104 92 110 84 Q104 87 98 84 Z" fill="#991b1b" stroke="none" />
            </g>
          </svg>
        </div>
        <span className="text-[10px] font-extrabold bg-slate-800 text-yellow-300 px-3 py-0.5 rounded-full -mt-1 shadow">
          Klik Geohoo!
        </span>
      </button>
    </div>
  );
}
