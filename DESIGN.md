# Hyper Kitten Design System

> Category: Themed & Unique
> Warm paper, pixel lettering and pressable hardware for a small nonprofit that helps other nonprofits with websites and tech.

Use these rules for the Hyper Kitten website and for marketing pieces. They grew out of the finished website. Open `index.html` to see everything live. `tokens.css` holds every value, `components.css` holds the web components, and `marketing.css` with `templates/` covers print, social, slides and email. If this document and `tokens.css` disagree on a value, `tokens.css` wins.

## 1. Brand and audience

Hyper Kitten is a small nonprofit helping other nonprofits build better websites and solve everyday tech problems. Readers are nonprofit staff and volunteers, and many aren't technical.

The look takes after Teenage Engineering hardware: solid cases, lit edges, pixel readouts and orange accents. It should feel like a friendly, well-made gadget.

1. **Make it feel pressable.** Clickable things are raised and go down when pressed. Other things stay flat.
2. **Save the orange.** A little on each screen is enough.
3. **Put the play in the details.** The kitten, pixels and console bring the fun. Instructions, forms and navigation stay plain.

## 2. Logo

| File | Use |
|---|---|
| `assets/wordmark-light.png` | Light backgrounds on web pages. Use the `.svg` version for print and large sizes |
| `assets/wordmark-dark.png` | Dark backgrounds, including every footer. Use the `.svg` version for print and large sizes |
| `assets/badge.jpg` | Larger, friendlier spots such as About. Always crop to the circle with `.hk-badge` |
| `assets/kitten.svg` | Browser tabs and tiny spaces |

- `.hk-logo` picks the right wordmark for the theme.
- Proposed: keep the wordmark at least 144px wide, with clear space equal to the height of its heart.
- Don't recolor, stretch, outline or retype the logo.
- Write the name as "Hyper Kitten", two words. The registered business is Hyper Kitten, Inc.

## 3. Color

Colors are named for their job. Use the names, never the hex values, so both themes work.

| Token | Light | Dark | Use |
|---|---|---|---|
| `--paper` | `#f8f4eb` | `#1c1a19` | Page background |
| `--surface` | `#fffaf1` | `#2b2826` | Cards, menus, raised buttons |
| `--tint` | `#f5e9d8` | `#443029` | Number tags, menu hover |
| `--ink` | `#28221e` | `#faf2e4` | Headings and main text |
| `--secondary` | `#51483f` | `#d4cbc0` | Lead and body copy |
| `--rust` | `#98401c` | `#ffa378` | Small accent text, numbers, categories |
| `--orange` | `#fa6128` | `#ff824c` | Title period, icon sparks, button hover |
| `--line` | `#cfc6b7` | `#49433e` | Dividers |
| `--edge` | `#c8baaa` | `#524b46` | Card borders, bottom edges |
| `--field-border` | `#938777` | `#877c70` | Form field borders |
| `--action` | `#332e29` | `#ff824c` | Main button |
| `--focus` | `#075bc0` | `#ffb487` | Focus ring |
| `--footer` | `#28221e` | `#121110` | Footer, dark in both themes |

- **Orange text fails on paper (2.8:1).** Use it only for decoration there. Use `--rust` for small accent text.
- **Text on orange is dark, never white.** White on light-theme orange is only 3.1:1.
- The warm paper background is a brand choice. Don't swap it for white or gray.
- `--error` (`#b00020` / `#ffb4ab`) and `--success` (`#2b6a3f` / `#9ddeae`) are **proposed**. The site has no status colors yet. Always pair them with an icon and words.

## 4. Typography

| Role | Typeface | Token |
|---|---|---|
| Headings, accordion titles | Jersey 25, 400 | `--font-heading` |
| Body, leads, navigation, forms | IBM Plex Sans, 400 | `--font-body` |
| Main buttons, footer links | Space Grotesk, 500 or 700 | `--font-action` |
| Numbers, categories, console | Pixelify Sans, 500 | `--font-pixel` |

| Token | Size | Class |
|---|---|---|
| `--type-hero` | 48 to 94px | `.hk-h1 .hk-h1--hero` |
| `--type-page` | 36 to 96px | `.hk-h1` |
| `--type-h2` | 32 to 56px | `.hk-h2` |
| `--type-h3` | 24 to 36px | `.hk-h3` |
| `--type-lead` | 18 to 24px | `.hk-lead` |
| `--type-copy` | 18px | `.hk-copy` |
| `--type-base` | 16px | Body default |
| `--type-pixel` | 18px | `.hk-pixel` |

