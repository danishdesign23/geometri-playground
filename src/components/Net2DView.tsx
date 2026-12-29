import { SHAPE_DATA, type Dimensions, type ShapeId } from '../data/shapes';

interface Net2DViewProps {
  shape: ShapeId;
  dims: Dimensions;
}

export function Net2DView({ shape, dims }: Net2DViewProps) {
  const { dim1, dim2, dim3 } = dims;
  const data = SHAPE_DATA[shape];
  const fill = data.fill2D;
  const baseFill = data.base2D;
  const stroke = '#1e293b';

  if (shape === 'cube') {
    const s = 68;
    const cx = 225;
    const cy = 126;
    return (
      <svg
        viewBox="0 0 540 320"
        className="w-full h-full max-w-[540px] max-h-[320px] net-2d-animate drop-shadow-[4px_4px_0px_rgba(30,41,59,0.18)]"
      >
        <rect x={cx - s} y={cy} width={s} height={s} fill={fill} stroke={stroke} strokeWidth="3" />
        <rect x={cx} y={cy - s} width={s} height={s} fill={fill} stroke={stroke} strokeWidth="3" />
        <rect x={cx} y={cy} width={s} height={s} fill={baseFill} stroke={stroke} strokeWidth="3" />
        <rect x={cx} y={cy + s} width={s} height={s} fill={fill} stroke={stroke} strokeWidth="3" />
        <rect x={cx + s} y={cy} width={s} height={s} fill={fill} stroke={stroke} strokeWidth="3" />
        <rect x={cx + 2 * s} y={cy} width={s} height={s} fill={fill} stroke={stroke} strokeWidth="3" />

        <line x1={cx} y1={cy} x2={cx} y2={cy + s} stroke="#ea580c" strokeWidth="3" strokeDasharray="6,4" />
        <line x1={cx} y1={cy} x2={cx + s} y2={cy} stroke="#ea580c" strokeWidth="3" strokeDasharray="6,4" />
        <line x1={cx} y1={cy + s} x2={cx + s} y2={cy + s} stroke="#ea580c" strokeWidth="3" strokeDasharray="6,4" />
        <line x1={cx + s} y1={cy} x2={cx + s} y2={cy + s} stroke="#ea580c" strokeWidth="3" strokeDasharray="6,4" />
        <line x1={cx + 2 * s} y1={cy} x2={cx + 2 * s} y2={cy + s} stroke="#ea580c" strokeWidth="3" strokeDasharray="6,4" />

        <g
          fontFamily="Nunito, sans-serif"
          fontSize="11"
          fontWeight="900"
          fill="#1e293b"
          textAnchor="middle"
          dominantBaseline="middle"
        >
          <text x={cx - s / 2} y={cy + s / 2}>Kiri</text>
          <text x={cx + s / 2} y={cy - s / 2}>Belakang</text>
          <text x={cx + s / 2} y={cy + s / 2}>ALAS</text>
          <text x={cx + s / 2} y={cy + 1.5 * s}>Depan</text>
          <text x={cx + 1.5 * s} y={cy + s / 2}>Kanan</text>
          <text x={cx + 2.5 * s} y={cy + s / 2}>TUTUP</text>
        </g>

        <text x={cx + s / 2} y={cy - s - 10} fontFamily="Fredoka, sans-serif" fontSize="13" fontWeight="700" fill="#ea580c" textAnchor="middle">
          s = {dim1} cm
        </text>
        <text x={cx - s - 12} y={cy + s / 2} fontFamily="Fredoka, sans-serif" fontSize="13" fontWeight="700" fill="#ea580c" textAnchor="end" dominantBaseline="middle">
          s = {dim1} cm
        </text>
      </svg>
    );
  }

  if (shape === 'cuboid') {
    const maxVal = Math.max(dim1, dim2, dim3, 1);
    const scale = 95 / maxVal;
    const p = Math.max(46, Math.min(110, dim1 * scale));
    const l = Math.max(36, Math.min(72, dim2 * scale));
    const t = Math.max(40, Math.min(82, dim3 * scale));

    const totalW = t + p + t + p;
    const totalH = l + t + l;
    const x0 = (560 - totalW) / 2;
    const x1 = x0 + t;
    const x2 = x1 + p;
    const x3 = x2 + t;
    const y0 = (320 - totalH) / 2;
    const y1 = y0 + l;
    const y2 = y1 + t;

    return (
      <svg
        viewBox="0 0 560 320"
        className="w-full h-full max-w-[560px] max-h-[320px] net-2d-animate drop-shadow-[4px_4px_0px_rgba(30,41,59,0.18)]"
      >
        <rect x={x0} y={y1} width={t} height={t} fill={fill} stroke={stroke} strokeWidth="3" />
        <rect x={x1} y={y0} width={p} height={l} fill={baseFill} stroke={stroke} strokeWidth="3" />
        <rect x={x1} y={y1} width={p} height={t} fill={fill} stroke={stroke} strokeWidth="3" />
        <rect x={x1} y={y2} width={p} height={l} fill={baseFill} stroke={stroke} strokeWidth="3" />
        <rect x={x2} y={y1} width={t} height={t} fill={fill} stroke={stroke} strokeWidth="3" />
        <rect x={x3} y={y1} width={p} height={t} fill={fill} stroke={stroke} strokeWidth="3" />

        <line x1={x1} y1={y1} x2={x1} y2={y2} stroke="#ea580c" strokeWidth="3" strokeDasharray="6,4" />
        <line x1={x1} y1={y1} x2={x2} y2={y1} stroke="#ea580c" strokeWidth="3" strokeDasharray="6,4" />
        <line x1={x1} y1={y2} x2={x2} y2={y2} stroke="#ea580c" strokeWidth="3" strokeDasharray="6,4" />
        <line x1={x2} y1={y1} x2={x2} y2={y2} stroke="#ea580c" strokeWidth="3" strokeDasharray="6,4" />
        <line x1={x3} y1={y1} x2={x3} y2={y2} stroke="#ea580c" strokeWidth="3" strokeDasharray="6,4" />

        <g
          fontFamily="Nunito, sans-serif"
          fontSize="10"
          fontWeight="900"
          fill="#1e293b"
          textAnchor="middle"
          dominantBaseline="middle"
        >
          <text x={x0 + t / 2} y={y1 + t / 2}>Kiri</text>
          <text x={x1 + p / 2} y={y0 + l / 2}>TUTUP</text>
          <text x={x1 + p / 2} y={y1 + t / 2}>Depan</text>
          <text x={x1 + p / 2} y={y2 + l / 2}>ALAS</text>
          <text x={x2 + t / 2} y={y1 + t / 2}>Kanan</text>
          <text x={x3 + p / 2} y={y1 + t / 2}>Belakang</text>
        </g>

        <text x={x1 + p / 2} y={y0 - 8} fontFamily="Fredoka, sans-serif" fontSize="12" fontWeight="700" fill="#059669" textAnchor="middle">
          p = {dim1} cm
        </text>
        <text x={x2 + 8} y={y0 + l / 2} fontFamily="Fredoka, sans-serif" fontSize="12" fontWeight="700" fill="#ea580c" textAnchor="start" dominantBaseline="middle">
          l = {dim2} cm
        </text>
        <text x={x0 - 8} y={y1 + t / 2} fontFamily="Fredoka, sans-serif" fontSize="12" fontWeight="700" fill="#0284c7" textAnchor="end" dominantBaseline="middle">
          t = {dim3} cm
        </text>
      </svg>
    );
  }

  if (shape === 'pyramid') {
    const cx = 260;
    const cy = 160;
    const hs = 44;
    const hTri = 78;
    const tTegak = Math.sqrt(Math.pow(dim1 / 2, 2) + Math.pow(dim1 * 1.2, 2)).toFixed(1);

    return (
      <svg
        viewBox="0 0 520 320"
        className="w-full h-full max-w-[520px] max-h-[320px] net-2d-animate drop-shadow-[4px_4px_0px_rgba(30,41,59,0.18)]"
      >
        <polygon points={`${cx - hs},${cy - hs} ${cx + hs},${cy - hs} ${cx},${cy - hs - hTri}`} fill={fill} stroke={stroke} strokeWidth="3" strokeLinejoin="round" />
        <polygon points={`${cx - hs},${cy + hs} ${cx + hs},${cy + hs} ${cx},${cy + hs + hTri}`} fill={fill} stroke={stroke} strokeWidth="3" strokeLinejoin="round" />
        <polygon points={`${cx - hs},${cy - hs} ${cx - hs},${cy + hs} ${cx - hs - hTri},${cy}`} fill={fill} stroke={stroke} strokeWidth="3" strokeLinejoin="round" />
        <polygon points={`${cx + hs},${cy - hs} ${cx + hs},${cy + hs} ${cx + hs + hTri},${cy}`} fill={fill} stroke={stroke} strokeWidth="3" strokeLinejoin="round" />

        <rect x={cx - hs} y={cy - hs} width={hs * 2} height={hs * 2} fill={baseFill} stroke={stroke} strokeWidth="3" />
        <rect x={cx - hs} y={cy - hs} width={hs * 2} height={hs * 2} fill="none" stroke="#ea580c" strokeWidth="3" strokeDasharray="6,4" />

        <text x={cx} y={cy} fontFamily="Nunito, sans-serif" fontSize="12" fontWeight="900" fill="#1e293b" textAnchor="middle" dominantBaseline="middle">ALAS</text>
        <text x={cx} y={cy - hs - hTri * 0.38} fontFamily="Nunito, sans-serif" fontSize="10" fontWeight="800" fill="#1e293b" textAnchor="middle">Sisi Tegak</text>
        <text x={cx} y={cy + hs + hTri * 0.42} fontFamily="Nunito, sans-serif" fontSize="10" fontWeight="800" fill="#1e293b" textAnchor="middle">Sisi Tegak</text>

        <text x={cx} y={cy + 16} fontFamily="Fredoka, sans-serif" fontSize="11" fontWeight="700" fill="#9a3412" textAnchor="middle">s = {dim1} cm</text>
        <text x={cx + hs + hTri + 12} y={cy} fontFamily="Fredoka, sans-serif" fontSize="12" fontWeight="700" fill="#ea580c" textAnchor="start" dominantBaseline="middle">
          t_segitiga ≈ {tTegak} cm
        </text>
      </svg>
    );
  }

  if (shape === 'prism') {
    const cx = 260;
    const cy = 160;
    const wRect = 110;
    const hRect = 58;
    const hTri = hRect * Math.sin(Math.PI / 3);
    const hPrisma = (dim1 * 1.2).toFixed(1);
    const xLeft = cx - wRect / 2;
    const xRight = cx + wRect / 2;
    const yTop = cy - 1.5 * hRect;
    const yMid1 = cy - 0.5 * hRect;
    const yMid2 = cy + 0.5 * hRect;

    return (
      <svg
        viewBox="0 0 520 320"
        className="w-full h-full max-w-[520px] max-h-[320px] net-2d-animate drop-shadow-[4px_4px_0px_rgba(30,41,59,0.18)]"
      >
        <rect x={xLeft} y={yTop} width={wRect} height={hRect} fill={fill} stroke={stroke} strokeWidth="3" />
        <rect x={xLeft} y={yMid1} width={wRect} height={hRect} fill={fill} stroke={stroke} strokeWidth="3" />
        <rect x={xLeft} y={yMid2} width={wRect} height={hRect} fill={fill} stroke={stroke} strokeWidth="3" />

        <polygon points={`${xLeft},${yMid1} ${xLeft},${yMid2} ${xLeft - hTri},${cy}`} fill={baseFill} stroke={stroke} strokeWidth="3" strokeLinejoin="round" />
        <polygon points={`${xRight},${yMid1} ${xRight},${yMid2} ${xRight + hTri},${cy}`} fill={baseFill} stroke={stroke} strokeWidth="3" strokeLinejoin="round" />

        <line x1={xLeft} y1={yMid1} x2={xRight} y2={yMid1} stroke="#ea580c" strokeWidth="3" strokeDasharray="6,4" />
        <line x1={xLeft} y1={yMid2} x2={xRight} y2={yMid2} stroke="#ea580c" strokeWidth="3" strokeDasharray="6,4" />
        <line x1={xLeft} y1={yMid1} x2={xLeft} y2={yMid2} stroke="#ea580c" strokeWidth="3" strokeDasharray="6,4" />
        <line x1={xRight} y1={yMid1} x2={xRight} y2={yMid2} stroke="#ea580c" strokeWidth="3" strokeDasharray="6,4" />

        <g
          fontFamily="Nunito, sans-serif"
          fontSize="11"
          fontWeight="900"
          fill="#1e293b"
          textAnchor="middle"
          dominantBaseline="middle"
        >
          <text x={cx} y={yTop + hRect / 2}>Sisi Tegak 1</text>
          <text x={cx} y={cy}>Sisi Tegak 2</text>
          <text x={cx} y={yMid2 + hRect / 2}>Sisi Tegak 3</text>
          <text x={xLeft - hTri * 0.42} y={cy} fontSize="10">ALAS</text>
          <text x={xRight + hTri * 0.42} y={cy} fontSize="10">TUTUP</text>
        </g>

        <text x={cx} y={yTop - 10} fontFamily="Fredoka, sans-serif" fontSize="12" fontWeight="700" fill="#7e22ce" textAnchor="middle">
          t_prisma = {hPrisma} cm
        </text>
        <text x={xRight + hTri + 10} y={cy} fontFamily="Fredoka, sans-serif" fontSize="12" fontWeight="700" fill="#ea580c" textAnchor="start" dominantBaseline="middle">
          s_alas = {dim1} cm
        </text>
      </svg>
    );
  }

  if (shape === 'cylinder') {
    const cx = 260;
    const cy = 160;
    const rPx = 38;
    const wSelimut = 220;
    const hSelimut = 96;
    const keliling = (2 * Math.PI * dim1).toFixed(1);
    const x0 = cx - wSelimut / 2;
    const y0 = cy - hSelimut / 2;

    return (
      <svg
        viewBox="0 0 520 320"
        className="w-full h-full max-w-[520px] max-h-[320px] net-2d-animate drop-shadow-[4px_4px_0px_rgba(30,41,59,0.18)]"
      >
        <circle cx={cx} cy={y0 - rPx} r={rPx} fill={baseFill} stroke={stroke} strokeWidth="3" />
        <rect x={x0} y={y0} width={wSelimut} height={hSelimut} fill={fill} stroke={stroke} strokeWidth="3" />
        <circle cx={cx} cy={y0 + hSelimut + rPx} r={rPx} fill={baseFill} stroke={stroke} strokeWidth="3" />

        <line x1={cx} y1={y0 - rPx} x2={cx + rPx} y2={y0 - rPx} stroke="#1e293b" strokeWidth="2.5" strokeDasharray="4,3" />
        <circle cx={cx} cy={y0 - rPx} r="3" fill="#1e293b" />

        <g
          fontFamily="Nunito, sans-serif"
          fontSize="11"
          fontWeight="900"
          fill="#1e293b"
          textAnchor="middle"
          dominantBaseline="middle"
        >
          <text x={cx} y={y0 - rPx - 12}>TUTUP</text>
          <text x={cx} y={cy}>SELIMUT TABUNG</text>
          <text x={cx} y={y0 + hSelimut + rPx}>ALAS</text>
        </g>

        <text x={cx + rPx + 10} y={y0 - rPx} fontFamily="Fredoka, sans-serif" fontSize="12" fontWeight="700" fill="#ea580c" textAnchor="start" dominantBaseline="middle">
          r = {dim1} cm
        </text>
        <text x={cx} y={cy + 18} fontFamily="Fredoka, sans-serif" fontSize="12" fontWeight="700" fill="#9a3412" textAnchor="middle">
          Panjang = 2πr ≈ {keliling} cm
        </text>
        <text x={x0 - 10} y={cy} fontFamily="Fredoka, sans-serif" fontSize="12" fontWeight="700" fill="#c2410c" textAnchor="end" dominantBaseline="middle">
          t = {dim3} cm
        </text>
      </svg>
    );
  }

  // cone
  const sVal = Math.sqrt(Math.pow(dim1, 2) + Math.pow(dim3, 2)).toFixed(1);
  const apexX = 260;
  const apexY = 34;
  const R = 148;
  const halfAngle = 0.62;
  const x1 = apexX - R * Math.sin(halfAngle);
  const y1 = apexY + R * Math.cos(halfAngle);
  const x2 = apexX + R * Math.sin(halfAngle);
  const y2 = apexY + R * Math.cos(halfAngle);
  const rBase = 44;
  const baseCy = apexY + R + rBase;

  return (
    <svg
      viewBox="0 0 520 320"
      className="w-full h-full max-w-[520px] max-h-[320px] net-2d-animate drop-shadow-[4px_4px_0px_rgba(30,41,59,0.18)]"
    >
      <path
        d={`M ${apexX} ${apexY} L ${x1.toFixed(1)} ${y1.toFixed(1)} A ${R} ${R} 0 0 0 ${x2.toFixed(1)} ${y2.toFixed(1)} Z`}
        fill={fill}
        stroke={stroke}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <circle cx={apexX} cy={baseCy} r={rBase} fill={baseFill} stroke={stroke} strokeWidth="3" />

      <line x1={apexX} y1={baseCy} x2={apexX + rBase} y2={baseCy} stroke="#ffffff" strokeWidth="2.5" strokeDasharray="4,3" />
      <circle cx={apexX} cy={baseCy} r="3" fill="#ffffff" />

      <g
        fontFamily="Nunito, sans-serif"
        fontSize="11"
        fontWeight="900"
        fill="#ffffff"
        textAnchor="middle"
        dominantBaseline="middle"
      >
        <text x={apexX} y={apexY + R * 0.56}>SELIMUT KERUCUT</text>
        <text x={apexX} y={apexY + R * 0.68} fontSize="10" fill="#dbeafe">(Juring Lingkaran)</text>
        <text x={apexX} y={baseCy - 12}>ALAS</text>
      </g>

      <text x={x2 + 12} y={(apexY + y2) / 2} fontFamily="Fredoka, sans-serif" fontSize="12" fontWeight="700" fill="#1e40af" textAnchor="start">
        s ≈ {sVal} cm
      </text>
      <text x={apexX + rBase + 10} y={baseCy} fontFamily="Fredoka, sans-serif" fontSize="12" fontWeight="700" fill="#1d4ed8" textAnchor="start" dominantBaseline="middle">
        r = {dim1} cm
      </text>
    </svg>
  );
}
