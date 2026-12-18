# Snug

A blank page that prints interlocking Snug pieces instead of letters. Plain HTML, CSS and JavaScript, with nothing to install or build. Open `index.html` to try it.

## Put it on GitHub Pages

1. Put everything in this folder at the top level of a repository, so `index.html` is not inside another folder.
2. On GitHub, open **Settings**, then **Pages**.
3. Choose **Deploy from a branch**, pick `main` and `/ (root)`, and save.

## Add a theme

1. Copy `themes/tetris.js` to a new file, such as `themes/mine.js`.
2. Change `id` and `name`, then the colors and glyphs.
3. In `index.html`, add one line under the Tetris one: `<script src="themes/mine.js"></script>`

It then appears in the theme dropdown. You don't need to touch the typing code.

Each glyph has a `width` (how thick it is), a `cut` (how far each row sticks out on the right, top to bottom) and a `color`. Keep the same number of rows in every `cut`, and make each `width` larger than the biggest cut, so the pieces always lock.
