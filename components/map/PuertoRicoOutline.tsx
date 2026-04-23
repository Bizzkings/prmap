import {
  PUERTO_RICO_VIEWBOX,
  puertoRicoPath,
} from "./puertoRicoPath";

export function PuertoRicoOutline() {
  return (
    <svg viewBox={PUERTO_RICO_VIEWBOX} className="w-full h-auto">
      <path
        d={puertoRicoPath}
        fill="none"
        stroke="#22d3ee"
        strokeWidth="3"
      />
    </svg>
  );
}
