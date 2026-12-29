export type ShapeId =
  | 'cube'
  | 'cuboid'
  | 'pyramid'
  | 'prism'
  | 'cylinder'
  | 'cone'
  | 'sphere';

export interface Dimensions {
  dim1: number;
  dim2: number;
  dim3: number;
}

export interface AnalysisFlags {
  edges: boolean;
  faces: boolean;
  corners: boolean;
}

export interface ShapeDefinition {
  id: ShapeId;
  name: string;
  badge: string;
  netBadge: string;
  colorHex: number;
  fill2D: string;
  base2D: string;
  btnActiveBg: string;
  btnInactiveBg: string;
  desc: string;
  vFormula: string;
  sFormula: string;
  rFormula: string;
  properties: string[];
  geohooIntro: string;
  geohooNet: string;
}

export interface QuizItem {
  q: string;
  options: string[];
  answer: number;
  explain: string;
}

export const SHAPE_ORDER: ShapeId[] = [
  'cube',
  'cuboid',
  'pyramid',
  'prism',
  'cylinder',
  'cone',
  'sphere',
];

export const INITIAL_DIMS: Dimensions = {
  dim1: 30,
  dim2: 25,
  dim3: 35,
};

export const SHAPE_DATA: Record<ShapeId, ShapeDefinition> = {
  cube: {
    id: 'cube',
    name: 'Kubus',
    badge: 'KUBUS 3D',
    netBadge: 'JARING-JARING KUBUS (2D)',
    colorHex: 0x38bdf8,
    fill2D: '#7dd3fc',
    base2D: '#38bdf8',
    btnActiveBg: 'bg-sky-400 text-slate-900',
    btnInactiveBg: 'bg-sky-100 text-slate-800 hover:bg-sky-300',
    desc: 'Bangun ruang 3D yang dibatasi oleh 6 sisi berbentuk persegi yang sama persis (kongruen).',
    vFormula: 's × s × s = s³',
    sFormula: '6 × s²',
    rFormula: '12 × s',
    properties: ['6 Sisi Persegi', '12 Rusuk Sama Panjang', '8 Titik Sudut'],
    geohooIntro:
      'Ini dia <b>Kubus</b>! Semua 6 sisinya berbentuk persegi kembar lho. Coba klik tombol <b>Buka Jaring-Jaring 2D</b> untuk melihat hamparan 6 perseginya! 📦',
    geohooNet:
      'Taraa! Ini dia <b>Jaring-Jaring 2D Kubus</b> (pola salib/huruf T)! Ada <b>6 buah persegi</b> kongruen dengan panjang sisi <b>{s} cm</b>. Garis putus-putus adalah tempat lipatannya! 🧩✨',
  },
  cuboid: {
    id: 'cuboid',
    name: 'Balok',
    badge: 'BALOK 3D',
    netBadge: 'JARING-JARING BALOK (2D)',
    colorHex: 0x34d399,
    fill2D: '#6ee7b7',
    base2D: '#34d399',
    btnActiveBg: 'bg-emerald-400 text-slate-900',
    btnInactiveBg: 'bg-emerald-100 text-slate-800 hover:bg-emerald-300',
    desc: 'Bangun ruang yang punya 3 pasang sisi berhadapan yang sejajar dan sama besar (persegi panjang).',
    vFormula: 'p × l × t',
    sFormula: '2(pl + pt + lt)',
    rFormula: '4(p + l + t)',
    properties: ['6 Sisi (3 Pasang)', '12 Rusuk (4p, 4l, 4t)', '8 Titik Sudut'],
    geohooIntro:
      'Kamu memilih <b>Balok</b>! Mirip kotak sepatu atau penghapusmu kan? Coba geser slider <b>p, l, dan t</b> untuk melihat bentuknya memanjang! 🧱',
    geohooNet:
      'Lihat hamparan <b>Jaring-Jaring 2D Balok</b> ini! Terdiri dari <b>3 pasang persegi panjang</b> (Alas & Tutup, Depan & Belakang, Kiri & Kanan) yang saling berhadapan! 📐',
  },
  pyramid: {
    id: 'pyramid',
    name: 'Limas Segi Empat',
    badge: 'LIMAS SEGI EMPAT',
    netBadge: 'JARING-JARING LIMAS (2D)',
    colorHex: 0xfbbf24,
    fill2D: '#fde047',
    base2D: '#facc15',
    btnActiveBg: 'bg-amber-400 text-slate-900',
    btnInactiveBg: 'bg-amber-100 text-slate-800 hover:bg-amber-300',
    desc: 'Bangun ruang dengan alas segi empat dan 4 sisi tegak berbentuk segitiga yang bertemu di satu puncak.',
    vFormula: '⅓ × Luas Alas × t',
    sFormula: 'Luas Alas + 4 × Luas Segitiga',
    rFormula: '4s_alas + 4s_tegak',
    properties: ['5 Sisi (1 Alas, 4 Tegak)', '8 Rusuk', '5 Titik Sudut (1 Puncak)'],
    geohooIntro:
      'Wih, <b>Limas Segi Empat</b>! Bentuknya mirip Piramida di Mesir! Ingat rumus volumenya selalu pakai faktor <b>⅓</b> ya! 🏜️',
    geohooNet:
      'Keren kan! <b>Jaring-Jaring 2D Limas Segi Empat</b> berbentuk seperti bintang mekar: terdiri dari <b>1 alas persegi</b> di tengah dan <b>4 sisi tegak segitiga</b> di sekelilingnya! ⭐',
  },
  prism: {
    id: 'prism',
    name: 'Prisma Segitiga',
    badge: 'PRISMA SEGITIGA',
    netBadge: 'JARING-JARING PRISMA (2D)',
    colorHex: 0xc084fc,
    fill2D: '#d8b4fe',
    base2D: '#c084fc',
    btnActiveBg: 'bg-purple-400 text-slate-900',
    btnInactiveBg: 'bg-purple-100 text-slate-800 hover:bg-purple-300',
    desc: 'Bangun ruang yang punya alas dan atap berbentuk segitiga kongruen serta 3 sisi tegak persegi panjang.',
    vFormula: 'Luas Alas Segitiga × t',
    sFormula: '(2 × Luas Alas) + (Keliling Alas × t)',
    rFormula: '(2 × Keliling Alas) + 3t',
    properties: ['5 Sisi (2 Segitiga, 3 Persegi Panjang)', '9 Rusuk', '6 Titik Sudut'],
    geohooIntro:
      'Ini <b>Prisma Segitiga</b>! Bentuknya mirip tenda kemah atau cokelat batangan segitiga! Alas dan tutupnya selalu kembar! ⛺',
    geohooNet:
      'Ini dia <b>Jaring-Jaring 2D Prisma Segitiga</b>! Terdiri dari <b>3 persegi panjang</b> sebagai selimut tegak serta <b>2 segitiga sama sisi</b> (Alas & Tutup) di kiri dan kanan! ⛺',
  },
  cylinder: {
    id: 'cylinder',
    name: 'Tabung',
    badge: 'TABUNG 3D',
    netBadge: 'JARING-JARING TABUNG (2D)',
    colorHex: 0xf97316,
    fill2D: '#fb923c',
    base2D: '#f97316',
    btnActiveBg: 'bg-orange-400 text-slate-900',
    btnInactiveBg: 'bg-orange-100 text-slate-800 hover:bg-orange-300',
    desc: 'Bangun ruang sisi lengkung dengan alas dan tutup berupa lingkaran identik serta selimut persegi panjang melengkung.',
    vFormula: 'π × r² × t',
    sFormula: '2πr(r + t)',
    rFormula: '2 × (2πr) = 4πr',
    properties: ['3 Sisi (2 Lingkaran, 1 Selimut)', '2 Rusuk Lengkung', '0 Titik Sudut'],
    geohooIntro:
      'Sekarang kita lihat <b>Tabung</b>! Mirip kaleng susu atau celenganmu di rumah. Tabung tidak punya titik sudut sama sekali lho! 🥫',
    geohooNet:
      'Ajaib! Saat dibedah menjadi <b>Jaring-Jaring 2D</b>, selimut tabung berubah menjadi <b>persegi panjang</b> dengan panjang <b>2πr</b> (keliling lingkaran) dan <b>2 lingkaran</b> alas & tutup! 🥫',
  },
  cone: {
    id: 'cone',
    name: 'Kerucut',
    badge: 'KERUCUT 3D',
    netBadge: 'JARING-JARING KERUCUT (2D)',
    colorHex: 0x1e40af,
    fill2D: '#3b82f6',
    base2D: '#1d4ed8',
    btnActiveBg: 'bg-blue-800 text-white',
    btnInactiveBg: 'bg-blue-100 text-blue-950 hover:bg-blue-200',
    desc: 'Limas istimewa beralas lingkaran dengan satu titik puncak lancip dan selimut berbentuk juring lingkaran.',
    vFormula: '⅓ × π × r² × t',
    sFormula: 'πr(r + s) [s = garis pelukis]',
    rFormula: '2πr (1 Rusuk Lengkung)',
    properties: ['2 Sisi (Alas & Selimut)', '1 Rusuk Lengkung', '1 Titik Puncak'],
    geohooIntro:
      'Yummy, <b>Kerucut</b>! Bentuknya mirip cone es krim atau topi ulang tahun! Volumenya tepat <b>⅓</b> dari tabung yang jari-jari dan tingginya sama! 🍦',
    geohooNet:
      'Perhatikan <b>Jaring-Jaring 2D Kerucut</b>! Selimut kerucut ternyata berbentuk <b>juring lingkaran</b> (seperti potongan pizza) dengan jari-jari garis pelukis (s), ditambah <b>1 lingkaran alas</b>! 🍕',
  },
  sphere: {
    id: 'sphere',
    name: 'Bola',
    badge: 'BOLA 3D',
    netBadge: 'BOLA 3D',
    colorHex: 0x22d3ee,
    fill2D: '#67e8f9',
    base2D: '#22d3ee',
    btnActiveBg: 'bg-cyan-400 text-slate-900',
    btnInactiveBg: 'bg-cyan-100 text-slate-800 hover:bg-cyan-300',
    desc: 'Bangun ruang sisi lengkung sempurna di mana semua titik di permukaannya berjarak sama (r) dari titik pusat.',
    vFormula: '⁴/₃ × π × r³',
    sFormula: '4 × π × r²',
    rFormula: '0 (Tidak Punya Rusuk)',
    properties: ['1 Sisi Lengkung Penuh', '0 Rusuk', '0 Titik Sudut'],
    geohooIntro:
      'Ini <b>Bola</b>! Bangun ruang paling simetris di alam semesta, seperti bola sepak dan planet Bumi! Luas kulitnya sama dengan 4 kali luas lingkarannya! 🌍',
    geohooNet:
      'Eits! <b>Bola</b> tidak memiliki jaring-jaring bidang datar yang sempurna karena seluruh permukaannya melengkung ke segala arah (seperti kulit jeruk yang dikupas)! 🌍',
  },
};

