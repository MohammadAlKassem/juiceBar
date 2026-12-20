import { useState } from "react";
import { ShoppingBag, Menu as MenuIcon, X } from "lucide-react";

export default function Navbar({ count, onCart }) {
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
        {[
          ["Home", "#top"],
          ["Menu", "#menu"],
          ["About Us", "#about"],
          ["Contact", "#contact"],
        ].map(([label, href]) => (
          <a key={href} href={href}>
            {label}
          </a>
        ))}
      </nav>
      <button className="cart-btn" onClick={onCart}>
        <ShoppingBag size={19} />
        <b>{count}</b>
      </button>
    </header>
  );
}
