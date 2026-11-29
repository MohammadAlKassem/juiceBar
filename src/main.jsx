import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ShoppingBag,
  Menu as MenuIcon,
  X,
  Plus,
  Minus,
  Trash2,
  ArrowRight,
  Camera as Instagram,
  MapPin,
  Clock,
  Heart,
} from "lucide-react";
import "./index.css";
import { menuCategories } from "./data/menuData";
// wa.me requires the full international number with digits only.
const WA_PHONE = "96181807784";
const DISPLAY_PHONE = "+961 81 807 784";
const heroImage =
  "https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=900&q=80";
function money(n) {
  return `$${n.toFixed(2)}`;
}
function Navbar({ count, onCart }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="nav">
      <a className="brand" href="#top">
        <span>juice</span> Bar<small>fresh • healthy • happy</small>
      </a>
      <button className="hamb" onClick={() => setOpen(!open)}>
        {open ? <X /> : <MenuIcon />}
      </button>
      <nav className={open ? "open" : ""}>
        <a href="#top">Home</a>
        <a href="#menu">Menu</a>
        <a href="#about">About Us</a>
        <a href="#contact">Contact</a>
      </nav>
      <button className="cart-btn" onClick={onCart}>
        <ShoppingBag size={19} />
        <b>{count}</b>
      </button>
    </header>
  );
}
function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-copy">
        <p className="eyebrow">YOUR DAILY DOSE OF HAPPY</p>
        <h1>
          Freshness in
          <br />
          <em>Every Sip!</em>
        </h1>
        <p>
          Freshly blended juices, colorful cocktails, and delicious fruit
          combinations made with love.
        </p>
        <a className="primary" href="#menu">
          Explore our menu <ArrowRight size={17} />
        </a>
      </div>
      <div className="hero-art">
        <div className="blob" />
        <img src={heroImage} alt="Fresh colorful juice" />
        <span className="fruit fruit-one">🍊</span>
        <span className="fruit fruit-two">🍓</span>
        <div className="stamp">
          100%
          <br />
          <small>FRESH</small>
        </div>
      </div>
    </section>
  );
}
function CategoryNav({ active, setActive }) {
  return (
    <div className="category-wrap">
      <div className="category-nav">
        <button
          className={active === "all" ? "active" : ""}
          onClick={() => setActive("all")}
        >
          All menu
        </button>
        {menuCategories.map((c) => (
          <button
            className={active === c.id ? "active" : ""}
            key={c.id}
            onClick={() => {
              setActive(c.id);
              document
                .getElementById(c.id)
                ?.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
          >
            {c.title}
          </button>
        ))}
      </div>
    </div>
  );
}
function ProductCard({ item, category, onAdd }) {
  const [choice, setChoice] = useState(item.sizes[0]);
  const [added, setAdded] = useState(false);
  const add = () => {
    onAdd(item, choice);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1100);
  };
  return (
    <article className={`product product-${category.id}`}>
      <div className="card-ornament" aria-hidden="true" />
      <div className="product-body">
        <span className="arabic">{item.arabic}</span>
        <h3>{item.name}</h3>
        {item.sizes.length > 1 ? (
          <div className="sizes">
            {item.sizes.map((s) => (
              <button
                className={choice.label === s.label ? "selected" : ""}
                key={s.label}
                onClick={() => setChoice(s)}
              >
                <span>{s.label}</span>
                <strong>{money(s.price)}</strong>
              </button>
            ))}
          </div>
        ) : (
          <div className="fixed-price">
            {money(choice.price)} <small>each</small>
          </div>
        )}
        <button className={`add ${added ? "added" : ""}`} onClick={add}>
          {added ? "Added ✓" : "Add to cart"} {!added && <Plus size={16} />}
        </button>
      </div>
    </article>
  );
}
function MenuSection({ category, onAdd }) {
  return (
    <section className="menu-section" id={category.id}>
      <div className="section-heading">
        <div>
          <p className="eyebrow">{category.kicker}</p>
          <h2>
            {category.title} <span>{category.arabicTitle}</span>
          </h2>
        </div>
        <p>{category.description}</p>
      </div>
      {category.subcategories.map((sub) => (
        <div className="subcategory" key={sub.id}>
          <h3>{sub.title}</h3>
          <div className="product-grid">
            {sub.items.map((item) => (
              <ProductCard
                key={item.id}
                item={item}
                category={category}
                onAdd={onAdd}
              />
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
function Cart({ items, onClose, onChange, onRemove }) {
  const total = items.reduce((s, i) => s + i.price * i.qty, 0);
  function checkout() {
    if (!WA_PHONE) {
      alert(
        "WhatsApp ordering will be enabled once the official juice Bar number is configured.",
      );
      return;
    }
    const lines = [
      "Hello juice Bar I would like to place an order:",
      "",
      ...items.map(
        (i, n) =>
          `${n + 1}. ${i.name}\n   Size: ${i.size}\n   Quantity: ${i.qty}\n   Price: ${money(i.price)} each\n   Total: ${money(i.price * i.qty)}`,
      ),
      `\nTotal: ${money(total)}`,
      "",
      "Please confirm my order.",
    ];
    window.open(
      `https://wa.me/${WA_PHONE}?text=${encodeURIComponent(lines.join("\n"))}`,
      "_blank",
    );
  }
  return (
    <>
      <div className="overlay" onClick={onClose} />
      <aside className="cart">
        <div className="cart-head">
          <h2>
            Your order <span>({items.reduce((s, i) => s + i.qty, 0)})</span>
          </h2>
          <button onClick={onClose}>
            <X />
          </button>
        </div>
        {!items.length ? (
          <div className="empty">
            <span>🥭</span>
            <h3>Your cart is feeling light</h3>
            <p>Add a fresh sip to get started.</p>
          </div>
        ) : (
          <div className="cart-items">
            {items.map((i) => (
              <div className="cart-item" key={i.key}>
                <div className="cart-item-mark" aria-hidden="true">✦</div>
                <div>
                  <strong>{i.arabic}</strong>
                  <p>
                    {i.name} · {i.size}
                  </p>
                  <b>{money(i.price * i.qty)}</b>
                  <div className="qty">
                    <button onClick={() => onChange(i.key, -1)}>
                      <Minus size={13} />
                    </button>
                    <span>{i.qty}</span>
                    <button onClick={() => onChange(i.key, 1)}>
                      <Plus size={13} />
                    </button>
                    <button className="delete" onClick={() => onRemove(i.key)}>
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}{" "}
        {items.length > 0 && (
          <>
            <div className="cart-total">
              <span>Total</span>
              <strong>{money(total)}</strong>
            </div>
            <button className="whatsapp" onClick={checkout}>
              Order via WhatsApp <ArrowRight size={17} />
            </button>
          </>
        )}
      </aside>
    </>
  );
}
function BottomCartBar({ count, total, onCart }) {
  if (!count) return null;
  return (
    <button className="bottom-cart" onClick={onCart} aria-label="View your cart">
      <span className="bottom-cart-icon"><ShoppingBag size={20} /></span>
      <span className="bottom-cart-summary">
        <strong>{count} {count === 1 ? "Item" : "Items"}</strong>
        <span>Total: {money(total)}</span>
      </span>
      <span className="bottom-cart-action">View Cart <ArrowRight size={16} /></span>
    </button>
  );
}
function App() {
  const [active, setActive] = useState("all");
  const [cartOpen, setCartOpen] = useState(false);
  const [items, setItems] = useState(() =>
    JSON.parse(localStorage.getItem("yalla-cart") || "[]"),
  );
  useEffect(
    () => localStorage.setItem("yalla-cart", JSON.stringify(items)),
    [items],
  );
  const add = (item, size) =>
    setItems((a) => {
      const key = `${item.id}-${size.label}`;
      const found = a.find((i) => i.key === key);
      return found
        ? a.map((i) => (i.key === key ? { ...i, qty: i.qty + 1 } : i))
        : [
            ...a,
            {
              key,
              name: item.name,
              arabic: item.arabic,
              size: size.label,
              price: size.price,
              qty: 1,
            },
          ];
    });
  const change = (key, d) =>
    setItems((a) =>
      a
        .map((i) => (i.key === key ? { ...i, qty: i.qty + d } : i))
        .filter((i) => i.qty > 0),
    );
  const filtered = useMemo(
    () =>
      active === "all"
        ? menuCategories
        : menuCategories.filter((c) => c.id === active),
    [active],
  );
  const itemCount = items.reduce((s, i) => s + i.qty, 0);
  const cartTotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  return (
    <>
      <Navbar
        count={itemCount}
        onCart={() => setCartOpen(true)}
      />
      <main>
        <Hero />
        <CategoryNav active={active} setActive={setActive} />
        <div id="menu">
          {filtered.map((c) => (
            <MenuSection key={c.id} category={c} onAdd={add} />
          ))}
        </div>
        <section className="about" id="about">
          <div>
            <p className="eyebrow">A little goodness</p>
            <h2>
              Made fresh.
              <br />
              <em>Made happy.</em>
            </h2>
          </div>
          <p>
            At juice Bar, every blend starts with bright, fresh ingredients and
            ends with a smile. From your morning juice to a shared fruit
            cocktail, we make every sip feel like summer.
          </p>
          <div className="about-note">
            <Heart size={18} fill="currentColor" /> Fresh • Healthy • Happy
          </div>
        </section>
        <section className="contact" id="contact">
          <p className="eyebrow">Come say hello</p>
          <h2>Let’s keep in touch.</h2>
          <div className="contact-grid">
            <div>
              <a href={`tel:+${WA_PHONE}`} aria-label={`Call ${DISPLAY_PHONE}`}>
                <span>
                  <b>Phone</b>
                  <small>{DISPLAY_PHONE}</small>
                </span>
              </a>
            </div>
            <div>
              <MapPin />
              <span>
                <b>Location</b>
                <small>Coming soon</small>
              </span>
            </div>
            <div>
              <Clock />
              <span>
                <b>Opening hours</b>
                <small>Coming soon</small>
              </span>
            </div>
            <div>
              <Instagram />
              <span>
                <b>Instagram</b>
                <small>@yallasip</small>
              </span>
            </div>
          </div>
        </section>
      </main>
      <footer>
        <div className="brand">
          <span>Yalla</span> sip<small>fresh • healthy • happy</small>
        </div>
        <p>Made with love, one sip at a time.</p>
      </footer>
      {cartOpen && (
        <Cart
          items={items}
          onClose={() => setCartOpen(false)}
          onChange={change}
          onRemove={(key) => setItems((a) => a.filter((i) => i.key !== key))}
        />
      )}
      <BottomCartBar count={itemCount} total={cartTotal} onCart={() => setCartOpen(true)} />
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
