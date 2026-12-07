# documenthelpja.com site rules

## Page width (one setting for the whole site)
- Width and side margins are set once, in `assets/site-shell.css` (`--page-w`, `--page-pad`). Never set them page by page.
- Every new page links `site-shell.css` last in the head, and puts each section's content inside `<div class="page-in">`, so it lines up with the menu.
- Fill the container: no text stopping two thirds across with a blank right side. Light serif headings, light sans body.
- Check each page at computer and phone size before publishing.
