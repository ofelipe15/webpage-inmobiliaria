const searchInput = document.getElementById("searchInput");
const opSelect = document.getElementById("opSelect");
const typeSelect = document.getElementById("typeSelect");
const clearBtn = document.getElementById("clearBtn");

const cards = Array.from(document.querySelectorAll(".property-card"));
const emptyMsg = document.getElementById("emptyMsg");

function applyFilters() {
  const q = (searchInput.value || "").trim().toLowerCase();
  const op = opSelect.value;
  const type = typeSelect.value;

  let visibleCount = 0;

  cards.forEach(card => {
    const cardOp = card.dataset.op;
    const cardType = card.dataset.type;
    const tags = (card.dataset.tags || "").toLowerCase();

    const matchQuery = !q || tags.includes(q);
    const matchOp = op === "all" || cardOp === op;
    const matchType = type === "all" || cardType === type;

    const show = matchQuery && matchOp && matchType;
    card.style.display = show ? "" : "none";
    if (show) visibleCount++;
  });

  if (emptyMsg) emptyMsg.hidden = visibleCount !== 0;
}

function clearFilters() {
  searchInput.value = "";
  opSelect.value = "all";
  typeSelect.value = "all";
  applyFilters();
}

if (searchInput && opSelect && typeSelect) {
  searchInput.addEventListener("input", applyFilters);
  opSelect.addEventListener("change", applyFilters);
  typeSelect.addEventListener("change", applyFilters);
}

if (clearBtn) clearBtn.addEventListener("click", clearFilters);

applyFilters();
