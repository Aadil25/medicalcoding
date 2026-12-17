# Antigravity (Gemini) Prompt: Rebuild the Site in TSX Exactly Like the Reference HTML

## Before you paste the prompt
1. In your Antigravity project, create a folder **`reference/`** at the project root and put **`reference-index.html`** in it. This is the approved design.
2. Put **`doctor-male.jpg`** and **`doctor-female.jpg`** in **`public/images/`**.
3. Put **`logo-mark.svg`** in **`public/images/`**, or in `src/assets/` if you import SVGs as components.
4. Open `reference/reference-index.html` in your browser once, so you can compare it with the build side by side.
5. Paste everything below the line into the Antigravity agent chat.

---

## PROMPT

You are a senior React + TypeScript engineer. Your job is a **faithful 1:1 port**, not a redesign.

The file **`reference/reference-index.html`** is the approved, client-signed-off design of the **Crystal Clear One.net LLC** medical coding website. It is one self-contained HTML file with an inline `<style>` and an inline `<script>`. Rebuild it in this project's existing TSX setup so the result **looks and behaves exactly the same**, pixel for pixel and animation for animation.

### Golden rules (read before writing any code)
1. **Do not redesign, "improve", rename, re-word or re-order anything.** Every text string, class name, color, font, size, spacing, radius, shadow, breakpoint, animation timing and section order must match the reference exactly. If something looks odd, copy it anyway.
2. **Do not convert the CSS to Tailwind and do not rewrite it.** Copy the entire contents of the reference `<style>` block **verbatim** into `src/styles/site.css` and import it once globally (in `main.tsx`/`App.tsx` for Vite, or in `app/layout.tsx` for Next.js). Keep the original class names on the JSX elements. If Tailwind is installed, make sure its preflight/base layer does not override these styles: import `site.css` **after** Tailwind, or disable preflight.
3. **Do not swap the animation code for GSAP, Framer Motion or a library** unless I ask. Port the reference `<script>` logic into React hooks with the same math, speeds, thresholds and timings.
4. **Keep the Google Fonts link exactly as in the reference** (Plus Jakarta Sans, Instrument Serif, IBM Plex Mono). Add the same `<link rel="preconnect">` and stylesheet `<link>` tags to `index.html` (Vite) or to the `<head>` in `app/layout.tsx` (Next.js). Do not substitute other fonts.
5. Work **section by section**, comparing each one with the reference in the browser before moving on.

### Step 1: Detect the project setup
Tell me first whether this project is **Vite + React** or **Next.js (App Router or Pages)**, and which file is the entry page. Then follow the matching notes:
- **Next.js:** every component that uses `window`, `document`, `requestAnimationFrame`, `IntersectionObserver`, canvas or event listeners must start with `'use client'`. Never touch `window` during render; only inside `useEffect`. Use plain `<img>` (not `next/image`) for the two doctor photos so the CSS sizing stays identical.
- **Vite:** components are client-side already. Still run all DOM work inside `useEffect`.

### Step 2: Global styles and head
- Copy the reference `<style>` contents verbatim into `src/styles/site.css`, including the `:root` tokens, every `@media` block, every `@keyframes` and the `prefers-reduced-motion` block.
- Page `<title>`: `Crystal Clear One.net LLC`. Copy the meta description from the reference.
- `<body>` must get no extra classes, margins or backgrounds from the framework.

### Step 3: Component structure
Create these components in `src/components/` and render them in this exact order on the home page. Each one contains the exact markup of the matching block in the reference:

| Component | Reference block |
|---|---|
| `ProgressBar` | `<div class="progress" id="progress">` |
| `LogoDefs` | the hidden `<svg width="0" height="0">` containing `<defs>` and `<symbol id="cc1">`; render it once at the top of the page |
| `Nav` | `<header class="nav" id="nav">` (logo text is **CRYSTAL CLEAR / 1.LLC**) |
| `Hero` | `<section class="hero" id="hero">`, including the particles canvas, the collage, the glass cards, the mini ECG canvas and the 3 wave SVGs |
| `CodesMarquee` | `<div class="codes-band">` |
| `Statement` | `<section class="statement">` |
| `StatsBand` | `<section class="stats-band">` |
| `Services` | `<section class="sec services" id="services">` (6 stacking cards) |
| `Specialties` | `<section class="band" id="specialties">` |
| `Process` | `<section class="sec process" id="process">` |
| `Dashboard` | `<section class="dash-sec" id="reporting">` |
| `CodingDemo` | `<section class="sec demo" id="demo">` |
| `CoverageRail` | `<section class="rail" id="coverage">` |
| `WhyChoose` | `<section class="sec" id="why">` |
| `Compliance` | `<section class="sec comp" id="compliance">`, including the animated security shield |
| `Engagement` | `<section class="sec" id="engage">` |
| `Locations` | `<section class="globe">` |
| `Faq` | `<section class="sec" id="faq">` |
| `Contact` | `<section class="contact" id="contact">`, including the 3-layer bottom waves |
| `Footer` | `<footer>` |

Put all copy in `src/content/siteContent.ts` only if it does not change the output. Otherwise keep the text inline, exactly as in the reference.

