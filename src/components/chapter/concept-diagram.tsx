import type { DiagramData } from "@/types/curriculum";

const boxStyle = {
  fill: "#FFFCF4",
  stroke: "#CBBFA8",
  strokeWidth: 1.4,
} as const;

const accentBox = {
  fill: "#E9EFE8",
  stroke: "#2E5A6B",
  strokeWidth: 1.6,
} as const;

function Box({
  x,
  y,
  w = 132,
  h = 44,
  label,
  accent = false,
}: {
  x: number;
  y: number;
  w?: number;
  h?: number;
  label: string;
  accent?: boolean;
}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={8} style={accent ? accentBox : boxStyle} />
      <text
        x={x + w / 2}
        y={y + h / 2 + 4}
        textAnchor="middle"
        fontSize="12"
        fontFamily="var(--font-sans)"
        fill="#24343C"
        fontWeight={500}
      >
        {label}
      </text>
    </g>
  );
}

function Arrow({
  from,
  to,
  label,
  dashed = false,
}: {
  from: [number, number];
  to: [number, number];
  label?: string;
  dashed?: boolean;
}) {
  return (
    <g>
      <line
        x1={from[0]}
        y1={from[1]}
        x2={to[0]}
        y2={to[1]}
        stroke="#6D6656"
        strokeWidth={1.3}
        strokeDasharray={dashed ? "5 4" : undefined}
        markerEnd="url(#arrow)"
      />
      {label ? (
        <text
          x={(from[0] + to[0]) / 2}
          y={(from[1] + to[1]) / 2 - 6}
          textAnchor="middle"
          fontSize="10.5"
          fill="#6D6656"
        >
          {label}
        </text>
      ) : null}
    </g>
  );
}

