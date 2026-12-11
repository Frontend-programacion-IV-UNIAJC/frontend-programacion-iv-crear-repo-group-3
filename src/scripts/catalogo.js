const buscador = document.querySelector("#buscar");
const obras = [...document.querySelectorAll(".rejilla li")];
const botonesFiltro = document.querySelectorAll("[data-filtro]");

const conteo = document.querySelector("#conteo-obras");
const sinResultados = document.querySelector("#sin-resultados");

const paginacion = document.querySelector("#paginacion");
const paginaActualTexto = document.querySelector("#pagina-actual");
const totalPaginasTexto = document.querySelector("#total-paginas");
const botonAnterior = document.querySelector('[data-accion="anterior"]');
const botonSiguiente = document.querySelector('[data-accion="siguiente"]');

const obrasPorPagina = 6;
let paginaActual = 1;

const filtros = {
  categoria: "",
  periodo: "",
};

const normalizar = (texto) =>
  texto
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .trim();

function aplicarFiltros() {
  const texto = normalizar(buscador?.value || "");

  const obrasFiltradas = obras.filter((obra) => {
    const coincideTexto = (obra.dataset.buscar || "").includes(texto);

    const coincideCategoria =
      !filtros.categoria || obra.dataset.categoria === filtros.categoria;

    const coincidePeriodo =
      !filtros.periodo || obra.dataset.periodo === filtros.periodo;

    return coincideTexto && coincideCategoria && coincidePeriodo;
  });

  const total = obrasFiltradas.length;
  const totalPaginas = Math.ceil(total / obrasPorPagina);

  if (paginaActual > totalPaginas) {
    paginaActual = Math.max(1, totalPaginas);
  }

  const inicio = (paginaActual - 1) * obrasPorPagina;
  const fin = inicio + obrasPorPagina;

  const obrasVisibles = obrasFiltradas.slice(inicio, fin);

  obras.forEach((obra) => {
    obra.hidden = !obrasVisibles.includes(obra);
  });

  if (conteo) {
    conteo.innerHTML = `<strong>${total}</strong> ${
      total === 1 ? "obra encontrada" : "obras encontradas"
    }`;
  }

  if (sinResultados) {
    sinResultados.hidden = total !== 0;
  }

  if (paginaActualTexto) {
    paginaActualTexto.textContent = paginaActual;
  }

  if (totalPaginasTexto) {
    totalPaginasTexto.textContent = totalPaginas;
  }

  if (botonAnterior) {
    botonAnterior.disabled = paginaActual <= 1;
  }

  if (botonSiguiente) {
    botonSiguiente.disabled =
      totalPaginas === 0 || paginaActual >= totalPaginas;
  }

  if (paginacion) {
    paginacion.hidden = totalPaginas <= 1;
  }
}

buscador?.addEventListener("input", () => {
  paginaActual = 1;
  aplicarFiltros();
});

botonesFiltro.forEach((boton) => {
  boton.addEventListener("click", () => {
    const tipo = boton.dataset.filtro;
    filtros[tipo] = boton.dataset.valor;

    botonesFiltro.forEach((otroBoton) => {
      if (otroBoton.dataset.filtro === tipo) {
        otroBoton.setAttribute("aria-pressed", String(otroBoton === boton));
      }
    });

    paginaActual = 1;
    aplicarFiltros();
  });
});

botonAnterior?.addEventListener("click", () => {
  if (paginaActual > 1) {
    paginaActual--;
    aplicarFiltros();
  }
});

botonSiguiente?.addEventListener("click", () => {
  paginaActual++;
  aplicarFiltros();
});

// Aplicar filtros desde la URL (si hay) que recibe de Index.astro
const params = new URLSearchParams(window.location.search);
["categoria", "periodo"].forEach((tipo) => {
  const valor = params.get(tipo);
  if (!valor) return;
  const boton = [...botonesFiltro].find(
    (b) => b.dataset.filtro === tipo && b.dataset.valor === valor,
  );
  boton?.click();
});

aplicarFiltros();
