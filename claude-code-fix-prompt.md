# Claude Code Prompt: Make the Antigravity TSX Site Match the Reference

> Paste **Prompt 1** into the Claude Code panel in **Plan mode**. Review the plan it returns, approve it, then paste **Prompt 2**. Use **Prompt 3** whenever you spot a difference yourself.

---

## Prompt 1: Audit and plan (no edits yet)

Read `CLAUDE.md`, then `reference/reference-index.html` and `reference/antigravity-tsx-conversion-prompt.md`. This folder already contains a TSX version of the site that Antigravity built, and it has mistakes. Don't change any files yet.

1. Tell me the framework (Vite + React or Next.js), the entry page, how styles are loaded, and whether Tailwind is installed.
2. Map each section of the reference (in page order: Nav, Hero, Codes marquee, Statement, Stats band, Services stacking cards, Specialties, Process, Dashboard, Coding demo, Coverage rail, Why choose, Compliance with the animated shield, Engagement, Locations, FAQ, Contact, Footer) to the TSX component that renders it. List any section that is missing, extra, or in the wrong order.
3. For each section, compare the TSX against the reference and list every difference you find:
   - text or number changes
   - missing or renamed classes or ids or `data-*` attributes
   - CSS that was rewritten or converted to Tailwind instead of copied verbatim
   - SVG attributes not camelCased
   - animation logic that differs from the reference script, or is missing (parallax, word scrub, count-up with 98.5 decimals, stacking cards, outlined words, sticky process, dashboard tilt, coding demo, horizontal coverage rail, shield orbits and ticker, clocks)
   - effects that are missing cleanup or StrictMode-safe setup
   - anything that breaks `position: sticky` (an ancestor with `overflow: hidden` or `transform`)
   - the wave SVGs not being full width
   - any leftover AI/ML, Medical Writing, software wording, or wrong EHR names
4. Then give me a numbered fix plan, section by section, naming the files you'll change. Recommend whether it's faster to **fix** the existing components or to **regenerate** a section from the reference, per section.

## Prompt 2: Execute the plan

The plan is approved. Work through it **one section at a time, in page order**.

For each section:
- Make the markup match the reference exactly, following the conversion rules in `reference/antigravity-tsx-conversion-prompt.md`.
- Make sure `src/styles/site.css` is the verbatim reference CSS and loads after any Tailwind base styles.
- Port or fix that section's behavior using the exact formulas from the reference `<script>`.
- Run the dev server, check that section against `reference/reference-index.html` at 1440px and 390px wide, and tell me what you verified before moving on.

When every section is done:
- Run `npm run build` and fix any TypeScript errors.
- Make sure the browser console has no errors or warnings.
- Check that with reduced motion turned on, all content is visible and static.
- Search the code for `AI`, `ML`, `writing`, `Cerner`, `athena`, `Meditech`, `NextGen`, `ONE.NET` and `.NET` (in the logo) and confirm none appear in visible text.
- Give me a summary of the files changed and anything you could not match.

## Prompt 3: Targeted fix (use with a screenshot)

[Attach a screenshot of the problem.] In the **[section name]** section, the TSX site looks or behaves like the screenshot, but the reference `reference/reference-index.html` shows **[describe what it should look like]**. Find the cause by comparing that section's TSX, CSS and hook logic against the reference, fix only that, and verify it in the dev server at 1440px and 390px.
