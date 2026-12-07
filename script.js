const WHATSAPP = "5583989016626";
const products = [
  {
    id: 1,
    name: "Dipirona 500mg",
    category: "Medicamentos",
    description: "Medicamento para alívio da dor e febre.",
    price: 8.99,
    tag: "Exemplo",
  },
  {
    id: 2,
    name: "Paracetamol 750mg",
    category: "Genéricos",
    description: "Opção para alívio de dores e febre.",
    price: 11.9,
    tag: "Exemplo",
  },
  {
    id: 3,
    name: "Vitamina C",
    category: "Vitaminas e Suplementos",
    description: "Suplemento alimentar em comprimidos.",
    price: 19.9,
    tag: "Exemplo",
  },
  {
    id: 4,
    name: "Protetor solar FPS 50",
    category: "Cuidados com a Pele",
    description: "Proteção diária para a pele.",
    price: 42.9,
    tag: "Exemplo",
  },
  {
    id: 5,
    name: "Sabonete líquido",
    category: "Higiene Pessoal",
    description: "Cuidado e limpeza para o dia a dia.",
    price: 14.5,
    tag: "Exemplo",
  },
  {
    id: 6,
    name: "Fralda infantil",
    category: "Mamãe e Bebê",
    description: "Conforto e cuidado para o bebê.",
    price: 39.9,
    tag: "Exemplo",
  },
  {
    id: 7,
    name: "Álcool 70%",
    category: "Primeiros Socorros",
    description: "Produto para higiene e primeiros cuidados.",
    price: 7.5,
    tag: "Exemplo",
  },
  {
    id: 8,
    name: "Hidratante corporal",
    category: "Perfumaria",
    description: "Hidratação para o cuidado diário.",
    price: 24.9,
    tag: "Exemplo",
  },
];
let activeCategory = "Todos";
let cart = [];
const money = (value) =>
  value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const grid = document.getElementById("productsGrid");
function renderProducts() {
  const term = document
    .getElementById("productSearch")
    .value.trim()
    .toLocaleLowerCase("pt-BR");
  const filtered = products.filter(
    (p) =>
      (activeCategory === "Todos" || p.category === activeCategory) &&
      `${p.name} ${p.description} ${p.category}`
        .toLocaleLowerCase("pt-BR")
        .includes(term),
  );
  document.getElementById("productCount").textContent =
    `${filtered.length} produto(s) demonstrativo(s)`;
  if (!filtered.length) {
    grid.innerHTML =
      '<div class="empty-state">Não encontramos produtos com esse termo. Tente outra busca ou fale com nossa equipe pelo WhatsApp.</div>';
    return;
  }
  grid.innerHTML = filtered
    .map(
      (p) => `<article class="product-card">
  <div class="product-visual"><span class="product-badge">Disponibilidade sob consulta</span><div class="product-pack"><b>${p.name.split(" ")[0].toUpperCase()}</b><small>${p.name}</small><em>DF • SAÚDE</em></div></div>
  <div class="product-info"><span class="product-category">${p.category}</span><h3>${p.name}</h3><p>${p.description}</p><div class="product-price">${money(p.price)}</div>
  <div class="product-actions"><button class="add-cart" data-add="${p.id}">Adicionar ao carrinho</button><button class="ask-product" data-ask="${p.id}">Pedir pelo WhatsApp ↗</button></div></div></article>`,
    )
    .join("");
}
function renderCart() {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById("cartCount").textContent = count;
  document.getElementById("cartItems").innerHTML = cart.length
    ? cart
        .map(
          (item) =>
            `<div class="cart-row"><div><strong>${item.name}</strong><small>${money(item.price)} cada</small></div><div class="qty-controls"><button data-minus="${item.id}" aria-label="Diminuir">−</button><b>${item.qty}</b><button data-plus="${item.id}" aria-label="Aumentar">+</button></div></div>`,
        )
        .join("")
    : '<div class="empty-state">Seu carrinho está vazio. Adicione produtos para montar seu pedido.</div>';
  document.getElementById("cartTotal").textContent = money(
    cart.reduce((sum, item) => sum + item.price * item.qty, 0),
  );
}
function openCart() {
  document.getElementById("cartModal").classList.add("open");
  document.getElementById("cartModal").setAttribute("aria-hidden", "false");
}
function closeCart() {
  document.getElementById("cartModal").classList.remove("open");
  document.getElementById("cartModal").setAttribute("aria-hidden", "true");
}
function sendWhatsApp(message) {
  window.open(
    `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`,
    "_blank",
    "noopener",
  );
}
document
  .getElementById("productSearch")
  .addEventListener("input", renderProducts);
