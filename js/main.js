// ===== Proyectos: se cargan solos desde GitHub =====
// Cada vez que subas un repositorio público aparecerá aquí automáticamente.
const USUARIO = "CHINGUEL1A";

// Fotos de proyectos: si el nombre del repo contiene la palabra clave, usa esa foto.
// Para agregar otra: pon la imagen en assets/proyectos/ y añade una línea aquí.
const FOTOS = [
  { clave: "chinguel1a", img: "assets/proyectos/chinguel1a.jpg" },
  { clave: "antena", img: "assets/proyectos/antenas.jpg" },
  { clave: "prisma", img: "assets/proyectos/universidad.jpg" },
  { clave: "universidad", img: "assets/proyectos/universidad.jpg" },
  { clave: "pedido", img: "assets/proyectos/gestion.jpg" },
  { clave: "matriculawebcsharp", img: "assets/proyectos/matricula-web-csharp.png" },
  { clave: "sistema-farmavida-jframe-sql", img: "assets/proyectos/farmavida.png" },
  { clave: "venta-de-internet-lenguaje-java-conectado-a-sql-server-pagina-web", img: "assets/proyectos/venta-internet-java.png" },
  { clave: "analisis-dinamica", img: "assets/proyectos/codex-clipboard-43b08cd0-3e39-4c2f-81a8-b9e1d6ed7cb1.png" },
  { clave: "analisis-recursividad", img: "assets/proyectos/codex-clipboard-cdd330a9-eddf-4220-b08f-c9a7fea4ce1c.png" },
    { clave: "inventario", img: "assets/proyectos/inventario-c.jpg" },
  { clave: "analizador-texto", img: "assets/proyectos/analizador-texto-cpp.jpg" },
  { clave: "tareas-typescript", img: "assets/proyectos/tareas-typescript.jpg" },
  { clave: "respaldo-archivos", img: "assets/proyectos/respaldo-bash.jpg" },
  { clave: "carro-robotico", img: "assets/proyectos/carro-voz.jpg" },
];

// Repos a los que NO se les muestra la etiqueta de lenguaje (ej. la "C")
const SIN_LENGUAJE = ["carro-robotico"];

// Repos que NO quieres mostrar (por ejemplo el del portafolio)
const OCULTAR = ["portafolio"];

// Respaldo por si la API de GitHub no responde
const RESPALDO = [
  { name: "optimizador-antenas", html_url: "https://github.com/" + USUARIO },
  { name: "universidad-prisma-web", html_url: "https://github.com/" + USUARIO },
  { name: "GestionPedidos.java", html_url: "https://github.com/" + USUARIO },
];

const lista = document.getElementById("repos-list");
const estado = document.getElementById("repos-status");
document.getElementById("year").textContent = new Date().getFullYear();

function fotoDe(nombre) {
  const n = nombre.toLowerCase();
  const f = FOTOS.find(x => n.includes(x.clave));
  return f ? f.img : null;
}

function boton(texto, url, ghost) {
  const a = document.createElement("a");
  a.className = "btn small" + (ghost ? " ghost" : "");
  a.href = url;
  a.target = "_blank";
  a.rel = "noopener";
  a.textContent = texto;
  return a;
}

function tarjeta(repo) {
  const card = document.createElement("article");
  card.className = "project";

  const img = fotoDe(repo.name);
  if (img) {
    const i = document.createElement("img");
    i.src = img;
    i.alt = "Imagen del proyecto " + repo.name;
    i.loading = "lazy";
    card.appendChild(i);
  } else {
    const ph = document.createElement("div");
    ph.className = "ph";
    ph.textContent = repo.name;
    card.appendChild(ph);
  }

  const body = document.createElement("div");
  body.className = "body";
  const h3 = document.createElement("h3");
  h3.textContent = repo.name.replace(/[-_]/g, " ");
  const p = document.createElement("p");
  p.textContent = repo.description || "Proyecto publicado en mi GitHub.";
  body.append(h3, p);

  if (repo.language && !SIN_LENGUAJE.some(x => repo.name.toLowerCase().includes(x))) {
    const l = document.createElement("div");
    l.className = "lang";
    l.textContent = repo.language;
    body.appendChild(l);
  }

  const acciones = document.createElement("div");
  acciones.className = "actions";
  if (repo.homepage) acciones.appendChild(boton("Ver proyecto", repo.homepage));
  acciones.appendChild(boton("Código en GitHub", repo.html_url, !!repo.homepage));
  body.appendChild(acciones);

  card.appendChild(body);
  return card;
}

function pintar(repos) {
  lista.innerHTML = "";
  repos.forEach(r => lista.appendChild(tarjeta(r)));
}

fetch(`https://api.github.com/users/${USUARIO}/repos?sort=updated&per_page=100`)
  .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
  .then(repos => {
    repos = repos.filter(r => !r.fork && !OCULTAR.includes(r.name.toLowerCase()));
    // Primero los que tienen foto, luego el resto por fecha
    repos.sort((a, b) => (fotoDe(b.name) ? 1 : 0) - (fotoDe(a.name) ? 1 : 0));
    estado.remove();
    pintar(repos.length ? repos : RESPALDO);
  })
  .catch(() => {
    estado.textContent = "Mostrando proyectos destacados.";
    pintar(RESPALDO);
  });
