# C64 TrueType Fonts Usage Guide

## Font Files

- **C64_Pro_Mono-STYLE.woff2** - Monospace font (recommended for C64 emulation)
- **C64_Pro-STYLE.woff2** - Proportional font (for modern readability)

## Basic Usage

```css
@font-face {
  font-family: 'C64 Pro Mono';
  src: url('C64_Pro_Mono-STYLE.woff2') format('woff2');
}

.c64-display {
  font-family: 'C64 Pro Mono', monospace;
  font-smooth: never;
  -webkit-font-smoothing: none;
  font-size: 16px; /* Use multiples of 8px for pixel-perfect rendering */
  line-height: 1;
  letter-spacing: 0;
}
```

## Unicode Mappings

The fonts use Private Use Area (PUA) Unicode ranges for PETSCII characters:

### Character Set Modes
- **Upper/Graphics mode**: U+EE00 to U+EEFF
- **Lower/Upper mode**: U+EF00 to U+EFFF

### Example Usage
```javascript
// Display a character from upper/graphics mode
const heartSymbol = '\uEE53';  // PETSCII heart symbol

// Display a character from lower/upper mode
const lowerA = '\uEF41';  // lowercase 'a'
```

## Character Set Features

The fonts include all 304 C64 glyphs:
- Complete PETSCII character set
- Box drawing characters
- Quarter-bar graphics (vertical and horizontal)
- Reverse video characters
- Special C64 graphics symbols
- Additional ASCII characters: `\`, `^`, `` ` ``, `{`, `}`, `~`

## Rendering Tips

1. **Use exact pixel sizes**: For authentic rendering, use font sizes that are multiples of 8px (8px, 16px, 24px, 32px)

2. **Disable font smoothing**: Essential for pixel-perfect C64 appearance

3. **Character set switching**: Implement mode switching between upper/graphics and lower/upper using the appropriate Unicode ranges

4. **Colors**: Use authentic C64 colors (e.g., #352879 for blue, #6C5EB5 for light blue)

## License

Fonts are © 2010-2019 Style. See license.txt for usage restrictions.
- You may embed the fonts on websites using @font-face
- You may include in free software packages
- Commercial usage requires negotiation with Style
- Do not modify, rename, or sell the fonts

## More Information

- Official site: http://style64.org/c64-truetype
- PETSCII reference: http://style64.org/petscii