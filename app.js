(() => {
  "use strict";
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const state = new Map();
  const drawer = $("#cart-drawer");
  const backdrop = $("#drawer-backdrop");
  const toast = $("#toast");
  let toastTimer;

  $("#year").textContent = new Date().getFullYear();

  const showToast = (message) => {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
  };

  function openCart() {
    drawer.hidden = false;
    backdrop.hidden = false;
    document.body.style.overflow = "hidden";
    $("#cart-close").focus();
  }
  function closeCart() {
    drawer.hidden = true;
    backdrop.hidden = true;
    document.body.style.overflow = "";
    $("#cart-open").focus();
  }

  $("#cart-open").addEventListener("click", openCart);
  $("#cart-close").addEventListener("click", closeCart);
  backdrop.addEventListener("click", closeCart);
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !drawer.hidden) closeCart();
  });

  function renderCart() {
    const items = [...state.values()];
    const count = items.reduce((sum, item) => sum + item.qty, 0);
    const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);
    $("#cart-count").textContent = count;
    $("#drawer-count").textContent = `(${count})`;
    $("#cart-subtotal").textContent = `$${total.toFixed(2)}`;
    const container = $("#cart-items");
    container.replaceChildren();

    if (!items.length) {
      const empty = document.createElement("p");
      empty.className = "empty-cart";
      empty.textContent = "Your bag is looking lovely and empty.";
      container.append(empty);
      return;
    }

    items.forEach(item => {
      const row = document.createElement("div");
      row.className = "cart-line";
      const details = document.createElement("div");
      const title = document.createElement("h3");
      title.textContent = item.name;
      const price = document.createElement("p");
      price.textContent = `$${item.price.toFixed(2)} each`;
      const remove = document.createElement("button");
      remove.type = "button";
      remove.textContent = "Remove";
      remove.addEventListener("click", () => { state.delete(item.id); renderCart(); });
      details.append(title, price, remove);

      const right = document.createElement("div");
      right.className = "line-right";
      const lineTotal = document.createElement("strong");
      lineTotal.textContent = `$${(item.price * item.qty).toFixed(2)}`;
      const quantity = document.createElement("div");
      quantity.className = "quantity";
      const minus = document.createElement("button");
      minus.type = "button"; minus.setAttribute("aria-label", `Remove one ${item.name}`); minus.textContent = "−";
      minus.addEventListener("click", () => {
        if (item.qty <= 1) state.delete(item.id);
        else item.qty -= 1;
        renderCart();
      });
      const qty = document.createElement("span"); qty.textContent = item.qty;
      const plus = document.createElement("button");
      plus.type = "button"; plus.setAttribute("aria-label", `Add one ${item.name}`); plus.textContent = "+";
      plus.addEventListener("click", () => { item.qty += 1; renderCart(); });
      quantity.append(minus, qty, plus);
      right.append(lineTotal, quantity);
      row.append(details, right);
      container.append(row);
    });
  }

  $$(".add-button").forEach(button => {
    button.addEventListener("click", () => {
      const id = button.dataset.add;
      const existing = state.get(id);
      if (existing) existing.qty += 1;
      else state.set(id, {
        id,
        name: button.dataset.name,
        price: Number(button.dataset.price),
        qty: 1
      });
      renderCart();
      showToast(`${button.dataset.name} added to your bag`);
    });
  });

  $("#checkout-button").addEventListener("click", () => {
    showToast("Demo storefront: connect Shopify checkout to accept orders.");
  });

  const menuToggle = $(".menu-toggle");
  const mobileMenu = $("#mobile-menu");
  menuToggle.addEventListener("click", () => {
    const opening = mobileMenu.hidden;
    mobileMenu.hidden = !opening;
    menuToggle.setAttribute("aria-expanded", String(opening));
    menuToggle.setAttribute("aria-label", opening ? "Close menu" : "Open menu");
  });
  $$("#mobile-menu a").forEach(link => link.addEventListener("click", () => {
    mobileMenu.hidden = true;
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
  }));

  $("#newsletter-form").addEventListener("submit", event => {
    event.preventDefault();
    $("#form-message").textContent = "Thanks — connect your email platform to collect signups.";
    $("#email").value = "";
  });

  renderCart();
})();