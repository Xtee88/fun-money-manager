# Bless De Leon landing page: Elementor build guide

Audience: financial advisors in the Philippines (life insurance, VUL, HMO, pre-need,
unit managers, agency leaders). Main offer: the GoHighLevel funnel system.
Main CTA everywhere: **Book a Free Strategy Call**. No pricing on the page.

Files in this folder:

| File | What it is |
| --- | --- |
| `index.html` | Full page markup and final copy. Use it as the source for every section. |
| `css/styles.css` | All styles. Paste into Elementor once. |
| `js/main.js` | All interactions. Paste into Elementor once. |
| `assets/` | Logo mark (transparent PNG), horizontal logo, portrait, cropped BIR badge. |

---

## 1. One-time setup

1. **Fonts** (Site Settings > Global Fonts, or Elementor > Custom Fonts):
   - Display / headings: **Saira**, weight 700 to 800
   - Body: **Figtree**, 400 / 600 / 700
   - Labels and small data: **JetBrains Mono**, 500
2. **Global colors** (Site Settings > Global Colors):
   | Name | Hex |
   | --- | --- |
   | Ink (page background) | `#0A0A0B` |
   | Charcoal (alt sections, cards) | `#141416` |
   | Line (borders) | `#2A2A2E` |
   | Bone (text) | `#F5F2EE` |
   | Muted (body text) | `#A7A29C` |
   | Flame (brand orange) | `#FF5B0A` |
   | Go (success green, use sparingly) | `#3DDC97` |
3. **Custom CSS**: paste all of `css/styles.css` into Site Settings > Custom CSS
   (Elementor Pro) or Appearance > Customize > Additional CSS.
4. **Custom JS**: Elementor > Custom Code > Add New, location **Body End**, and paste
   `js/main.js` wrapped in `<script> ... </script>`. Without Pro, put it in an HTML
   widget at the very bottom of the page.
5. **Page settings**: Page Layout = Elementor Canvas (or Full Width), background Ink.
   Set Site Settings > Layout > Content Width to 1200px.

## 2. The fastest build: HTML widget per section

The interactive parts (hero pipeline board, the 5-step system, FAQ) depend on exact
markup. The quickest reliable route:

1. Add a full-width Container per section.
2. Drop an **HTML widget** in it and paste that section's markup from `index.html`
   (each section is marked with a `<!-- ============ NAME ============ -->` comment).
3. Replace `assets/...` image paths with your WordPress Media Library URLs.

You can still build the simpler sections (Problem, Services, Process, About, Testimonials)
natively with Elementor widgets if you want to edit text visually. Add the class names
below in **Advanced > CSS Classes** so they pick up the same styling and animations.

| Section | Section ID (Advanced > CSS ID) | Key classes |
| --- | --- | --- |
| Header | none | `bd-nav` (make it sticky in Motion Effects or keep the HTML version) |
| Hero | `top` | `bd-hero`; HTML widget for the pipeline board |
| Who it's for marquee | none | HTML widget (`bd-marquee`) |
| Problem | `problem` | Container `bd-section`, cards `bd-card bd-reveal` |
| The System | `system` | `bd-section bd-section--alt`, HTML widget for the tabs |
| Services | `services` | Main card `bd-card bd-feature`, side cards `bd-card bd-mini` |
| PH market fit | `why` | `bd-section bd-section--alt` |
| Process | `process` | `bd-section` |
| About + BIR badge | `about` | `bd-section bd-section--alt` |
| Testimonials | `results` | `bd-section` |
| FAQ | `faq` | HTML widget (or Elementor Accordion styled to match) |
| Final CTA / booking | `book` | `bd-section`, inner box `bd-final` |
| Footer | none | `bd-footer` |

Any element with `bd-reveal` fades up on scroll. Any button with
`bd-btn bd-btn--primary bd-btn--magnetic` gets the orange style, shine sweep,
and magnetic hover.

## 3. Wire up the booking

- Every CTA points to `#book`. Either:
  - **Option A (recommended):** embed your GHL calendar in the final section. Add an
    HTML widget inside `bd-final` with the GHL calendar embed code (Calendars >
    Share > Embed). Prospects book without leaving the page.
  - **Option B:** change every `href="#book"` to your GHL calendar link.
- Add a Facebook Pixel / Meta Conversions event on the GHL booking confirmation page
  so you can track booked calls from ads.

## 4. Before going live

- [ ] Replace the 3 testimonial placeholders with real quotes (name, role, city, and
      permission). Screenshots of Messenger praise work well too. Do not launch with the
      placeholders.
- [ ] Read the About copy and adjust any detail that does not match your story.
- [ ] The hero board and system mockups use sample numbers and are labeled as such.
      Swap in real (anonymized) client results once you have them.
- [ ] Add Privacy Policy and Terms pages and link them in the footer.
- [ ] Consider updating the logo tagline from "Web Design Services" to match the new
      positioning, for example "Funnels for Financial Advisors".
- [ ] Check the page on a real phone: the sticky "Book a Free Strategy Call" bar appears
      after the hero on mobile only.
- [ ] Image sizes: upload the portrait at about 760px wide and compress (WebP).

## 5. Copy rules used

- No em dashes or en dashes anywhere.
- No prices. Pricing is always "custom proposal after the call".
- Service businesses are mentioned once, as a small line under Services.
- One CTA everywhere: book the strategy call.