### Step 4: HTML → JSX conversion rules (no exceptions)
- `class` → `className`; `for` → `htmlFor`; `tabindex` → `tabIndex`; `autocomplete` → `autoComplete`; `novalidate` → `noValidate`.
- Inline `style="a:b;c:d"` → `style={{ a: 'b', c: 'd' }}`, with camelCased property names and identical values. For example, `style="top:6%;left:-8%"` becomes `style={{ top: '6%', left: '-8%' }}`.
- **SVG attributes go to camelCase**: `stroke-width` → `strokeWidth`, `stroke-linecap` → `strokeLinecap`, `stroke-linejoin` → `strokeLinejoin`, `stroke-dasharray` → `strokeDasharray`, `stroke-dashoffset` → `strokeDashoffset`, `stop-color` → `stopColor`, `stop-opacity` → `stopOpacity`, `preserveAspectRatio` and `viewBox` stay as they are, `pathLength` stays.
- `<use href="#cc1"/>` stays `<use href="#cc1" />`. The symbol from `LogoDefs` must be in the DOM on every page.
- Keep **all `id` and `data-*` attributes** (`data-speed`, `data-mouse`, `data-par`, `data-x`, `data-count`, `data-dec`, `data-d`, `data-n`, `data-name`, `data-s`), because the animation logic depends on them.
- Close void elements (`<input />`, `<img />`, `<br />`).
- HTML entities: `&amp;` → `&`, `&lt;` → `{'<'}`, `×` and `·` stay as characters.
- The SVG `<animate>` inside the locations link-line stays as JSX `<animate attributeName="stroke-dashoffset" from="0" to="-48" dur="2s" repeatCount="indefinite" />`.
- `<details>`/`<summary>` stay native elements. Don't replace them with a custom accordion.
- **Images:** the reference uses `src="/images/doctor-male.jpg"` (arch photo) and `src="/images/doctor-female.jpg"` (round photo). Keep `alt=""`, because they are decorative.

### Step 5: Port the JavaScript (most important; this is where earlier builds went wrong)
Create `src/hooks/` with these hooks. Each one runs inside `useEffect` with an empty dependency array, uses the **same numbers as the reference script**, and **cleans up** on unmount (`cancelAnimationFrame`, `observer.disconnect()`, `removeEventListener`, `clearInterval`/`clearTimeout`). Guard against React StrictMode double-mounting: cleanup must leave nothing running twice.

1. **`useRevealOnScroll`**: on mount, add class `js` to `document.documentElement` (only if IntersectionObserver exists and reduced motion is off). Observe every `.rv, .rv-l, .rv-s` element with threshold `0.12` and rootMargin `0px 0px -6% 0px`. Add class `in` once, then unobserve. **The CSS only hides these elements when `<html>` has the `js` class.** If you add `js` without running the observer, the content disappears. That was a bug in the earlier build.
2. **`useCountUp`**: for each `[data-count]`, set the text to `0`, and when 60% visible, animate to the target over 1800ms with ease-out-cubic `1-(1-k)^3`. Use `toFixed(data-dec || 0)`, so **98.5 shows one decimal**. Alternatively, implement it as a `<CountUp to={98.5} decimals={1} />` component with the same behavior.
3. **`useScrollEngine`**: one `requestAnimationFrame` loop that, every frame, does all of the following (copy the formulas from the reference `frame()` function exactly):
   - Progress bar: `scaleX(scrollY / (scrollHeight - innerHeight))`.
   - Nav: toggle class `scrolled` when `scrollY > 40`.
   - Mouse smoothing: `mx += (tmx - mx) * 0.08` (same for y), where `tmx`/`tmy` come from mousemove as `clientX/innerWidth - 0.5`.
   - **Parallax** for every `[data-speed]`: skip it if off-screen by more than 200px. Use `c = scrollY` when the element has `data-par="wave"` or is inside `.hero`, otherwise `c = rect.top + rect.height/2 - innerHeight/2`. Then `transform = translate3d(m*mx px, (c*speed + m*my) px, 0)`, where `m = data-mouse || 0`.
   - **Outlined words** `[data-x]`: `translate3d(data-x * -c * 0.35 px, 0, 0)` using the parent's center offset.
   - **Statement word scrub**: `sp = clamp((innerHeight*0.85 - rect.top) / (rect.height + innerHeight*0.35), 0, 1)`; `lit = floor(sp * words * 1.05)`; words with index `< lit` get class `on`.
   - **Stacking service cards** (only when width > 900): for each card except the last, `k = clamp(1 - (next.top - card.top)/card.height, 0, 1)`; `transform: scale(1 - k*0.06)`; `filter: brightness(1 - k*0.12)`.
   - **3D dashboard**: `dp = clamp((innerHeight - rect.top)/(innerHeight*0.85), 0, 1)`; set CSS variables `--rx: (24 - 24*dp)deg` and `--sc: (0.88 + 0.12*dp)` on `#dash`.
   - **Process**: `p = clamp((innerHeight*0.5 - rect.top)/(rect.height - innerHeight*0.4), 0, 1)`, set as `--p` on the section. The active step is the last `.step` whose top is `< innerHeight*0.55`. Update the `active` class, the "Step X of 5 · name" text and the big number `0X`.
   - **Coverage horizontal rail** (only when width > 900 and reduced motion is off): `rp = clamp(-pinRect.top / (pin.offsetHeight - innerHeight), 0, 1)`; translate `#track` by `-rp * max(0, track.scrollWidth - innerWidth + 80)` px; set `--rp` on the pin.
   - When reduced motion is on, skip the parallax, scrub, stacking and tilt effects and give all statement words the `on` class.
   - Prefer refs over `document.querySelector` where practical. Selectors are acceptable inside this one hook as long as the same IDs and classes exist.
