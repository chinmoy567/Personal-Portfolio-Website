"use client";

import { useState } from "react";

type Item = { id: string; label: string };

export function MobileMenu({ items }: { items: Item[] }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((o) => !o)}
        className="rounded-lg px-3 py-2 text-sm text-mint/80 transition-colors duration-200 hover:text-mint"
      >
        {open ? "Close" : "Menu"}
      </button>
      {open && (
        <ul
          id="mobile-menu"
          className="absolute inset-x-0 top-full border-b border-mint/10 bg-ink px-6 py-2"
        >
          {items.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                onClick={() => setOpen(false)}
                className="block py-3 text-mint/80 transition-colors duration-200 hover:text-mint"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
