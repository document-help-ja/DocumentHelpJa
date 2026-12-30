# documenthelpja.com site rules

## Page width (one setting for the whole site)
- Width and side margins are set once, in `assets/site-shell.css` (`--page-w`, `--page-pad`). Never set them page by page.
- Every new page links `site-shell.css` last in the head, and puts each section's content inside `<div class="page-in">`, so it lines up with the menu.
- Fill the container: no text stopping two thirds across with a blank right side. Light serif headings, light sans body.
- Check each page at computer and phone size before publishing.

## Laura's approved look (7 Dec 2026). Use it for every page and blog update
Model page: `library.html`. She said it no longer "looks like a PDF". Match it.

**Text** (fonts are set once in `assets/site-shell.css` and hosted in `assets/fonts`; never add other fonts)
- Headings: Source Serif 4, weight 400. Page title 26-34px, section heading 25-30px, card title 16-18px. No big or bold headings.
- Body: Inter, weight 300, 16px. Small labels: Inter 13px, capitals, spaced out, dark gold.

**Colours**
- Navy `#0F2537` (menu, footer, text). Gold `#B98A2E` (buttons, with navy text). Dark gold `#8A6520` (labels, small links; `#6E5017` on a tint).
- Open/read buttons (approved 22 Dec 2026, on the homepage doors and `your-h2b-season.html`): teal `#11494B`, white text, arrow, soft shadow, square corners. Two side by side: white with a teal border. Gold buttons there are only for the book. No faint text links for main actions, no blinking.
- Section backgrounds: sand `#EFE4CF` (homepage), baby blue `#DCE5EF` (books), soft green `#D9E4DC` (blogs, "Hi, I'm Laura"), white between. Book pages: cream `#F3F1EA`.
- Card borders: on sand `#DDCDAE`, on blue `#C5D2E0`, on green `#C3D2C8`. No pink. No heavy solid colour boxes.

**Layout**
- Coloured section, white cards with a thin border, square corners, 24px gaps, generous space.
- On a computer the headline, description and picture show together without scrolling. On a phone the words go under the picture, and long lists fold up.
- Books in the Library: cover, title, price, "Look inside". Description only on the book's own page, story first and Amazon button last.
- Headings tell people what to do ("Explore the books", "Get the free guides", "Read the blogs"), not a question. Mark blogs "Read" and videos "YouTube".
- Keep words few. Show Laura a picture first and publish only on her clear yes.

## Blogs page and the way back (built 30 Dec 2026)
- `blogs.html` holds the list of blogs, by topic, in one column on every screen. The Library holds the books and free guides only, with a button to the blogs.
- Menu on every page: Services, Library, Blogs, About, Contact.
- Every blog has "Back to all blogs" (`.ln-back`) right under the menu and again after `</main>`, linking to `/blogs#<topic id>` (`blogs-h2b`, `blogs-tax`, `papers`, `blogs-driving`) so its topic opens. No breadcrumb on blogs.
- A new blog: add it to its topic in `blogs.html`, change that topic's count, add both back links, then `sitemap.xml` and `llms.txt`.

## Blog pattern (approved 8 Dec 2026). Model page: `jamaica-rgd-certificates-guide.html`
Blogs inform; they don't teach people to do the process themselves. Order:
1. Hero: "Read · Topic" label, title, one-line intro, photo.
2. A common story: a relatable problem (marked as a made-up example), then a "What fixes it" box with the solution in general terms and the agency to go to.
3. At a glance: the stages of the process, one line each.
4. Who does what: the agencies and offices involved.
5. What most people don't know: the nuances that cause delays.
6. "Read it and still stuck?" with an "Ask a free question" button to /contact.html, then Keep reading.
No step-by-step instructions, checklists, fee tables or service prices. Point to the agency's own site for fees. Keep the page's address.

Band colour by category (set on `<main class="B" style="--band:...;--bline:...">`; green is the default):
1. Documents: `#D9E4DC` / `#C3D2C8` (default)
2. Citizenship and travel: `#DCE5EF` / `#C5D2E0`
3. Driving: `#EFE4CF` / `#DDCDAE`
4. Working for yourself: `#ECE7DE` / `#D9D1C3`
5. Working abroad: `#D3E6E8` / `#B9D3D6`