- Headings use `-.02em` letter spacing and never go bold. Jersey 25 has one weight.
- Body line height is 1.55. Keep leads to 40 characters wide and copy to 60.
- Pixelify Sans is for a few words at a time, never sentences.
- End page titles with `<em class="hk-stop">.</em>`. Build it into the template so editors don't have to type it.

## 5. Layout and spacing

- Steps are multiples of 4: `--space-1` (4px) to `--space-24` (96px). The number times four is the size.
- Use `--section-y` between sections, `--card-pad` inside cards and `--column-gap` between columns.
- `.hk-wrap` makes content 89% of the window, up to 1440px.
- Divide sections with a 1px `--line` and generous space, not boxes.
- Corners: tags and fields 4px, main buttons 6px, raised buttons 7px, menus 10px, cards 12px, console 6% of its width.
- At 900px and below, navigation folds into the Menu button. At 767px and below, pages use one column with words before pictures.

## 6. Depth and motion

Light comes from above. Raised pieces have a lit top, a solid bottom edge and a soft shadow.

| Token | Use |
|---|---|
| `--lift` | Cards, menus, light buttons |
| `--action-depth` | Main button |
| `--pressed` | Any raised piece while held |
| `--well` | Form fields |

- Cards rise 3px on hover. Buttons and cards drop 3px when pressed.
- Movement uses `--speed` (180ms, ease-out).
- With reduced motion on, nothing moves. The tokens handle this if you use `--press`, `--rise` and `--speed`.
- The console is the only raised object that isn't itself clickable.

## 7. Icons and artwork

- **Service icons:** 64px grid, 3px line, square corners, one orange spark.
- **Interface icons:** 24px grid, 1.8px line, rounded ends, same color as nearby text.
- **Pixel art:** only the kitten and her world. Scale it with `image-rendering: pixelated`.
- **Client work:** real screenshots, uncropped.
- No emoji as icons.

## 8. Components

Copy the markup from "Show markup" in `index.html`.

| Component | Class | Rule |
|---|---|---|
| Main button | `.hk-button` | One per section. Short label starting with a verb |
| Raised button | `.hk-raised` | Donate, Menu and other secondary actions |
| Link | `.hk-link` | Always underlined. The arrow means another page |
| Header and navigation | `.hk-header`, `.hk-nav`, `.hk-menu` | Donate is last. Mark the current page with `aria-current="page"` |
| Theme switch | `.hk-switch` | Follows the system first, then remembers the choice |
| Service card | `.hk-card` in `.hk-cards` | The whole card is one link. Numbers are automatic |
| Project card | `.hk-project` in `.hk-projects` | Screenshot, category, name, one sentence |
| Accordion | `.hk-accordion` | A native `<details>`. Open the first item |
| Steps | `.hk-steps` | Only for things that happen in order |
| Form field | `.hk-field` | Visible label above. Write "(required)" in words |
| Message | `.hk-message--error`, `.hk-message--success` | Proposed. Icon plus words |
| Footer | `.hk-footer` | Always dark |
| Console | `.hk-unit` > `.hk-console` | Once per page or piece. On the website, give people something to play with or watch |

The working Tech Rescue game, the project cards' scrolling screenshot preview and the contact form's draft-and-copy step aren't in this package. They stay in the site's own files.

## 9. Voice

Warm, plain and specific. Name the real problem and say what happens next.

| Write | Instead of |
|---|---|
| Bring us the broken signup form, confusing email setup, or stubborn website issue. | We provide end-to-end IT support solutions. |
| We'll work through it with you and explain how to handle it next time. | Our experts will resolve your ticket. |
| There are no documents available for download yet. | Error: no results found. |
| Get in touch | Submit inquiry |

- Use sentence case for headings and buttons.
- Say "we" and "you". Explain technical terms or leave them out.
- When something isn't ready, say so and offer a next step.
- Never invent statistics, quotes or client names.

## 10. Accessibility

