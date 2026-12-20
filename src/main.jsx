import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { Camera as Instagram, Clock, Heart, MapPin } from "lucide-react";
import "./index.css";
import { menuCategories } from "./data/menuData";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import { CategoryNav, MenuSection } from "./components/Menu";
import { BottomCartBar, Cart } from "./components/Cart";
import { DISPLAY_PHONE } from "./components/constants";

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
  const change = (key, delta) =>
    setItems((a) =>
      a
        .map((i) => (i.key === key ? { ...i, qty: i.qty + delta } : i))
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
      <Navbar count={itemCount} onCart={() => setCartOpen(true)} />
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
              <a href={`tel:${DISPLAY_PHONE}`}>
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
          <span>juice</span> Bar<small>fresh • healthy • happy</small>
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
      <BottomCartBar
        count={itemCount}
        total={cartTotal}
        onCart={() => setCartOpen(true)}
      />
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
