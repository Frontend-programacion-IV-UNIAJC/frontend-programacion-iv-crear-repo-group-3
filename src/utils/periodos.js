
/**
 * Calcula el siglo aproximado de una obra a partir de su fecha.
 * Ejemplo: "1994-2002" devuelve "Siglo XX".
 */

export function obtenerPeriodo(fecha) {
  const anio = Number(fecha.split("-")[0]);

  if (!Number.isFinite(anio) || anio <= 0) {
    return "Desconocido";
  }

  const siglo = Math.ceil(anio / 100);

  const romanos = [
    "", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX",
    "X", "XI", "XII", "XIII", "XIV", "XV", "XVI", "XVII",
    "XVIII", "XIX", "XX", "XXI", "XXII"
  ];

  return `Siglo ${romanos[siglo] ?? siglo}`;
}