document.getElementById("categoryList").addEventListener("click", (e) => {
  const btn = e.target.closest("[data-category]");
  if (!btn) return;
  activeCategory = btn.dataset.category;
  document
    .querySelectorAll(".category-chip")
    .forEach((el) => el.classList.toggle("active", el === btn));
  renderProducts();
});
grid.addEventListener("click", (e) => {
  const add = e.target.closest("[data-add]"),
    ask = e.target.closest("[data-ask]");
  if (add) {
    const p = products.find((x) => x.id === Number(add.dataset.add));
    const existing = cart.find((x) => x.id === p.id);
    existing ? existing.qty++ : cart.push({ ...p, qty: 1 });
    renderCart();
    add.textContent = "Adicionado ✓";
    setTimeout(() => (add.textContent = "Adicionar ao carrinho"), 1200);
  }
  if (ask) {
    const p = products.find((x) => x.id === Number(ask.dataset.ask));
    sendWhatsApp(
      `Olá, encontrei este produto no site da Drogaria Fernandes e gostaria de consultar a disponibilidade:\n\n• ${p.name}\n\nPoderia me informar o preço e as condições?`,
    );
  }
});
document.getElementById("cartItems").addEventListener("click", (e) => {
  const plus = e.target.closest("[data-plus]"),
    minus = e.target.closest("[data-minus]");
  if (plus) {
    const item = cart.find((x) => x.id === Number(plus.dataset.plus));
    item.qty++;
  }
  if (minus) {
    const item = cart.find((x) => x.id === Number(minus.dataset.minus));
    item.qty--;
    if (item.qty <= 0) cart = cart.filter((x) => x.id !== item.id);
  }
  renderCart();
});
document.getElementById("cartFab").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);
document.getElementById("cartModal").addEventListener("click", (e) => {
  if (e.target.id === "cartModal") closeCart();
});
document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (!cart.length) {
    sendWhatsApp(
      "Olá, Drogaria Fernandes! Gostaria de consultar produtos disponíveis.",
    );
    return;
  }
  const list = cart
    .map(
      (item) => `• ${item.name} — ${item.qty} un. (${money(item.price)} cada)`,
    )
    .join("\n");
  const total = money(
    cart.reduce((sum, item) => sum + item.price * item.qty, 0),
  );
  const delivery = document.getElementById("deliveryType").value;
  sendWhatsApp(
    `Olá, encontrei os produtos no site da Drogaria Fernandes e gostaria de realizar esta solicitação:\n\n${list}\n\nSubtotal ilustrativo: ${total}\n${delivery}\n\nPor favor, confirmem disponibilidade, preços e condições. Obrigado(a)!`,
  );
});
document.getElementById("showAll").addEventListener("click", () => {
  activeCategory = "Todos";
  document.getElementById("productSearch").value = "";
  document
    .querySelectorAll(".category-chip")
    .forEach((el) =>
      el.classList.toggle("active", el.dataset.category === "Todos"),
    );
  renderProducts();
});
document.getElementById("menuToggle").addEventListener("click", () => {
  const nav = document.getElementById("mainNav");
  const open = nav.classList.toggle("open");
  document
    .getElementById("menuToggle")
    .setAttribute("aria-expanded", String(open));
});
document.querySelectorAll("#mainNav a").forEach((a) =>
  a.addEventListener("click", () => {
    document.getElementById("mainNav").classList.remove("open");
    document
      .getElementById("menuToggle")
      .setAttribute("aria-expanded", "false");
  }),
);
document.getElementById("year").textContent = new Date().getFullYear();
renderProducts();
renderCart();
