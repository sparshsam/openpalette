# OpenPalette — Branding

> Product-specific branding for OpenPalette within the Kovina ecosystem and Open Product Family.
>
> This document describes **only** what is unique to OpenPalette. For ecosystem and family brand standards, refer to the canonical Kovina sources.

---

## Branding Hierarchy

```
KOVINA          Parent ecosystem     → kovina.org/standards/KOVINA_MANIFESTO.md
  ↓
OPEN            Product family       → kovina.org/standards/BRAND_GUIDELINES.md
  ↓
Palette         Individual product   → this document
```

OpenPalette exists at **Level 3** in this hierarchy. It inherits all Kovina ecosystem philosophy and all Open Product Family brand rules. The only asset unique to OpenPalette is its application icon and accent color.

---

## Relationship to Kovina

- Kovina is the parent ecosystem. All Kovina standards apply.
- Kovina is never displayed inside the application.
- The Kovina reference belongs in README footers, about pages, and splash screens.

---

## Relationship to the Open Product Family

- OpenPalette uses the **OPEN + Palette** lockup in its header, README, and website.
- **OPEN has no icon.** It is typography only — no symbol, no badge, no monogram.
- The application icon belongs exclusively to OpenPalette (the product), not to the Open family.

---

## Application Icon

- The icon is a paint palette motif.
- It represents **OpenPalette**, not OPEN, not Kovina.
- Never place the icon inside the typography lockup.
- Never merge the icon with the OPEN wordmark.
- The icon should always sit visually separate from the typography.
- Maintain equal padding. Keep optical balance. Do not resize disproportionately.
- Do not recolor, redraw, add gradients, shadows, containers, or outlines.

**Master files:**
- Light: `assets/icons/openpalette-icon-light.png` (1024×1024)
- Dark: `assets/icons/openpalette-icon-dark.png` (1024×1024)
- Header: `public/icons/openpalette-icon-header.png` (48×48, transparent background)
- Full-resolution transparent: `public/icons/openpalette-icon-transparent.png` (1024×1024)

**Platform-generated assets:** See `assets/icons/` and `GeneratedAssets/`.

---

## Typography Hierarchy

| Role | Font | Weight | Tracking | Case |
|------|------|--------|----------|------|
| OPEN (family) | Geist (Inter-equivalent) | Bold (700) | 0.06em | Uppercase |
| Palette (product) | Geist (Inter-equivalent) | Medium (500) | 0em | Title Case |

OPEN is intentionally quieter than the product name — it reads as a category label, not part of the product name.

---

## Lockup: OPEN + Palette

### Desktop (primary)

```
[icon]  OPEN
        Palette
```

- Icon on the left, text stacked on the right.
- Gap between icon and wordmark: tight (equivalent to `gap-1.5`).
- OPEN and Palette share a single `<Link>` in navigation headers.

### Mobile

Same layout, proportionally scaled. Header icon at 28px (`size-7`), text at `text-[10px]` / `text-sm`.

### Implementation

The lockup is rendered in `src/components/header.tsx`:

```tsx
<Link href={...} className="flex items-center gap-1.5 group shrink-0">
  <img src="/icons/openpalette-icon-header.png" alt="" className="size-7 sm:size-8 rounded-lg shrink-0" />
  <div className="flex flex-col leading-tight">
    <span className="text-[10px] font-bold tracking-[0.06em] uppercase text-[var(--text-muted)] opacity-50">OPEN</span>
    <span className="text-sm font-medium text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors -mt-0.5">Palette</span>
  </div>
</Link>
```

### Where the lockup is used

- **Header** — primary location. Links to `/` on landing, `/studio` inside the app.
- **README** — see repo root README.
- **About page** — textual reference, no lockup image needed.
- **Splash screen / PWA** — uses the application icon with "OpenPalette" as the short name.
- **GitHub** — the repository name is `openpalette`; the description references "local-first color studio for designers and developers."

---

## Color Usage

| Token | Light Mode | Dark Mode | Usage |
|-------|-----------|-----------|-------|
| Accent | `#ff66c4` | `#ff85d0` | Interactive elements, CTAs |
| Background | `#f9f9f9` | `#0f0f0f` | Page background |
| Text primary | `#111111` | `#f5f5f5` | Headings, Palette wordmark |
| Text muted | `#888888` | `#777777` | OPEN wordmark, metadata |

The accent color is OpenPalette-specific. It distinguishes OpenPalette from other Open family applications (e.g. OpenSprout uses `#099019`).

---

## Branding Rules

1. OPEN never receives an icon, symbol, badge, or monogram.
2. The application icon belongs only to OpenPalette — it is not the Open family mark.
3. Do not merge the icon into the typography.
4. Do not create a combined logo mark.
5. Preserve the stacked lockup layout — OPEN above Palette.
6. Never collapse the lockup to a single line except at extremely narrow widths.
7. Use the header component as the canonical lockup implementation.
8. Reuse this branding system for future Open applications by changing only: icon, product name, and accent color.

---

## References

- [Kovina Manifesto](https://github.com/sparshsam/kovina/standards/KOVINA_MANIFESTO.md) — ecosystem philosophy
- [Kovina Brand Guidelines](https://github.com/sparshsam/kovina/standards/BRAND_GUIDELINES.md) — parent brand rules
- [Open Product Family Brand Guidelines](https://github.com/sparshsam/kovina/assets/branding/open/BRAND_GUIDELINES.md) — family brand rules
- [Kovina Design Playbook](https://github.com/sparshsam/kovina/standards/DESIGN_PLAYBOOK.md) — design conventions
- [Kovina Product Architecture Playbook](https://github.com/sparshsam/kovina/standards/PRODUCT_ARCHITECTURE_PLAYBOOK.md) — product architecture standards
