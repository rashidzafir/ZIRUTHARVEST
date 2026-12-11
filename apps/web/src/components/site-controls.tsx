"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Script from "next/script";
import { useStore } from "./store/store";
import { Dialog } from "./dialog";

const navigation = [
  ["Shop", "#shop"],
  ["Our story", "#story"],
  ["Wholesale", "#journey"],
  ["Contact", "#contact"],
];

export function Header({ brand }: { brand: ReactNode }) {
  const { cart, open } = useStore();
  const [menuOpen, setMenuOpen] = useState(false);
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const header = ref.current;
    if (!header) return;
    const observer = new ResizeObserver(() =>
      document.documentElement.style.setProperty(
        "--site-header-height",
        `${Math.ceil(header.getBoundingClientRect().height)}px`,
      ),
    );
    observer.observe(header);
    return () => observer.disconnect();
  }, []);
  return (
    <>
      <div className="ribbon">
        Direct from Bihar · Order on Amazon, Flipkart or Meesho
      </div>
      <header className="site" ref={ref}>
        <div className="wrap bar">
          {brand}
          <button
            className="theme mobile-menu"
            type="button"
            aria-controls="main-nav"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            Menu
          </button>
          <nav
            id="main-nav"
            aria-label="Main"
            className={menuOpen ? undefined : "mobile-closed"}
          >
            {navigation.map(([label, href]) => (
              <a key={href} href={href} onClick={() => setMenuOpen(false)}>
                {label}
              </a>
            ))}
          </nav>
          <div
            className="header-actions"
            role="group"
            aria-label="Shopping and account"
          >
            <button
              className="theme"
              type="button"
              aria-label="Switch colour theme"
              onClick={() => {
                const root = document.documentElement;
                const dark =
                  root.dataset.theme === "dark" ||
                  (!root.dataset.theme &&
                    matchMedia("(prefers-color-scheme: dark)").matches);
                root.dataset.theme = dark ? "light" : "dark";
                try {
                  localStorage.setItem(
                    "zirut-theme",
                    JSON.stringify(root.dataset.theme),
                  );
                } catch {}
              }}
            >
              Theme
            </button>
            <button
              className="theme header-icon-button"
              type="button"
              aria-haspopup="dialog"
              onClick={() => open({ kind: "cart" })}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M3 3h2l2.4 12h11.2l2-8H6M8 15l-1 3h12" />
                <circle cx="9" cy="21" r="1" />
                <circle cx="18" cy="21" r="1" />
              </svg>
              <span>
                Cart ({cart.reduce((sum, item) => sum + item.quantity, 0)})
              </span>
            </button>
            <button
              className="theme header-icon-button"
              type="button"
              aria-haspopup="dialog"
              onClick={() => open({ kind: "account" })}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="8" r="4" />
                <path d="M4 21v-2a8 8 0 0 1 16 0v2" />
              </svg>
              <span>Account</span>
            </button>
          </div>
        </div>
      </header>
      <div className="band" aria-hidden="true">
        <svg>
          <rect width="100%" height="100%" fill="url(#border)" />
        </svg>
      </div>
    </>
  );
}

export function CopyButton({ value }: { value: string }) {
  const [label, setLabel] = useState("Copy");
  return (
    <button
      className="copy"
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          setLabel("Copied");
        } catch {
          setLabel("Copy unavailable");
        }
      }}
    >
      {label}
    </button>
  );
}

export function SitemapButton() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        className="theme"
        style={{ color: "inherit" }}
        type="button"
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
      >
        Sitemap
      </button>
      {open && (
        <Dialog
          id="sitemap-dialog"
          title="Sitemap"
          onClose={() => setOpen(false)}
        >
          <ul className="sitemap-list">
            {[
              ["Home", "#top"],
              ...navigation,
              ["Build a combo", "#combo"],
              ["Why makhana", "#why"],
              ["Instagram", "#instagram"],
              ["Why Zirut Harvest", "#choose-zirut"],
            ].map(([label, href]) => (
              <li key={href}>
                <a href={href} onClick={() => setOpen(false)}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </Dialog>
      )}
    </>
  );
}

export function InstagramEmbed() {
  return (
    <Script src="https://www.instagram.com/embed.js" strategy="lazyOnload" />
  );
}
