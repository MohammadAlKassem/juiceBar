import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { money, WA_PHONE } from "./constants";

export function Cart({ items, onClose, onChange, onRemove }) {
  const total = items.reduce((s, i) => s + i.price * i.qty, 0);
  const checkout = () => {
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
  };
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
                <div className="cart-item-mark">✦</div>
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
        )}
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

export function BottomCartBar({ count, total, onCart }) {
  if (!count) return null;
  return (
    <button className="bottom-cart" onClick={onCart}>
      <span className="bottom-cart-icon">
        <ShoppingBag size={20} />
      </span>
      <span className="bottom-cart-summary">
        <strong>
          {count} {count === 1 ? "Item" : "Items"}
        </strong>
        <span>Total: {money(total)}</span>
      </span>
      <span className="bottom-cart-action">
        View Cart <ArrowRight size={16} />
      </span>
    </button>
  );
}
