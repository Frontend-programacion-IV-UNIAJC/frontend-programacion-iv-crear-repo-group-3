// src/services/api.js
// Todo lo que habla con la API del Art Institute of Chicago vive aquí.
import { obras as obrasDePrueba } from "../data/datos-de-prueba.js";
import { traducirCategoria } from "../utils/traducciones.js";

/**
 * Una obra con NUESTRA forma (la misma de datos-de-prueba.js).
 * @typedef {Object} Obra
 * @property {string} id
 * @property {string} nombre
 * @property {string} artista
 * @property {string} fecha
 * @property {string} categoria
 * @property {string} tecnica
 * @property {string} imageId
 * @property {string} imagen
 */

const API = "https://api.artic.edu/api/v1";
const CAMPOS =
  "id,title,artist_display,classification_title,date_display,medium_display,image_id";
const LIMITE_OBRAS = 30;

export function adaptarObra(item) {
  return {
    id: String(item.id),
    nombre: item.title?.trim() || "Obra sin título",
    artista: item.artist_display?.trim() || "Autor desconocido",
    fecha: item.date_display?.trim() || "Fecha no registrada",
    categoria: traducirCategoria(item.classification_title),
    tecnica: item.medium_display?.trim() || "",
    imageId: item.image_id || "",
    // Ruta relativa: la imagen se descarga en el build (src/pages/imagen/[id].jpg.js)
    imagen: item.image_id ? `imagen/${item.image_id}.jpg` : "img/portada.svg",
  };
}

// Se guarda el resultado para que catálogo, fichas e imágenes usen
// exactamente las mismas obras durante un mismo build.
let obrasEnCache = null;

/** @returns {Promise<Obra[]>} */
export async function obtenerObras(limite = LIMITE_OBRAS) {
  if (obrasEnCache) return obrasEnCache;

  try {
    // Solo obras de dominio público: son las que el museo deja descargar
    const url =
      `${API}/artworks/search?fields=${CAMPOS}&limit=${limite}` +
      `&query[term][is_public_domain]=true`;
    const respuesta = await fetch(url, { signal: AbortSignal.timeout(8000) });
    if (!respuesta.ok) throw new Error(`la API respondió ${respuesta.status}`);

    const datos = await respuesta.json();
    const conImagen = (datos.data ?? []).filter((item) => item.image_id);
    if (conImagen.length === 0) throw new Error("la API no devolvió obras");

    obrasEnCache = conImagen.map(adaptarObra);
    return obrasEnCache;
  } catch (error) {
    console.warn(
      `[api] No se pudo leer Art Institute of Chicago (${error.message}). Uso los datos de prueba.`,
    );
    return obrasDePrueba;
  }
}

/** @returns {Promise<Obra[]>} */
export async function obtenerRecomendadas(cantidad = 3) {
  const obras = await obtenerObras();
  return obras.slice(0, cantidad);
}
