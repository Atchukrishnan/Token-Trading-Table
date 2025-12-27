# Token Images

Place token images in this directory to display them in the token cards.

## Image Requirements

- **Format**: PNG, JPG, or WebP
- **Size**: Recommended 200x200px or larger (square)
- **Naming**: Use the token ID from mockData.ts

## Example

If your token has `id: "goondog"` in `mockData.ts`, name the image:
- `goondog.png`
- `goondog.jpg`
- `goondog.webp`

The image URL in mockData.ts should be: `"/tokens/goondog.png"`

## Fallback

If an image is missing or fails to load, the card will automatically show:
- **Gradient background** (color generated from token symbol)
- **Token initials** (first 2 letters of symbol)

This ensures every token always has a visual identifier!


