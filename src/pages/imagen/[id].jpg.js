import { obtenerObras } from "../../services/api.js";

const esperar = (ms) => new Promise((r) => setTimeout(r, ms));

export async function getStaticPaths() {
  const obras = await obtenerObras();
  return obras
    .filter((o) => o.imageId)
    .map((o) => ({ params: { id: o.imageId } }));
}

export async function GET({ params }) {
  const url = `https://www.artic.edu/iiif/2/${params.id}/full/843,/0/default.jpg`;

  for (let intento = 0; intento < 4; intento++) {
    try {
      const respuesta = await fetch(url, {
        headers: {
          Referer: "https://www.artic.edu/",
          "User-Agent": "ArteAbierto (proyecto academico)",
        },
        signal: AbortSignal.timeout(15000),
      });
      if (respuesta.ok) {
        return new Response(await respuesta.arrayBuffer(), {
          headers: { "Content-Type": "image/jpeg" },
        });
      }
    } catch {
      // se reintenta
    }
    await esperar(800 * (intento + 1));
  }

  return new Response(null, { status: 404 });
}