export const GEOHOO_TIPS: string[] = [
  'Tahukah kamu? Pada kubus dengan rusuk <b>s</b>, panjang diagonal ruangnya selalu <b>s√3</b>! Trik cepat saat ujian matematika nih! ⚡',
  'Biar nggak tertukar: Rumus volume <b>Prisma & Tabung</b> = Luas Alas × Tinggi. Kalau yang lancip (<b>Limas & Kerucut</b>) tinggal dikali <b>⅓</b>! 🧠',
  'Gunakan <b>Detektor Unsur Ruang</b> (Rusuk Merah, Sisi Putih, Sudut Hitam) untuk menghitung jumlah titik sudut dan rusuk secara visual! 🔍',
  'Coba perbesar jari-jari (r) pada Bola atau Tabung—perhatikan bagaimana volumenya melonjak jauh lebih cepat daripada luas permukaannya! 📈',
  'Jaring-jaring kubus punya <b>11 pola berbeda</b> lho! Pola yang kita buka di sini adalah pola salib / huruf T yang paling populer! 🧩',
];

export const GEOHOO_QUIZZES: QuizItem[] = [
  {
    q: 'Kuis Kilat! Berapa banyak jumlah rusuk pada bangun ruang Kubus?',
    options: ['8 Rusuk', '12 Rusuk', '6 Rusuk'],
    answer: 1,
    explain: 'Tepat sekali! Kubus punya 12 rusuk yang semuanya sama panjang! 🎉',
  },
  {
    q: 'Kuis Kilat! Jika sebuah Tabung dan Kerucut punya jari-jari & tinggi sama, berapa perbandingan volume Kerucut terhadap Tabung?',
    options: ['1 : 2', '1 : 3', '1 : 4'],
    answer: 1,
    explain: 'Keren! Volume kerucut adalah ⅓ × πr²t, jadi perbandingannya 1 : 3 dengan tabung! 🌟',
  },
  {
    q: 'Kuis Kilat! Bangun ruang manakah yang memiliki 5 sisi, 8 rusuk, dan 5 titik sudut?',
    options: ['Prisma Segitiga', 'Limas Segi Empat', 'Balok'],
    answer: 1,
    explain: 'Mantap! Limas Segi Empat punya 1 alas persegi + 4 sisi tegak segitiga = 5 sisi dan 8 rusuk! 🏆',
  },
  {
    q: 'Kuis Kilat! Berapa jumlah titik sudut yang dimiliki oleh bangun ruang Tabung?',
    options: ['0 Titik Sudut', '2 Titik Sudut', '4 Titik Sudut'],
    answer: 0,
    explain: 'Betul! Tabung dibatasi sisi lengkung sehingga punya 0 titik sudut! 👏',
  },
];

