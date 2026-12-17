
document.addEventListener("DOMContentLoaded", () => {

  // ==========================================
  // 1. FOOD MENU
  // ==========================================

  const menu = [
    { id: 1, name: "Classic Beef Burger", category: "Meals", price: 8.50, emoji: "🍔", description: "Juicy beef patty, lettuce, tomato and house sauce." },
    { id: 2, name: "Grilled Chicken & Rice", category: "Meals", price: 11.00, emoji: "🍗", description: "Seasoned grilled chicken served with fragrant rice." },
    { id: 3, name: "Creamy Alfredo Pasta", category: "Meals", price: 10.50, emoji: "🍝", description: "Pasta in a rich, creamy parmesan sauce." },
    { id: 4, name: "Margherita Pizza", category: "Meals", price: 12.00, emoji: "🍕", description: "Tomato, mozzarella and fresh basil." },
    { id: 5, name: "Fish & Chips", category: "Meals", price: 11.50, emoji: "🐟", description: "Golden fish served with crispy chips." },
    { id: 6, name: "Garden Salad", category: "Sides", price: 5.00, emoji: "🥗", description: "Fresh greens, cucumber and tomatoes." },
    { id: 7, name: "French Fries", category: "Sides", price: 3.50, emoji: "🍟", description: "Crispy golden fries." },
    { id: 8, name: "Coleslaw", category: "Sides", price: 2.75, emoji: "🥬", description: "Crunchy cabbage and carrot." },
    { id: 9, name: "Chicken Wings", category: "Snacks", price: 6.50, emoji: "🍗", description: "Tender wings with a tasty glaze." },
    { id: 10, name: "Cheese Sandwich", category: "Snacks", price: 4.50, emoji: "🥪", description: "Toasted bread with melted cheese." },
    { id: 11, name: "Chocolate Milkshake", category: "Drinks", price: 4.00, emoji: "🥤", description: "A cool, creamy chocolate treat." },
    { id: 12, name: "Fresh Orange Juice", category: "Drinks", price: 3.25, emoji: "🍊", description: "Refreshing orange juice." },
    { id: 13, name: "Bottled Water", category: "Drinks", price: 1.50, emoji: "💧", description: "Refreshing bottled water." },
    { id: 14, name: "Chocolate Cake", category: "Desserts", price: 5.25, emoji: "🍰", description: "Rich and fluffy chocolate cake." },
    { id: 15, name: "Vanilla Ice Cream", category: "Desserts", price: 3.75, emoji: "🍨", description: "Smooth vanilla ice cream." }
  ];

  const cart = {};
  let activeCategory = "All";
  let accountMode = "login";

  const money = amount => `$${amount.toFixed(2)}`;

  const get = id => document.getElementById(id);

  // ==========================================
  // 2. BOLT-STYLE LOGIN SCREEN
  // ==========================================

  function addLoginStyles() {
    if (get("rb-login-styles")) return;

    const style = document.createElement("style");
    style.id = "rb-login-styles";

    style.textContent = `
      #rb-auth-screen {
        position: fixed;
        inset: 0;
        z-index: 99999;
        background: #f5f7fb;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 20px;
        overflow-y: auto;
        font-family: Arial, sans-serif;
      }

      .rb-auth-box {
        width: 100%;
        max-width: 1000px;
        min-height: 570px;
        background: white;
        border-radius: 22px;
        overflow: hidden;
        display: grid;
        grid-template-columns: 1fr 1fr;
        box-shadow: 0 20px 60px rgba(0,0,0,.12);
      }

      .rb-auth-left {
        background: linear-gradient(145deg, #102d58, #0878c9);
        color: white;
        padding: 55px 42px;
        display: flex;
        flex-direction: column;
        justify-content: center;
      }

      .rb-auth-logo {
        font-size: 23px;
        font-weight: 900;
        margin-bottom: 65px;
        letter-spacing: 1px;
      }

      .rb-auth-logo span {
        color: #ff4b55;
      }

      .rb-auth-left h1 {
        font-size: clamp(30px, 4vw, 45px);
        line-height: 1.15;
        margin: 0 0 18px;
      }

      .rb-auth-left p {
        color: #e1edff;
        line-height: 1.7;
        font-size: 15px;
      }

      .rb-auth-food {
        font-size: 100px;
        margin-top: 25px;
      }

      .rb-auth-right {
        padding: 55px 45px;
        display: flex;
        flex-direction: column;
        justify-content: center;
      }

      .rb-auth-right h2 {
        color: #102d58;
        font-size: 30px;
        margin: 0 0 10px;
      }

      .rb-auth-subtitle {
        color: #778196;
        margin-bottom: 28px;
        line-height: 1.5;
      }

      .rb-auth-tabs {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 8px;
        background: #f0f3f8;
        padding: 6px;
        border-radius: 12px;
        margin-bottom: 24px;
      }

      .rb-auth-tabs button {
        border: 0;
        padding: 13px;
        border-radius: 9px;
        cursor: pointer;
        background: transparent;
        color: #526078;
        font-weight: 700;
      }

      .rb-auth-tabs button.active {
        background: white;
        color: #0878c9;
        box-shadow: 0 2px 8px rgba(0,0,0,.08);
      }

      .rb-auth-field {
        margin-bottom: 17px;
      }

      .rb-auth-field label {
        display: block;
        font-weight: 700;
        color: #26364e;
        margin-bottom: 8px;
        font-size: 14px;
      }

      .rb-auth-field input {
        width: 100%;
        box-sizing: border-box;
        padding: 15px;
        border: 1px solid #dce2eb;
        border-radius: 10px;
        outline: none;
        font-size: 15px;
      }

      .rb-auth-field input:focus {
        border-color: #0878c9;
        box-shadow: 0 0 0 3px rgba(8,120,201,.1);
      }

      .rb-auth-submit {
        width: 100%;
        border: 0;
        border-radius: 10px;
        padding: 16px;
        background: #0878c9;
        color: white;
        font-weight: 800;
        font-size: 16px;
        cursor: pointer;
        margin-top: 8px;
        transition: .2s;
      }

      .rb-auth-submit:hover {
        background: #075b9b;
        transform: translateY(-2px);
      }

      .rb-auth-message {
        min-height: 22px;
        margin-top: 15px;
        font-size: 13px;
        line-height: 1.5;
        color: #d13b42;
      }

      .rb-auth-note {
        color: #8993a3;
        font-size: 12px;
        line-height: 1.5;
        margin-top: 20px;
      }

      .rb-logout {
        border: 0;
        background: #102d58;
        color: white;
        padding: 10px 15px;
        border-radius: 8px;
        cursor: pointer;
        font-weight: 700;
        margin-left: 8px;
      }

      @media(max-width: 700px) {
        #rb-auth-screen {
          align-items: flex-start;
        }

        .rb-auth-box {
          grid-template-columns: 1fr;
          max-width: 450px;
          margin: auto;
        }

        .rb-auth-left {
          padding: 30px;
          min-height: 190px;
        }

        .rb-auth-logo {
          margin-bottom: 25px;
        }

        .rb-auth-left h1 {
          font-size: 28px;
        }

        .rb-auth-food {
          display: none;
        }

        .rb-auth-right {
          padding: 32px 25px;
        }
      }
    `;

    document.head.appendChild(style);
  }

  function createLoginScreen() {
    addLoginStyles();

    if (get("rb-auth-screen")) return;

    const screen = document.createElement("div");
    screen.id = "rb-auth-screen";

    screen.innerHTML = `
      <div class="rb-auth-box">

        <div class="rb-auth-left">
          <div class="rb-auth-logo">
            <span>R&B</span> RED & BLUE KITCHEN
          </div>

          <h1>Good food.<br>Delivered with love.</h1>

          <p>
            Discover delicious meals, refreshing drinks and
            your favourite snacks, all in one place.
          </p>

          <div class="rb-auth-food">🍔 🍟 🥤</div>
        </div>

        <div class="rb-auth-right">

          <h2 id="rb-auth-title">Welcome back!</h2>

          <p class="rb-auth-subtitle" id="rb-auth-subtitle">
            Sign in to continue to Red & Blue Kitchen.
          </p>

          <div class="rb-auth-tabs">
            <button type="button" id="rb-login-tab" class="active">
              Login
            </button>

            <button type="button" id="rb-signup-tab">
              Sign Up
            </button>
          </div>

          <form id="rb-auth-form">

            <div class="rb-auth-field" id="rb-name-field" hidden>
              <label for="rb-name">Full Name</label>
              <input id="rb-name" type="text" placeholder="Enter your name">
            </div>

            <div class="rb-auth-field">
              <label for="rb-email">Email Address</label>
              <input id="rb-email" type="email"
                placeholder="Enter your email" required>
            </div>

            <div class="rb-auth-field">
              <label for="rb-password">Password</label>
              <input id="rb-password" type="password"
                placeholder="At least 6 characters"
                minlength="6" required>
            </div>

            <button class="rb-auth-submit" id="rb-auth-submit" type="submit">
              Login
            </button>

            <div class="rb-auth-message" id="rb-auth-message"
              role="status" aria-live="polite"></div>

          </form>

          <p class="rb-auth-note">
            School demonstration only. Do not use a real password.
            This is not a secure account system.
          </p>

        </div>
      </div>
    `;

    document.body.appendChild(screen);

    get("rb-login-tab").addEventListener("click", () => setAuthMode("login"));
    get("rb-signup-tab").addEventListener("click", () => setAuthMode("signup"));

    get("rb-auth-form").addEventListener("submit", handleAuth);
  }

  function setAuthMode(mode) {
    accountMode = mode;

    const signup = mode === "signup";

    get("rb-login-tab").classList.toggle("active", !signup);
    get("rb-signup-tab").classList.toggle("active", signup);

    get("rb-name-field").hidden = !signup;
    get("rb-name").required = signup;

    get("rb-auth-title").textContent =
      signup ? "Create your account" : "Welcome back!";

    get("rb-auth-subtitle").textContent =
      signup
        ? "Join Red & Blue Kitchen and discover your next favourite meal."
        : "Sign in to continue to Red & Blue Kitchen.";

    get("rb-auth-submit").textContent =
      signup ? "Create Account" : "Login";

    get("rb-auth-message").textContent = "";
  }

  function handleAuth(event) {
    event.preventDefault();

    const email = get("rb-email").value.trim().toLowerCase();
    const password = get("rb-password").value;
    const name = get("rb-name").value.trim();

    const message = get("rb-auth-message");

    if (password.length < 6) {
      message.textContent = "Password must contain at least 6 characters.";
      return;
    }

    if (accountMode === "signup") {
      if (!name) {
        message.textContent = "Please enter your full name.";
        return;
      }

      // Demonstration account stored for this browser tab session.
      // This is not secure authentication.
      sessionStorage.setItem("rb_demo_account", JSON.stringify({
        email: email,
        password: password,
        name: name
      }));

      sessionStorage.setItem("rb_logged_in", "true");

      unlockWebsite();
      return;
    }

    const savedAccount = sessionStorage.getItem("rb_demo_account");

    if (!savedAccount) {
      message.textContent = "No demo account found. Please sign up first.";
      return;
    }

    const account = JSON.parse(savedAccount);

    if (email === account.email && password === account.password) {
      sessionStorage.setItem("rb_logged_in", "true");
      unlockWebsite();
    } else {
      message.textContent = "Incorrect email or password.";
    }
  }

  function unlockWebsite() {
    const screen = get("rb-auth-screen");

    if (screen) screen.remove();

    document.body.style.overflow = "";

    addLogoutButton();
  }

  function lockWebsite() {
    createLoginScreen();
    document.body.style.overflow = "hidden";
  }

  function addLogoutButton() {
    const actions = document.querySelector(".nav-actions");

    if (!actions || get("rb-logout-button")) return;

    const button = document.createElement("button");
    button.id = "rb-logout-button";
    button.className = "rb-logout";
    button.type = "button";
    button.textContent = "Logout";

    button.addEventListener("click", () => {
      sessionStorage.removeItem("rb_logged_in");
      lockWebsite();
      setAuthMode("login");
    });

    actions.appendChild(button);
  }

  // ==========================================
  // 3. PAGE ACCESS CONTROL
  // ==========================================

  if (sessionStorage.getItem("rb_logged_in") === "true") {
    addLogoutButton();
  } else {
    lockWebsite();
  }

  // ==========================================
  // 4. MENU DISPLAY
  // ==========================================

  const menuGrid = get("menuGrid");

  function renderMenu() {
    if (!menuGrid) return;

    const items = activeCategory === "All"
      ? menu
      : menu.filter(item => item.category === activeCategory);

    menuGrid.innerHTML = items.map(item => `
      <article class="food-card">

        <div class="food-image">${item.emoji}</div>

        <div class="food-info">
          <h3>${item.name}</h3>

          <p>${item.description}</p>

          <div class="food-bottom">
            <span class="price">${money(item.price)}</span>

            <button class="btn btn-blue add-btn"
              type="button" data-add="${item.id}">
              Add to cart +
            </button>
          </div>
        </div>

      </article>
    `).join("");
  }

  // ==========================================
  // 5. CATEGORY FILTERS
  // ==========================================

  const filters = get("filters");

  if (filters) {
    filters.addEventListener("click", event => {
      const button = event.target.closest("[data-category]");

      if (!button) return;

      activeCategory = button.dataset.category;

      document.querySelectorAll(".filter-btn").forEach(btn => {
        btn.classList.toggle("active", btn === button);
      });

      renderMenu();
    });
  }

  // ==========================================
  // 6. ADD FOOD TO CART
  // ==========================================

  if (menuGrid) {
    menuGrid.addEventListener("click", event => {
      const button = event.target.closest("[data-add]");

      if (!button) return;

      const id = Number(button.dataset.add);

      cart[id] = (cart[id] || 0) + 1;

      renderCart();

      showToast(`${menu.find(item => item.id === id).name} added to your cart.`);
    });
  }

  // ==========================================
  // 7. CART AND ORDER SUMMARY
  // ==========================================

  function renderCart() {
    const cartItems = get("cartItems");

    if (!cartItems) return;

    const entries = Object.entries(cart).filter(([, quantity]) => quantity > 0);

    if (entries.length === 0) {
      cartItems.innerHTML =
        '<p class="empty">Your cart is empty. Add something tasty from the menu.</p>';
    } else {
      cartItems.innerHTML = entries.map(([id, quantity]) => {
        const item = menu.find(product => product.id === Number(id));

        return `
          <div class="cart-row">

            <div>
              <strong>${item.name}</strong>
              <small>${money(item.price)} each</small>
            </div>

            <div class="qty-controls">

              <button type="button" data-change="${id}" data-delta="-1">
                −
              </button>

              <strong>${quantity}</strong>

              <button type="button" data-change="${id}" data-delta="1">
                +
              </button>

            </div>
          </div>
        `;
      }).join("");
    }

    const count = entries.reduce((sum, [, quantity]) => sum + quantity, 0);

    const subtotal = entries.reduce((sum, [id, quantity]) => {
      const item = menu.find(product => product.id === Number(id));
      return sum + item.price * quantity;
    }, 0);

    const fee = subtotal > 0 ? 1.00 : 0;

    if (get("cartCount")) get("cartCount").textContent = count;
    if (get("subtotal")) get("subtotal").textContent = money(subtotal);
    if (get("serviceFee")) get("serviceFee").textContent = money(fee);
    if (get("grandTotal")) get("grandTotal").textContent = money(subtotal + fee);
  }

  const cartItems = get("cartItems");

  if (cartItems) {
    cartItems.addEventListener("click", event => {
      const button = event.target.closest("[data-change]");

      if (!button) return;

      const id = Number(button.dataset.change);

      cart[id] = (cart[id] || 0) + Number(button.dataset.delta);

      if (cart[id] <= 0) delete cart[id];

      renderCart();
    });
  }

  // ==========================================
  // 8. CHECKOUT
  // ==========================================

  const checkoutBtn = get("checkoutBtn");

  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", () => {
      const hasItems = Object.values(cart).some(quantity => quantity > 0);

      if (!hasItems) {
        showToast("Your cart is empty. Add an item first.");
        return;
      }

      showToast("Your demo order has been placed successfully!");

      Object.keys(cart).forEach(id => delete cart[id]);

      renderCart();
    });
  }

  // ==========================================
  // 9. NOTIFICATION MESSAGE
  // ==========================================

  function showToast(message) {
    const toast = get("toast");

    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("show");

    window.setTimeout(() => {
      toast.classList.remove("show");
    }, 2300);
  }

  // ==========================================
  // 10. FOOTER AND INITIAL DISPLAY
  // ==========================================

  if (get("year")) {
    get("year").textContent = new Date().getFullYear();
  }

  renderMenu();
  renderCart();

});
