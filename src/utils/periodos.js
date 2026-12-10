// src/utils/periodos.js

const ROMANOS = [
  "",
  "I",
  "II",
  "III",
  "IV",
  "V",
  "VI",
  "VII",
  "VIII",
  "IX",
  "X",
  "XI",
  "XII",
  "XIII",
  "XIV",
  "XV",
  "XVI",
  "XVII",
  "XVIII",
  "XIX",
  "XX",
  "XXI",
  "XXII",
];

/**
 * Devuelve el número de siglo (d. C.) de una fecha, o null si no se puede saber.
 * Entiende "1877", "1884–1886", "c. 1765", "about 12th century"...
 */
function obtenerSiglo(fecha) {
  const texto = String(fecha ?? "").toLowerCase();

  // Antes de Cristo: no se calcula
  if (/\b(b\.?\s?c|bce)\b/.test(texto)) return null;

  // Formato "12th century"
  const porSiglo = texto.match(/(\d{1,2})(?:st|nd|rd|th)\s+century/);
  if (porSiglo) {
    const siglo = Number(porSiglo[1]);
    return siglo >= 1 && siglo < ROMANOS.length ? siglo : null;
  }

  // Primer año de 3 o 4 cifras que aparezca en el texto
  const porAnio = texto.match(/\d{3,4}/);
  if (porAnio) {
    const siglo = Math.ceil(Number(porAnio[0]) / 100);
    return siglo >= 1 && siglo < ROMANOS.length ? siglo : null;
  }

  return null;
}

/**
 * Calcula el siglo aproximado de una obra a partir de su fecha.
 * Ejemplo: "1994-2002" devuelve "Siglo XX". Sin fecha válida: "Desconocido".
 */
export function obtenerPeriodo(fecha) {
  const siglo = obtenerSiglo(fecha);
  return siglo ? `Siglo ${ROMANOS[siglo]}` : "Desconocido";
}

/**
 * Para ordenar períodos cronológicamente: Siglo XV, Siglo XVI, ... y
 * "Desconocido" al final.
 */
export function compararPeriodos(a, b) {
  const numero = (p) => {
    const i = ROMANOS.indexOf(p.replace("Siglo ", ""));
    return i > 0 ? i : 999;
  };
  return numero(a) - numero(b);
}
