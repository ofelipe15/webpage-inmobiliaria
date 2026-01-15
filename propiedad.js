// ===== DATA DEMO (después lo reemplazamos por datos reales) =====
const PROPS = [
  {
    id: 1,
    op: "Venta",
    title: "Apartamento en Pocitos",
    price: "U$S 145.000",
    image: "images/pocitos.png",
    meta: ["2 dorm", "1 baño", "68 m²", "Pocitos"],
    desc: "Apartamento luminoso en zona estratégica, cerca de servicios y locomoción. Ideal para vivir o invertir."
  },
  {
    id: 2,
    op: "Venta",
    title: "Casa en Carrasco",
    price: "U$S 320.000",
    image: "images/carrasco.png",
    meta: ["3 dorm", "2 baños", "140 m²", "Carrasco"],
    desc: "Casa cómoda con excelente entorno residencial. Espacios amplios y gran potencial para actualización."
  },
  {
    id: 3,
    op: "Alquiler",
    title: "Apartamento en Centro",
    price: "U$S 590 / mes",
    image: "images/centro.png",
    meta: ["1 dorm", "1 baño", "45 m²", "Centro"],
    desc: "Apartamento práctico para vida urbana, con buena conectividad y cercanía a universidades y oficinas."
  }
];

// ===== Leer ID desde la URL =====
const params = new URLSearchParams(window.location.search);
const id = Number(params.get("id"));

const prop = PROPS.find(p => p.id === id);

const wrap = document.getElementById("detailWrap");
const notFound = document.getElementById("notFound");

if (!prop) {
  notFound.hidden = false;
} else {
  wrap.hidden = false;

  const img = document.getElementById("detailImage");
  const badge = document.getElementById("detailBadge");
  const title = document.getElementById("detailTitle");
  const price = document.getElementById("detailPrice");
  const meta = document.getElementById("detailMeta");
  const desc = document.getElementById("detailDesc");
  const wpp = document.getElementById("detailWpp");

  img.src = prop.image;
  img.alt = prop.title;

  badge.textContent = prop.op;
  badge.classList.toggle("gold", prop.op.toLowerCase() === "destacada");

  title.textContent = prop.title;
  price.textContent = prop.price;

  meta.innerHTML = prop.meta.map(m => `<span class="meta-pill">${m}</span>`).join("");

  desc.textContent = prop.desc;

  // WhatsApp con mensaje precargado
  const numeroWhatsApp = "59899123456"; // <-- CAMBIÁ ESTE NÚMERO
  const mensaje = `Hola Olympo Propiedades, quiero consultar por: ${prop.title} (${prop.price}).`;
  wpp.href = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensaje)}`;
}
