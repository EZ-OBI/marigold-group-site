# Marigold and Amaeze websites: how to look after them

Open `index.html` for Marigold and `amaeze/index.html` for Amaeze.

Pages: `index.html` (home), `about.html`, `products.html`, `contact.html`. The top bar, menu and footer are repeated in each one, so a change to them must be made in all four. The `amaeze` folder has its own four pages with the same names.

## Details still needed for Marigold
Each one shows on the page as grey placeholder text or a grey picture box. In each page, search for `todo`, then replace the whole `<span class="todo">...</span>` with the real text.

- [ ] OneJoy: logo, full name, colours, what it does
- [ ] Products: names, descriptions, sizes, photos (6 spaces)
- [ ] Company story, year founded, head office, areas served, customers
- [ ] Phone, WhatsApp, email, address, opening hours
- [ ] Business registration number
- [ ] A main photo for the top of the page

Please also confirm for Marigold: "Marigold Files" is a product line, and the headline "Farming tools for Nigeria's farms".

## Details still needed for Amaeze
- [ ] What the company does, in one short line (top of the home page)
- [ ] Company story, year founded, head office, areas served, customers
- [ ] Products: names, descriptions, photos (6 spaces). If Amaeze sells services, rename "Products"
- [ ] Phone, WhatsApp, email, address, opening hours
- [ ] Business registration number
- [ ] A main photo (optional: the emblem is used until then)

## WhatsApp forms
Each company has its own number. In that company's `contact.html`, find `data-whatsapp=""` and put the number between the quotes, starting with 234 and without + or spaces. Until then the form does not send.

## How the sites are linked
"Our companies" in the Marigold menu opens Amaeze and OneJoy. "Marigold group" in the Amaeze menu goes back. OneJoy is a "coming soon" page for now.

Both sites share `style.css`, `main.js`, `menu-start.js` and `images`, so keep `amaeze` inside this folder. A layout change in `style.css` changes both.

## Changing things
- Words: the page they appear on
- Colours: Marigold at the top of `style.css`, Amaeze in `amaeze/theme.css`
- Photos: put them in `images`, about 900px wide, saved as .webp. The note above the product list shows what to replace.
- Marigold main photo: this is a stand-in by Stephen Morrison/AusAID (CC BY 2.0). Replace `images/hero-hoe.webp` (2200px wide) and `images/hero-hoe-1100.webp` (1100px wide). Keep the photo credit in the footer until you do.
- Amaeze main photo: save it in `images` as `amaeze-hero.webp` (about 2200px wide, subject on the right). In `amaeze/index.html`, replace the `hero-emblem` image line with `<img class="hero-pic" src="../images/amaeze-hero.webp" alt="What it shows">`. Then in `amaeze/theme.css`, delete the lines starting `.hero {` and `.hero::after`, and the `.hero { padding-top: 2rem; }` line near the end.
- Fonts: Source Serif 4 and Source Sans 3, from Google Fonts

## Before going live
1. Replace every placeholder.
2. Delete the `noindex` line near the top of every page, or Google will not list the site.
3. Change the picture in the `og:image` line of every page to the full web address, or the picture will not show when the link is shared.
4. Upload the folder to Netlify (drag and drop) and connect the domain.
