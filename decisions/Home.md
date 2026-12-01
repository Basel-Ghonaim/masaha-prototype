# Home

Page: `prototype/Home.html` · screen 1 of [SCREENS.md](../SCREENS.md)

## Variants

### `opening` — «الافتتاحية» / Opening (2026-11-30)
- **What it changes:** the opening only. The title and its line stand on the brand surface, the full
  width under the header, in `neutral-50`; the search is a card across the page's column, over the
  surface's lower edge (half of it on each side). The spacing around it is production's (`gap-10`,
  `py-10`), and so are its words («قطاع غزة»), where the original differs. The search's button is the
  berry main action in light and the ink's light button in dark (ADR 0022, revised).
- **Why the search is in a card:** masaha's
  [ADR 0022](https://github.com/Basel-Ghonaim/masaha/blob/main/docs/architecture/decisions/0022-the-berry-on-the-main-action.md)
  (point 4) keeps a brand surface from behind a form's fields, and the berry button on the berry
  gradient measures 1.00 to 2.47 : 1 in light, so its shape would disappear.
- **Proposed against masaha's design system:**
  - a role for the text on the brand surface (`neutral-50` in both themes). Read from the pixels under
    the title and the line, at 1440, 768 and 390, Arabic and English: 6.05 : 1 at worst in light, 10.88
    in dark;
  - foundation §5's "a brand surface carries no text and no control" becomes: text in its own role
    only; still no control and no form field. The gradient, its stops and its angle are the role
    `brand-surface` as built (masaha #164).
- **Kept:** everything below the search, the header, the footer and the page's states.
- **Where «مفتوحة الآن» starts** (the owner's ceilings: 400 px at 1440, 460 at 390): 343 / 340 at 1440 (Arabic /
  English), 384 / 414 at 390; 343 / 401 at 768, where the English title takes two lines.

## The owner's choice

- 2026-11-30 — **option A, then A2**, chosen from pictures drawn over the real page: the title and the
  line on the surface, the search card across the whole column. Not chosen: a decorative band alone
  above today's opening (B), and the search card at two thirds of the column (A).
- 2026-11-30 — the owner asked for the variant here before production (ADR 0020), and **approved
  `opening`**. It is built in masaha next.
- Promoted into the original: not yet.
- Built in masaha: [#165](https://github.com/Basel-Ghonaim/masaha/pull/165), 2026-12-01.
