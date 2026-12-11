// El museo entrega la clasificación de cada obra en inglés. Aquí se traduce.

const CATEGORIAS = {
  painting: "Pintura",
  drawing: "Dibujo",
  "drawing and watercolor": "Dibujo y acuarela",
  watercolor: "Acuarela",
  print: "Grabado",
  "japanese print": "Grabado japones",
  engraving: "Grabado al buril",
  etching: "Aguafuerte",
  aquatint: "Aguatinta",
  drypoint: "Punta seca",
  mezzotint: "Mezzotinta",
  lithograph: "Litografía",
  chromolithograph: "Cromolitografia",
  woodcut: "Xilografia",
  linocut: "Linograbado",
  screenprint: "Serigrafia",
  photograph: "Fotografia",
  poster: "Cartel",
  book: "Libro",
  sculpture: "Escultura",
  relief: "Relieve",
  figure: "Figura",
  mask: "Máscara",
  vessel: "Vasija",
  vase: "Jarron",
  bowl: "Cuenco",
  cup: "Taza",
  plate: "Plato",
  ceramic: "Ceramica",
  tile: "Azulejo",
  textile: "Textil",
  tapestry: "Tapiz",
  costume: "Indumentaria",
  jewelry: "Joyeria",
  armor: "Armadura",
  furniture: "Mobiliario",
  coin: "Moneda",
  medal: "Medalla",
  icon: "Icono",
  "stained glass": "Vitral",
  "mixed media": "Técnica mixta",
  "architectural fragment": "Fragmento arquitectonico",
  "stone (unidentified)": "Efecto Piedra",
  "oil on canvas": "Óleo sobre lienzo",
  "oil on board": "Óleo sobre cartón",
  "woodblock print": "Grabado en madera",
};

// Valores que no dicen nada al visitante: se agrupan en "Otras"
const SIN_DATO = ["", "unidentified", "unknown", "undetermined"];

const avisadas = new Set();

export function traducirCategoria(valor) {
  const clave = String(valor ?? "")
    .trim()
    .toLowerCase();

  if (SIN_DATO.includes(clave)) return "Otras";
  if (CATEGORIAS[clave]) return CATEGORIAS[clave];

  // Sin traduccion: se deja el original con mayúscula inicial y se avisa en el build
  if (!avisadas.has(clave)) {
    avisadas.add(clave);
    console.warn(`[traducciones] Sin traducir: "${clave}"`);
  }
  return clave.charAt(0).toUpperCase() + clave.slice(1);
}
