# Yonko Level UI audit

Branch `fix/ui-audit`, based on `origin/main` at `2980a89`. Scope: 26 rendered pages (including four published articles), plus the 404. The separate newsletter branch and unpublished content were not included. No production deployment, API, Stripe configuration, email-template or application dependency changes.

**Review:** [Before](ui-audit/before.jpg) and [after](ui-audit/after.jpg) show Support, ADC Japan and the Midicircuit press kit at 390 × 844. On the original review machine, open `../evidence/index.html` from the worktree root for the full gallery. Select a path and width, then click a capture for full size. The 270 JPEGs are local review artifacts outside Git. `routes.json` maps each two-digit filename prefix to a route. `before.json`, `after.json`, `flows.log`, `newsletter-check.log` and `build.log` accompany the gallery.

## Priorities and rationale

Visitors need to understand and download an app, read an article, get support, buy or download something, or contact Ricardo about a project. The site already has a distinct visual identity. I kept its Doto display face, Noto Sans body face, app artwork, pixel edges, dark canvas, product colours and platform badges. The review used the [Vercel Web Interface Guidelines](https://github.com/vercel-labs/web-interface-guidelines/blob/main/command.md) for focus, controls, layout and status feedback. No new visual system or major redesign.

1. **High — content and recovery.** Article headings inherited a dark prose colour on black, the default 404 was barely readable, and failed checkouts only wrote to the console. Explicit contrast, a home link, and a retryable inline alert make each state understandable. Checked rendered text colour, 404 HTTP status and recovery, and intercepted failed and successful checkout flows.
2. **High — clipping and access.** MIDI Scout’s decorative pixels added 65–80 px of horizontal scrolling. An animated Midicircuit column could extend 6 px during entry, while its press URL added 20 px at 390. Removed the unnecessary layer and entry transforms, and allowed the URL to wrap. The Mac ZIP was an anchor inside a button; a single download link now handles it. Verified the download and measured document widths.
3. **High — support.** Five links offered unavailable resources. Support now lists working app, policy, press and help destinations, with separate, named actions instead of one ambiguous clickable row. Old URLs still explain availability and offer contextual email and product links. Verified internal destinations and followed the press link.
4. **Medium — first screen and hierarchy.** Excessive section heights, repeated introductions, delayed navigation and stacked labels pushed tasks down. Compact spacing, immediate navigation and shorter copy reveal content earlier. At 1280 × 800 the Invisible Camera store link began at y=576, Midicircuit stores at 491, MIDI Scout download at 333, media kit at 373 and Studio enquiry at 595. The homepage shows the first product image below the introduction; product navigation is in the header. Shop buying controls remain below the large artwork.
5. **Medium — state and consistency.** Unified header/footer destinations and focus treatment, added a non-colour current-page cue, labelled the email field visibly, reserved response space and distinguished invalid input from service failure. Preserved menu focus handling, checkout query parameters, existing analytics calls for active actions and opt-in payloads. Browser checks below.

## Page-by-page findings

Numbers correspond to the gallery. All rows received the five-width Chrome check. Listed extra checks are specific to the relevant pages.

| ID | Page | Problem → change and check |
|---|---|---|
| 00 | `/about` | Eight top-level headings and a closing promise with no action → one heading hierarchy and a project-enquiry link. Retained the illustrations and editorial body. |
| 01 | `/blog/adc-japan-2026` | Resource headings disappeared against black → high-contrast headings and underlined links. Followed first index row and returned. |
| 02 | `/blog/building-midicircuit` | Long article was hard to scan → same heading, emphasis and back-link fixes; retained reading width. |
| 03 | `/blog/midicircuit-v2-launch` | Tall article opening and unclear sections → compact date/title group and shared article typography. |
| 04 | `/blog/obsidian-elementary-audio` | Source toggle lacked expanded state → labelled native button with `aria-expanded`; opened and closed source without changing the examples. |
| 05 | `/blog` | Code-like title, nested main landmark, hover-only arrow → plain title, one main, visible cue and contiguous full-row targets. |
| 06 | `/contact` | Vague question and sole reliance on an embed → direct heading and email fallback alongside Typeform. Inspected its real opening screen separately; did not submit. |
| 07 | `/newsletter/preview` | Missing main, abbreviated social links and local images pinned to port 3000 → newsletter landmark, accessible names and local web asset paths. All final image elements loaded. Email rendering unchanged. |
| 08 | `/newsletter/style-guide` | Missing landmark → shared newsletter main. Preserved reference specimens, token names and sample labels intentionally. |
| 09 | `/` | Full-screen title, two h1s, slogan pill, low-contrast panels, long signup pitch → single wordmark, purpose line, dark text on warm panels, specific links and shorter signup. Checked menu, video and email states. |
| 10, 14, 17 | Invisible Camera, MIDI Scout and Midicircuit `/guides` | Generic empty pages → product-specific guidance and help routes. No fictional guides. |
| 11 | `/products/invisible-camera` | Slogan repeated the preview promise → concise camera behaviour, film preview and privacy sections. Checked store placement. |
| 12, 16 | Invisible Camera and MIDI Scout `/press` | Empty press kits → honest availability plus a pre-addressed request and link to the app. |
| 13, 20 | Invisible Camera and Midicircuit `/privacy-policy` | Identical generic headings required users to recognise the icon → name each app, reduce header gaps and centre the reading column. Legal copy unchanged. |
| 15 | `/products/midi-scout` | Nested controls, oversized claim and off-screen decoration → product name, one-sentence purpose, direct ZIP download and unobstructed product image. |
| 18 | `/products/midicircuit` | Repeated DAW pitch, full-height video and delayed feature columns → task descriptions, native-ratio demo, static columns. Checked store placement, reduced-motion play/pause and normal autoplay. |
| 19 | `/products/midicircuit/press` | Download below gallery and non-clickable email → kit at top, wrapping details and mail link. Drive destination preserved. |
| 21, 22 | Push Play `/privacy-policy` and `/support` | Off-centre reading columns and repeated name → centred prose, retained early-beta notice and policy. |
| 23 | `/shop` | Badges, empty arcade message and silent checkout errors → plain series and delivery text, hidden empty categories, pending/error feedback and simpler confirmation. Free status appears once above wallpapers. Checked both product listing and downloads. |
| 24 | `/studio` | Repetitive section introductions, padded counters and long spaces between related sections → concise project CTA, compact groups, ordinary slide position and visible focus. Tested both directions and enquiry anchor. |
| 25 | `/support` | Card-heavy layout and unavailable guides → direct contacts and grouped app actions. Checked destinations. |
| 26 | Unmatched URL | Dark-on-dark framework fallback → clear error and return link. Confirmed HTTP 404 and navigation home. |

## Copy and code removed

| Before | After |
|---|---|
| Apps that make you smile 😁 | Apps for photography, music production and DJing. |
| BLOG_POSTS / BACK_TO_INDEX | Blog / All posts |
| Field notes from the Yonko Level lab. | Newsletter |
| What can we do for you? | Contact us |
| Debug MIDI events Faster & Smarter with MIDIScout | MIDI Scout — Inspect and debug MIDI events on your Mac. |
| Tell us what you’re building → | Discuss a project → |
| ► BUY / ... | Buy / Opening… |

Reused `Container`, `NavLink`, `MenuButton`, `PixelPanel`, `PixelDisplacementGrid`, `ProductHero` and typography roles. One `ProductResource` replaces five copies of the empty layout. Removed the blank nav SVG and dead colour props, duplicate link lists and mobile labels, unnecessary media overlays and timer, decorative diagram strokes, product taglines, repeated shop badges, blinking empty state, duplicated success animation state and redundant article landmarks. Checked consumers with repository search, typecheck and build. No added app libraries. No chart, filter, sort or paginated interfaces were present on these routes.

## Verification and limits

- Production Chrome captures: 390 × 844 and 768, 1024, 1280, 1440 × 900. Same routes and public content, reduced motion, local GET requests only, full-page captures after scrolling. The 768 blog baseline is from the first pass because a later navigation timed out. Video frames, third-party embeds and animated artwork are not pixel-deterministic. External resources were blocked in both sets; `remote-6.jpg` separately shows Typeform with network access. Compared contact sheets and inspected selected full-size regions; this was not a pixel-by-pixel comparison. Separate 1280 × 800 laptop checks used normal motion.
- Final: 135/135 samples had no document overflow, one main and one h1, expected HTTP status, and no unloaded image elements. Studio’s horizontal carousel intentionally keeps inactive slides outside its scrollport. At 390, home height went from 6,151 to 4,562 px; support 1,414 to 1,026; Studio 12,381 to 10,903. At 1440, blog went from 1,488 to 1,150 and home from 6,610 to 4,432. These are layout measurements, not conversion claims.
- Passed `npm run build`, `npm run typecheck`, `npm run lint`, `git diff --check` and `npm run newsletter:check` including browser theme checks. Eleven Chrome scenarios passed in `flows.cjs`: mobile keyboard menu, blog navigation, source toggle, newsletter validation/retry, both videos, checkout/retry/dismiss, downloads, Studio carousel/enquiry, support/404, desktop skip link/navigation. Checked all 14 wallpaper URLs and downloaded one wallpaper and the ZIP. Subscription and checkout responses were intercepted in the test browser only. No payments, subscriptions, test emails, deployments or external form submissions.
- Not verified: Safari/Firefox, assistive technology, physical devices, live checkout or email delivery, third-party destinations end-to-end, sold-out inventory and zero-product rendering with live data. No real empty catalogue was available. The gallery is not a formal accessibility certification.

## Decisions left to the owner

- Supply approved guides and press assets before restoring those links to support. Confirm the actual revision dates for the two legacy privacy policies; both still derive dates at render time. No legal dates were invented.
- Decide whether `/about` should retain its older generic essays alongside Studio, and whether the shop should prioritise seeing prices immediately over the existing large packaging images. A broader restructuring would need design options and approval.
- Consider a dedicated accessibility pass for contrast within brand-colour Studio artwork, internal style-guide specimen labels, the embedded music controls and third-party form. No new brand palette or third-party UI was imposed.
