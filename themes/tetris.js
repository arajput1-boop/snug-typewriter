/* Theme: Tetris
   Names, shapes, spacing and colors all live here. The guide and the page both read these values.

   A glyph is a stack of rows, flat on the left.
     width  how thick the piece is, in units
     cut    how far each row sticks out on the right, top to bottom, in units
     color  its fill
   In a word, each piece starts where the last one's cut ended, so they always lock. */
SNUG.addTheme({
  id: 'tetris',
  name: 'Tetris',

  rowHeight: 22 / 15,   // height of one row, in units
  wordGap: 2.4,         // blank left by one space, in units
  lineGap: 5.6,         // blank between lines, in units

  colors: { surround: '#E6E6E6', page: '#FFFFFF', ink: '#1E1E1E', quiet: '#4A4A4A' },

  guide: [
    ['Vowels', 'AEIOU'],
    ['Consonants', 'TNSHRDLCMWFGYPBVKJXQZ'],
    ['Punctuation', '.,\'-!?:;"()/&@#$%+'],
    ['Numbers', '1234567890']
  ],

  glyphs: {
    "A":  { width: 3.5, cut: [1, 0, 0], color: '#C6D584' },
    "B":  { width: 5.5, cut: [0, 0, 1], color: '#5A9A91' },
    "C":  { width: 3.5, cut: [0, 1, 0], color: '#74B5A8' },
    "D":  { width: 2, cut: [1, 0, 1], color: '#0B4A4A' },
    "E":  { width: 3.5, cut: [0, 1, 0], color: '#B7C873' },
    "F":  { width: 3.5, cut: [0, 1, 1], color: '#256562' },
    "G":  { width: 3.5, cut: [1, 0, 1], color: '#0B4A4A' },
    "H":  { width: 2, cut: [1, 1, 0], color: '#3F8079' },
    "I":  { width: 3.5, cut: [0, 0, 1], color: '#A8BB63' },
    "J":  { width: 5.5, cut: [1, 0, 1], color: '#0B4A4A' },
    "K":  { width: 5.5, cut: [0, 1, 1], color: '#256562' },
    "L":  { width: 3.5, cut: [1, 0, 0], color: '#8ED0C0' },
    "M":  { width: 3.5, cut: [0, 0, 1], color: '#5A9A91' },
    "N":  { width: 2, cut: [0, 1, 0], color: '#74B5A8' },
    "O":  { width: 3.5, cut: [1, 1, 0], color: '#9AAE52' },
    "P":  { width: 5.5, cut: [0, 1, 0], color: '#74B5A8' },
    "Q":  { width: 7.5, cut: [0, 1, 0], color: '#74B5A8' },
    "R":  { width: 2, cut: [0, 1, 1], color: '#256562' },
    "S":  { width: 2, cut: [0, 0, 1], color: '#5A9A91' },
    "T":  { width: 2, cut: [1, 0, 0], color: '#8ED0C0' },
    "U":  { width: 3.5, cut: [0, 1, 1], color: '#8BA142' },
    "V":  { width: 5.5, cut: [1, 1, 0], color: '#3F8079' },
    "W":  { width: 3.5, cut: [1, 1, 0], color: '#3F8079' },
    "X":  { width: 7.5, cut: [1, 0, 0], color: '#8ED0C0' },
    "Y":  { width: 5.5, cut: [1, 0, 0], color: '#8ED0C0' },
    "Z":  { width: 7.5, cut: [0, 0, 1], color: '#5A9A91' },
    "1":  { width: 2, cut: [1, 0, 0], color: '#FFD27A' },
    "2":  { width: 2, cut: [0, 1, 0], color: '#F9C462' },
    "3":  { width: 2, cut: [0, 0, 1], color: '#F3B549' },
    "4":  { width: 2, cut: [1, 1, 0], color: '#ECA731' },
    "5":  { width: 2, cut: [0, 1, 1], color: '#E69818' },
    "6":  { width: 5.5, cut: [1, 0, 0], color: '#FFD27A' },
    "7":  { width: 5.5, cut: [0, 1, 0], color: '#F9C462' },
    "8":  { width: 5.5, cut: [0, 0, 1], color: '#F3B549' },
    "9":  { width: 5.5, cut: [1, 1, 0], color: '#ECA731' },
    "0":  { width: 2, cut: [1, 0, 1], color: '#E08A00' },
    ".":  { width: 2, cut: [1, 0, 0], color: '#F59AB5' },
    ",":  { width: 2, cut: [0, 1, 0], color: '#EB80A3' },
    "'":  { width: 2, cut: [0, 0, 1], color: '#E16691' },
    "-":  { width: 2, cut: [1, 1, 0], color: '#D64C7F' },
    "!":  { width: 2, cut: [0, 1, 1], color: '#CC326D' },
    "?":  { width: 2, cut: [1, 0, 1], color: '#C2185B' },
    ":":  { width: 3.5, cut: [1, 0, 0], color: '#F59AB5' },
    ";":  { width: 3.5, cut: [0, 1, 0], color: '#EB80A3' },
    "\"": { width: 3.5, cut: [0, 0, 1], color: '#E16691' },
    "(":  { width: 3.5, cut: [1, 1, 0], color: '#D64C7F' },
    ")":  { width: 3.5, cut: [0, 1, 1], color: '#CC326D' },
    "/":  { width: 3.5, cut: [1, 0, 1], color: '#C2185B' },
    "&":  { width: 5.5, cut: [1, 0, 0], color: '#F59AB5' },
    "@":  { width: 5.5, cut: [0, 1, 0], color: '#EB80A3' },
    "#":  { width: 5.5, cut: [0, 0, 1], color: '#E16691' },
    "$":  { width: 5.5, cut: [1, 1, 0], color: '#D64C7F' },
    "%":  { width: 5.5, cut: [0, 1, 1], color: '#CC326D' },
    "+":  { width: 5.5, cut: [1, 0, 1], color: '#C2185B' }
  }
});
