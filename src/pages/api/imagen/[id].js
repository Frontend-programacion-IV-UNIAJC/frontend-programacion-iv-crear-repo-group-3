export const prerender = false;

// Caché en memoria: cada imagen se pide al museo una sola vez
const cache = new Map();

const esperar = (ms) => new Promise((r) => setTimeout(r, ms));

export async function GET({ params }) {
  const id = params.id;

  if (cache.has(id)) {
    return new Response(cache.get(id), {
      headers: {
        "Content-Type": "image/jpeg",
        "Cache-Control": "public, max-age=86400",
      },
    });
  }

  const url = `https://www.artic.edu/iiif/2/${id}/full/843,/0/default.jpg`;
  let respuesta;

  for (let intento = 0; intento < 3; intento++) {
    try {
      respuesta = await fetch(url, {
        headers: {
          Referer: "https://www.artic.edu/",
          "User-Agent": "ArteAbierto (proyecto academico)",
        },
        signal: AbortSignal.timeout(10000),
      });
      if (respuesta.ok) break;
    } catch {
      // timeout o error de red: se reintenta
    }
    await esperar(500 * (intento + 1));
  }

  if (!respuesta?.ok) {
    return new Response(null, {
      status: 502,
      headers: { "Cache-Control": "no-store" },
    });
  }

  const datos = await respuesta.arrayBuffer();
  cache.set(id, datos);

  return new Response(datos, {
    headers: {
      "Content-Type": "image/jpeg",
      "Cache-Control": "public, max-age=86400",
    },
  });
}
