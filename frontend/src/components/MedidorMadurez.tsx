import type { NivelMadurez } from "@/lib/diagnosticoContrato";
import {
  COLOR_NIVEL_MADUREZ,
  TRAMOS_MEDIDOR,
  formatearIndice,
} from "@/lib/registrosDiagnostico";

const MINIMO = 25;
const MAXIMO = 100;
const CX = 120;
const CY = 112;
const RADIO = 92;

function punto(valor: number, radio: number): [number, number] {
  const angulo = Math.PI * (1 - (valor - MINIMO) / (MAXIMO - MINIMO));
  return [CX + Math.cos(angulo) * radio, CY - Math.sin(angulo) * radio];
}

function arco(desde: number, hasta: number): string {
  const [x0, y0] = punto(desde, RADIO);
  const [x1, y1] = punto(hasta, RADIO);
  return `M ${x0} ${y0} A ${RADIO} ${RADIO} 0 0 1 ${x1} ${y1}`;
}

interface MedidorMadurezProps {
  indice: number;
  nivel: NivelMadurez;
}

export default function MedidorMadurez({ indice, nivel }: MedidorMadurezProps) {
  const acotado = Math.min(MAXIMO, Math.max(MINIMO, indice));
  const [agujaX, agujaY] = punto(acotado, RADIO - 26);
  const [marcaX, marcaY] = punto(acotado, RADIO);

  return (
    <svg
      viewBox="0 0 240 134"
      className="h-auto w-full max-w-xs"
      role="img"
      aria-label={`Índice de madurez ${formatearIndice(indice)} sobre 100, nivel ${nivel.nombre}`}
    >
      {TRAMOS_MEDIDOR.map((tramo) => (
        <path
          key={tramo.id}
          d={arco(tramo.desde, tramo.hasta)}
          fill="none"
          stroke={COLOR_NIVEL_MADUREZ[tramo.id]}
          strokeOpacity={tramo.id === nivel.id ? 1 : 0.25}
          strokeWidth={18}
        />
      ))}
      {[45, 65, 85].map((corte) => {
        const [x, y] = punto(corte, RADIO + 16);
        return (
          <text
            key={corte}
            x={x}
            y={y}
            textAnchor="middle"
            dominantBaseline="middle"
            fontSize={9}
            fill="#676E69"
          >
            {corte}
          </text>
        );
      })}
      <text x={CX - RADIO} y={CY + 16} textAnchor="middle" fontSize={9} fill="#676E69">
        25
      </text>
      <text x={CX + RADIO} y={CY + 16} textAnchor="middle" fontSize={9} fill="#676E69">
        100
      </text>
      <line x1={CX} y1={CY} x2={agujaX} y2={agujaY} stroke="#425051" strokeWidth={3} strokeLinecap="round" />
      <circle cx={CX} cy={CY} r={6} fill="#425051" />
      <circle cx={marcaX} cy={marcaY} r={7} fill="#FE2800" stroke="#FFFFFF" strokeWidth={2} />
    </svg>
  );
}
