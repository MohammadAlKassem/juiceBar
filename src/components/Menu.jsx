import { useState } from "react";
import { Plus } from "lucide-react";
import { menuCategories } from "../data/menuData";
import { money } from "./constants";

export function CategoryNav({ active, setActive }) {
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
            key={c.id}
            className={active === c.id ? "active" : ""}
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
      <div className="product-image-frame">
        {item.image && <img className="product-image" src={item.image} alt={item.name} loading="lazy" />}
      </div>
      <div className="card-ornament" aria-hidden="true" />
      <div className="product-info">
        <span className="arabic">{item.arabic}</span>
        <h3>{item.name}</h3>
      </div>
      <div className="product-controls">
        {item.sizes.length > 1 ? (
          <div className="sizes">
            {item.sizes.map((s) => (
              <button
                key={s.label}
                className={choice.label === s.label ? "selected" : ""}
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

export function MenuSection({ category, onAdd }) {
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