4. **`useParticles(canvasRef)`**: the hero network canvas. Use devicePixelRatio capped at 2 and particle count `round(W*H/20000)`, with the same speeds, radius, 140px link distance and colors. Resize on window resize.
5. **`useMiniEcg(canvasRef)`**: the 150×40 ECG with the same `beat()` waveform, 1.2px per frame and color `#7FE3DE`.
6. **`useCodingDemo`**: when the board is 35% visible, run steps 1–6, 900ms apart. Each step toggles `on` on `.hl[data-s<=n]` and `.ci[data-s<=n]`. Status and footer text are exactly as in the reference ("Coder reviewing… X%" → "Coding complete"; "coding in progress" → "1 provider query · ready for QA audit"). The Replay button restarts it. Keep the step state in React (`useState`) and derive the classes from it.
7. **`useSecurityShield`**: port the shield block exactly. Canvas orbits: 2 dashed ellipses `{rx:.47, ry:.17, rot:-.32, dir:1, sp:.00035}` and `{rx:.43, ry:.14, rot:.42, dir:-1, sp:.00045}`. There are 26 inward-spiraling packets that become teal squares below radius 0.3 and respawn below 0.2. The 5 badges are placed with plan `[[0,0],[0,2.1],[0,4.2],[1,1],[1,4.1]]`, scaled `0.82 + 0.22*(z+1)/2`, given z-index 6 or 4, opacity 1 or 0.6, and class `lit` when `z > 0.8`. The status text rotates every 2400ms with a 300ms fade.
8. **`useClocks`**: US Eastern (`America/New_York`) and India (`Asia/Kolkata`) times with `Intl.DateTimeFormat('en-US', {hour:'2-digit', minute:'2-digit', hour12:true})`, updated every 30s. Keep them in React state.
9. **Statement words:** do **not** use `innerHTML`. Split the sentence in TSX. Words wrapped in `*` in the reference ("same", "story", "care", "clear") get class `w hl`; the others get class `w`.
10. **Mobile menu:** use React state for the `open` class and `aria-expanded`, and close the menu when a link is clicked.
11. **Contact form:** use `onSubmit` with `preventDefault()`, validate with `form.checkValidity()`, and show the same messages in `<p className="fnote">`. Error color `#B53B30`. On success show "Thank you, {firstName}. This demo form is not connected yet, so nothing was sent. Please email info@crystalclearone.net." **Never** claim the form was sent.

### Step 6: Common mistakes to avoid (the earlier build made several of these)
- Shortening, paraphrasing or "polishing" the copy, or changing numbers (accuracy must be **98.5%**, initial denial rate **1.8%**, **E/M 2027**, **24×7**).
- Re-adding removed content: there must be **no AI/ML section, no Medical Writing section, no software/engineering wording**.
- EHR names other than **IMS, eClinicalWorks, Epic, Allscripts, MD Office Manager, Practice Fusion**.
- Logo text must be **CRYSTAL CLEAR** over **1.LLC**.
- Wave SVGs must keep `max-width: none` and full width (`left:0; width:100%`). Otherwise a navy gap appears on the right of the hero and contact sections.
- Sticky sections break if any ancestor has `overflow: hidden` or `transform`. Don't wrap sections in extra `div`s with those styles; keep `main` and the layout wrappers plain.
- Running the animation loops twice (StrictMode), or not cleaning them up, which makes motion jittery or double speed.
- Applying `transform` with both CSS keyframes and JS on the same element. The reference avoids this; keep the same element structure.
- Changing the canvas size attributes, or forgetting the devicePixelRatio scaling, which makes the canvases blurry.

### Step 7: Verify before you say you're done
1. Run the dev server and open it next to `reference/reference-index.html`.
2. Compare at **1440×900, 1024×768, 768×1024 and 390×844**, scrolling top to bottom. List any visual difference you find and fix it.
3. Confirm each item works: the hero parallax and mouse movement, the waves reaching both edges, the marquee, the word scrub, the decimal count-up, the stacking cards, the sliding outlined words, the sticky process with its big number, the dashboard tilt, the coding demo plus Replay, the pinned coverage rail, the shield orbits and status ticker, the live clocks, the FAQ, the form messages and the mobile menu.
4. Turn on "reduce motion" in the OS and confirm that all content is visible and static.
5. There must be no console errors or warnings (hydration, key or unknown-prop warnings), and `npm run build` must pass with no TypeScript errors.
6. Report back with the list of files created or changed, and any place where you could not match the reference.
