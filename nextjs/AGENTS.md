# AGENTS.md: arcade bar website template (Next.js)

Next.js 16 App Router project, TypeScript, static export (`npm run build` writes `out/`). One-page website for an arcade bar or game venue that runs league nights and private hire. The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split` and `data-8b-enter`: the CSS and the motion kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits (`data-8b-fixed` marks such a group).
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` before the first paint; `suppressHydrationWarning` on `<html>` is there for it) and `components/Motion.tsx` (starts `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- Selectors the scene scripts use: `.floor__stack` `.floor__item` (floor), `.league__board` `.league__row` `.league__rows` (league), `.play__wall` `.play__row` (play wall), `.menu__viewport` `.menu__track` (menu), `.footer__mark` `.m-mark__o` (footer).
- Selectors the interactive components use: `.nav__menu-btn`, `.nav__menu-close` and `.nav__menu` in `components/sections/Nav.tsx`; `.play__word` with `data-copy` in `components/ui/PlayWall.tsx`; `data-done`, `data-error` and the status lines in `BookingForm.tsx` and `NewsletterForm.tsx`.
- The two O letters of the wordmark (nav and footer) are `.m-mark__o` discs coloured in CSS, and the footer scene rolls them in by name; keep both spans if you rename the venue, and update `style={{ '--len': '12' }}` on the footer mark to the number of characters of the new name.
- The Insert coin wall: `components/ui/PlayWall.tsx` repeats the one phrase in its first row across the width of the wall and fills three more rows behind it. Change the phrase in both places in that file (the original word and `Copy`); the rows refit on resize.
- The floor cards stack because each `.floor__item` is position sticky in the CSS (with reduced motion too); the scene only adds a 26 px step to their top offsets and shrinks and dims each covered card. Keep one card per list item and change the count freely, but the section height follows the card count.
- The league board sorts by starting the first row at the bottom and letting it climb back to the top: keep the rows in rank order in the source, with the champion first. The menu track travels only by the amount the row of cards is wider than the screen; if the cards fit, the row stays still.
- The scene CSS animates fixed counts by position: three small prints in the owners' block (`data-8b-fixed="3"`) and three coloured bands behind the floor cards (`:nth-of-type` rules). A fourth print or band stays still; change the scene CSS too if you change those numbers.
- Colours and fonts are variables in `styles/tokens.css`: `--color-1` #fefaed (page and bar ground, text on charcoal blocks, form field ground), `--color-2` #211e1c (text, first-screen panel, league board, ways-to-play card, footer card, main buttons, focus outline), `--color-3` #f5a8c6 (pink frames, the Insert coin wall, the league badge, the first O disc, hover fills), `--color-4` #a9c1ff (blue frames, the menu overlay, the owners' panel, the visit info panel, the newsletter block, the second O disc), `--color-5` #f5e63d (yellow frames, the menu button, the champion row, prices on the dark card), `--color-6` #5a544f (secondary text), `--color-7` #d3ccc0 (secondary text on charcoal), `--color-8` #ffffff (white frames, event rows, board rows, the booking form, small prints); body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, social, phone, email, form): real value in, attribute out; no value, remove the row (no image: drop the Open Graph image in `app/layout.tsx`).
- Book a booth buttons in the nav (`components/sections/Nav.tsx`), the menu overlay, the first section and the ways-to-play card: now `#visit`, the booking form near the end of the page; owner's target: your booking page URL if you take bookings there, or keep it on the form.
- Book for a night button in the week section, and the three event rows: now `#visit`; owner's target: the event or ticket page of each night, or keep them on the form.
- Instagram, TikTok and YouTube links in the crew section and the footer: now the root of each network; owner's target: your own profile URLs.
- Email the bar button in `components/sections/Footer.tsx`: now a mailto link to the demo address; owner's target: your enquiries address.
- Hire the arches, Our house rule, Join on Thursday and Ask about a date buttons: now `#hire`, `#rules`, `#visit` and `#visit`; owner's target: keep them as anchors, or point them at your own hire or sign-up page.
- The booking form (`components/ui/BookingForm.tsx`, fields `name`, `email`, `date`, `party`, `note`) sends nothing. Formspree or a route handler: post `new FormData(form)` in `submit()` before the reset, or delete the form.
- The newsletter form (`components/ui/NewsletterForm.tsx`, field `email`) sends nothing; connect it the same way, or delete it.
- The name Quarter Moon (any letter case), the favicon `app/icon.svg`, title and description.
- Photos (23, Unsplash): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Founding and size: "opened in 2019", "eleven machines", "the floor holds forty-two", "two railway arches" (crew, metadata).
- Floor counts: thirty uprights from 1979 to 1999, twelve pinball tables levelled every Monday, fourteen metres of bar (floor cards).
- Opening hours: Monday to Wednesday 5pm to midnight, Thursday 5pm to 2am, Friday and Saturday 2pm to 2am, Sunday 2pm to 11pm with families till 7; "Open tonight · 5pm till 2am" (visit, menu overlay).
- League rules and board: Thursdays from eight, five machines, three tries each, top six stay up, champion drinks free for a month; "House record since 2021"; six sets of initials, games and scores; "Round three closes at 11pm tonight" (league, week).
- Prices: coin cup £5 for twenty coins, free-play band £15 a night, league pass £8 (play).
- Private hire: booth for eight from £120 (two hours), back arch up to forty guests from £650, whole floor up to 160 guests from £2,400 (hire).
- Drinks and food with prices from £5 to £18 and the "brewery round the corner" (menu).
- Events and dates: Tonight from 8pm, Fri 9 Oct, Sat 10 Oct, Sun 11 Oct, with their datetime attributes, and "walk-ins sign up at the bar until 7.45" (week).
- People: Ailsa and Dev, the story of the kitchen table in Partick, the regulars Priya, Tom and Morag and their reviews (crew, reviews).
- Place: "Five minutes from Partick station", "follow the green glow under the railway", the green-lit arches (visit).
- Policies: "We hold booths for twenty minutes past the time", "Over-18s after 7pm", booking confirmed "within a day", "One email a month" (visit, footer).
- Footer: "© 2026 Quarter Moon Arcade Bar Ltd": put in your legal name.

## Known limits
- Below 900 px the nav links are hidden and the menu overlay opens from `Nav.tsx`; the page needs JavaScript for it, as the pure HTML and CSS version does. The Insert coin wall shows a single phrase until the page has loaded and measured the width.
- Without scroll-driven animation support (Firefox today) and with reduced motion, the smooth wheel, the tab drops, the row slides and every scroll scene are off and each section shows its finished layout: the floor cards still stack (CSS sticky) without shrinking, the board stands in rank order and the menu is a native sideways scroller. The nav still hides on scroll down and the hovers still animate; the first panel's rise-in still plays in Firefox and stops with reduced motion.
- The floor section holds roughly five screens of scrolling for four photos, and the menu section holds the screen while its row slides; both feel long on short phone screens.
- The booking and newsletter forms are placeholders: they only validate and show a message, nothing is sent.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Quarter Moon left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `neutral` or `surface` #fefaed, `primary` or `on-surface` #211e1c, `tertiary` or `accent-pink` #f5a8c6, `accent-blue` #a9c1ff, `accent-yellow` #f5e63d, `secondary` or `caption` #5a544f, `on-dark-muted` #d3ccc0, `surface-white` #ffffff. Fonts: `font-roboto-serif`, `font-savate`, `font-climate-crisis`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Crew.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2`, `.m-btn-3`, `.m-btn-4` (inside: `.m-btn__label`, `.m-btn__icon`);
  - icon buttons: `.m-iconbtn`, `.m-iconbtn-2` (inside: `.m-iconbtn__icon`);
  - text links: `.m-link`, `.m-link-2`;
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__input`).
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
