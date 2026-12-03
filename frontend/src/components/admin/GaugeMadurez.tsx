interface GaugeMadurezProps {
  valor: number;
  tamano?: number;
}

// Escala del indice v4: 25 (todo 1) a 100 (todo 4).
export default function GaugeMadurez({ valor, tamano = 128 }: GaugeMadurezProps) {
  const alto = tamano * 0.62;
  const avance = Math.min(100, Math.max(0, ((valor - 25) / 75) * 100));
  return (
    <svg
      viewBox="0 0 200 120"
      width={tamano}
      height={alto}
      role="img"
      aria-label={`Índice promedio ${valor.toFixed(1)} de 100`}
    >
      <path
        d="M 20 100 A 80 80 0 0 1 180 100"
        fill="none"
        stroke="#E7E7E1"
        strokeWidth={18}
        strokeLinecap="round"
      />
      <path
        d="M 20 100 A 80 80 0 0 1 180 100"
        fill="none"
        stroke="#FE2800"
        strokeWidth={18}
        strokeLinecap="round"
        pathLength={100}
        strokeDasharray={`${avance} 100`}
      />
    </svg>
  );
}