function DiagramSvg({ type }: { type: DiagramData["type"] }) {
  const common = (
    <defs>
      <marker
        id="arrow"
        markerWidth="9"
        markerHeight="9"
        refX="7"
        refY="3"
        orient="auto"
        markerUnits="strokeWidth"
      >
        <path d="M0,0 L7,3 L0,6 z" fill="#6D6656" />
      </marker>
    </defs>
  );

  switch (type) {
    case "java-jvm":
      return (
        <svg viewBox="0 0 460 170" role="img" className="h-auto w-full">
          {common}
          <Box x={10} y={63} label="Source .java" accent />
          <Box x={164} y={63} label="Compiler javac" />
          <Box x={318} y={63} label="Bytecode .class" />
          <Arrow from={[142, 85]} to={[164, 85]} label="kompilasi" />
          <Arrow from={[296, 85]} to={[318, 85]} />
          <Box x={164} y={128} label="JVM" accent />
          <Arrow from={[384, 107]} to={[230, 128]} label="dijalankan" dashed />
        </svg>
      );
    case "oop-class-object":
      return (
        <svg viewBox="0 0 460 170" role="img" className="h-auto w-full">
          {common}
          <Box x={130} y={20} w={200} h={56} label="class Mahasiswa  (blueprint)" accent />
          <Box x={40} y={110} label="objek: Bima" />
          <Box x={190} y={110} label="objek: Sari" />
          <Box x={340} y={110} label="objek: Dito" />
          <Arrow from={[200, 76]} to={[106, 110]} label="new" />
          <Arrow from={[230, 76]} to={[256, 110]} />
          <Arrow from={[260, 76]} to={[406, 110]} />
        </svg>
      );
    case "encapsulation":
      return (
        <svg viewBox="0 0 460 170" role="img" className="h-auto w-full">
          {common}
          <rect x={120} y={30} width={220} height={110} rx={10} fill="#F4EEDF" stroke="#2E5A6B" strokeWidth={1.6} />
          <text x={230} y={52} textAnchor="middle" fontSize="12" fill="#24343C" fontWeight={600}>
            class Rekening
          </text>
          <Box x={138} y={64} w={184} h={34} label="private int saldo" />
          <Box x={138} y={104} w={184} h={30} label="public getter / setter" />
          <Box x={14} y={70} w={86} label="Dunia luar" />
          <Arrow from={[100, 92]} to={[138, 92]} label="akses via method" />
        </svg>
      );
    case "inheritance-hierarchy":
      return (
        <svg viewBox="0 0 460 175" role="img" className="h-auto w-full">
          {common}
          <Box x={164} y={12} label="Hewan (superclass)" accent />
          <Box x={60} y={100} label="Kucing" />
          <Box x={268} y={100} label="Anjing" />
          <Box x={164} y={100} w={96} h={44} label="Burung" />
          <Arrow from={[210, 56]} to={[126, 100]} label="extends" />
          <Arrow from={[250, 56]} to={[334, 100]} />
          <Arrow from={[230, 56]} to={[212, 100]} />
        </svg>
      );
    case "polymorphism-dispatch":
      return (
        <svg viewBox="0 0 460 175" role="img" className="h-auto w-full">
          {common}
          <Box x={130} y={12} w={200} label="Dosen[] daftar" accent />
          <Box x={40} y={105} label="DosenTetap" />
          <Box x={190} y={105} label="DosenTB" />
          <Box x={340} y={105} w={110} label="laporan()" />
          <Arrow from={[180, 56]} to={[106, 105]} label="object asli" />
          <Arrow from={[230, 56]} to={[256, 105]} />
          <Arrow from={[160, 110]} to={[340, 120]} label="dynamic dispatch" dashed />
          <Arrow from={[230, 110]} to={[340, 132]} dashed />
        </svg>
      );
    case "abstract-interface":
      return (
        <svg viewBox="0 0 460 175" role="img" className="h-auto w-full">
          {common}
          <Box x={30} y={14} w={170} h={48} label="abstract class Hewan" accent />
          <Box x={258} y={14} w={172} h={48} label="interface Terbang" accent />
          <Box x={140} y={112} w={200} h={48} label="class Bebek" />
          <Arrow from={[115, 62]} to={[200, 112]} label="extends" />
          <Arrow from={[344, 62]} to={[278, 112]} label="implements" />
        </svg>
      );
    case "object-relations":
      return (
        <svg viewBox="0 0 460 175" role="img" className="h-auto w-full">
          {common}
          <Box x={30} y={64} w={120} label="Mahasiswa" />
          <Box x={190} y={64} w={130} label="KelasPraktikum" accent />
          <Box x={350} y={64} w={100} label="Jadwal" />
          <Arrow from={[150, 86]} to={[190, 86]} label="aggregation" dashed />
          <Arrow from={[320, 86]} to={[350, 86]} label="composition" />
        </svg>
      );
    case "exception-io-flow":
      return (
        <svg viewBox="0 0 460 175" role="img" className="h-auto w-full">
          {common}
          <Box x={12} y={64} label="try { }" accent />
          <Box x={164} y={20} label="berhasil" />
          <Box x={164} y={108} label="catch { }" />
          <Box x={318} y={108} label="finally { }" />
          <Arrow from={[144, 76]} to={[164, 42]} />
          <Arrow from={[144, 96]} to={[164, 130]} label="exception" />
          <Arrow from={[296, 130]} to={[318, 130]} label="selalu" />
        </svg>
      );
    default:
      return null;
  }
}

export function ConceptDiagram({ diagram }: { diagram: DiagramData }) {
  return (
    <figure className="rounded-lg border border-[#E6DDCA] bg-[#F4EEDF] p-4 sm:p-6">
      <div className="mb-3">
        <h3 className="text-sm font-semibold text-[#24343C]">{diagram.title}</h3>
      </div>
      <div className="rounded-md border border-[#E6DDCA] bg-[#FFFCF4] p-3">
        <DiagramSvg type={diagram.type} />
      </div>
      <figcaption className="mt-3 text-xs leading-relaxed text-[#6D6656]">
        {diagram.caption}
      </figcaption>
    </figure>
  );
}