export const GEOHOO_GREETINGS: string[] = [
  'Hoot-hoot! Aku Geohoo! Klik tombol <b>Kuis Kilat</b> di atas kalau kamu berani uji kemampuan geometrimu! 🦉✨',
  'Semangat belajarnya ya Sobat Geometri! Coba klik <b>Buka Jaring-Jaring 2D</b> untuk melihat pola datar setiap bangun ruang! 🧩',
  'Kalau ada rumus yang bikin bingung, lihat kotak ungu <b>Catatan Rumus Geohoo</b> di sebelah kiri ya! 📘',
];

export function calculateMetrics(
  shape: ShapeId,
  dims: Dimensions,
): { volume: number; surface: number; edges: number } {
  const { dim1, dim2, dim3 } = dims;
  if (shape === 'cube') {
    return {
      volume: Math.pow(dim1, 3),
      surface: 6 * Math.pow(dim1, 2),
      edges: 12 * dim1,
    };
  }
  if (shape === 'cuboid') {
    return {
      volume: dim1 * dim2 * dim3,
      surface: 2 * (dim1 * dim2 + dim1 * dim3 + dim2 * dim3),
      edges: 4 * (dim1 + dim2 + dim3),
    };
  }
  if (shape === 'pyramid') {
    const h = dim1 * 1.2;
    const slant = Math.sqrt(Math.pow(dim1 / 2, 2) + Math.pow(h, 2));
    const edgeSlant = Math.sqrt(Math.pow(dim1 / 2, 2) + Math.pow(slant, 2));
    return {
      volume: (1 / 3) * (dim1 * dim1) * h,
      surface: dim1 * dim1 + 4 * (0.5 * dim1 * slant),
      edges: 4 * dim1 + 4 * edgeSlant,
    };
  }
  if (shape === 'prism') {
    const a = dim1;
    const h = dim1 * 1.2;
    const ba = 0.5 * a * (a * Math.sin(Math.PI / 3));
    return {
      volume: ba * h,
      surface: 2 * ba + 3 * a * h,
      edges: 6 * a + 3 * h,
    };
  }
  if (shape === 'cylinder') {
    return {
      volume: Math.PI * Math.pow(dim1, 2) * dim3,
      surface: 2 * Math.PI * dim1 * (dim1 + dim3),
      edges: 4 * Math.PI * dim1,
    };
  }
  if (shape === 'cone') {
    const slant = Math.sqrt(Math.pow(dim1, 2) + Math.pow(dim3, 2));
    return {
      volume: (1 / 3) * Math.PI * Math.pow(dim1, 2) * dim3,
      surface: Math.PI * dim1 * (dim1 + slant),
      edges: 2 * Math.PI * dim1,
    };
  }
  // sphere
  return {
    volume: (4 / 3) * Math.PI * Math.pow(dim1, 3),
    surface: 4 * Math.PI * Math.pow(dim1, 2),
    edges: 0,
  };
}
