// src/data/datos-de-prueba.js
// Obras de respaldo con la misma estructura que devuelve adaptarObra.
// Se usan si la API del Art Institute of Chicago no responde, y en /estados.

export const obras = [
  {
    id: "27992",
    nombre: "Tarde de domingo en la isla de La Grande Jatte",
    artista: "Georges Seurat (francés, 1859–1891)",
    fecha: "1884–1886",
    categoria: "Pintura",
    tecnica: "Óleo sobre lienzo",
    imageId: "",
    imagen: "img/portada.svg",
  },
  {
    id: "28560",
    nombre: "La habitación",
    artista: "Vincent van Gogh (neerlandés, 1853–1890)",
    fecha: "1889",
    categoria: "Pintura",
    tecnica: "Óleo sobre lienzo",
    imageId: "",
    imagen: "img/portada.svg",
  },
  {
    id: "80607",
    nombre: "La gran ola de Kanagawa",
    artista: "Katsushika Hokusai (japonés, 1760–1849)",
    fecha: "1831",
    categoria: "Grabado",
    tecnica: "Grabado en madera",
    imageId: "",
    imagen: "img/portada.svg",
  },
  {
    id: "111628",
    nombre: "American Gothic",
    artista: "Grant Wood (estadounidense, 1891–1942)",
    fecha: "1930",
    categoria: "Pintura",
    tecnica: "Óleo sobre tabla",
    imageId: "",
    imagen: "img/portada.svg",
  },
  {
    id: "16568",
    nombre: "Pila de heno (atardecer)",
    artista: "Claude Monet (francés, 1840–1926)",
    fecha: "1890–1891",
    categoria: "Pintura",
    tecnica: "Óleo sobre lienzo",
    imageId: "",
    imagen: "img/portada.svg",
  },
  {
    id: "6565",
    nombre: "Autorretrato",
    artista: "Vincent van Gogh (neerlandés, 1853–1890)",
    fecha: "1887",
    categoria: "Dibujo",
    tecnica: "Tinta sobre papel",
    imageId: "",
    imagen: "img/portada.svg",
  },
];

export const categorias = [...new Set(obras.map((o) => o.categoria))];
export const dificultades = [...new Set(obras.map((o) => o.dificultad))];