- Text needs at least 4.5:1 contrast. Large text, icons and field borders need 3:1.
- Keep the 3px focus ring with its 5px offset on everything clickable.
- Tap targets are at least 44px tall.
- Never rely on color alone.
- Card borders are deliberately faint (1.7:1), so cards must make sense without them.

## 11. Marketing: print, social, slides and email

Same colors, typefaces and voice as the website, with less to say and more room to say it. Start from a file in `templates/`, or load `marketing.css` after `components.css`.

**One of each per piece:**

- **One message.** A headline of eight words or fewer that names a real problem or offer.
- **One picture.** The kitten, the console or a real client project.
- **One orange moment.** Usually the punctuation ending the headline. The logo and console don't count.
- **One next step.** A web address, an email or a QR code.

**What changes away from the website:**

- Nothing printed or in an image can be clicked, so don't draw raised buttons or cards. Use plain words with a web address, and thin lines between items. Email is the exception, because its button works.
- The kitten and meadow can be large and run the full width.
- Paper is the default. Use graphite for a change of pace, such as one slide in a deck.

| Format | Canvas | Headline | Smallest body text | Margin | Template |
|---|---|---|---|---|---|
| Flyer | 8.5 × 11 in | 104px | 16px (12pt) | 0.6 in | `templates/flyer.html` |
| Social post | 1080 × 1080px | 176px | 42px | 96px | `templates/social-post.html` |
| Slides | 1920 × 1080px | 100 to 132px | 32px | 120px | `templates/slides.html` |
| Email | 600px wide | 56px | 16px | 40px | `templates/email.html` |

**Logo files**

| File | Use | Largest crisp print size |
|---|---|---|
| `wordmark-light.svg`, `wordmark-dark.svg` | Print and anything large | Any size |
| `wordmark-light.png`, `wordmark-dark.png` | Web pages and email | 3.3 in wide |
| `badge.jpg` | Stickers, About pages, profile pictures | 2.9 in across, cropped to its circle |
| `kitten.svg` | Tiny spaces | Any size |

**Kitten poses:** `assets/kitten-resting.png`, `kitten-crouching.png`, `kitten-leap.png` and `kitten-pounce.png`. Enlarge by whole numbers so pixels stay square. `.mk-scene` draws the meadow, and `--px` sets the size of one art pixel.

**Print colors** are estimates, not matched inks. Bright orange often prints duller, so ask for a proof.

| Color | Screen | C / M / Y / K |
|---|---|---|
| Ink | `#28221e` | 0 / 15 / 25 / 84 |
| Paper | `#f8f4eb` | 0 / 2 / 5 / 3 |
| Orange | `#fa6128` | 0 / 72 / 88 / 0 |
| Rust | `#98401c` | 0 / 70 / 85 / 40 |

- The flyer has no bleed. Ask the print shop how much extra color they need around the edge.
- Replace everything in [brackets] before sharing. Never make up an address, a statistic or a quote.
- In email, host the images online, keep text as real text, and test in your email service.

## 12. Avoid

- Several dark main buttons side by side
- White text on orange, or orange text on paper
- Gradients behind content. Only the console case and its keys have them
- Raised styling on things that can't be clicked, including printed buttons
- Pixel lettering for sentences
- Boxes around every section, or colored stripes down the side of cards
- Pure white or pure black page backgrounds

## 13. Setup

Keep the folder together. In the page's `<head>`:

```html
<script src="components.js"></script>
<link rel="stylesheet" href="tokens.css">
<link rel="stylesheet" href="components.css">
```

Load the script without `defer` so the right theme appears immediately. To theme one part of a page, add `data-theme="light"` or `data-theme="dark"` to it.

`tokens.css` also maps Hyper Kitten's values to Open Design's standard names, such as `--bg`, `--fg` and `--accent`. In new Hyper Kitten work, use the Hyper Kitten names.

All four typefaces use the SIL Open Font License. The license files are in `fonts/`. The example project screenshot was supplied by Hyper Kitten from its own client work.

### Differences from the site

- Light-theme form fields have the inset shadow the site intended. A typo in `site.css` (`inset inset`) currently stops it from showing.
- Colors and shadows that were written into individual styles now have names.
- The wordmark comes as light and dark files instead of using a color filter. The `.svg` versions are a close tracing of the original.
- Classes use an `hk-` prefix. The site doesn't use them yet.
- Error and success styles, the logo's minimum size and clear space, and the marketing rules are new proposals.
