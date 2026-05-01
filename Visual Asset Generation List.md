# Visual Asset Generation List

This is the asset list needed to support the Gratitude Garden MVP visual system.

## Asset Strategy

For the 24-hour MVP, generate lightweight image assets with transparent backgrounds and consistent style.

Recommended format:

- `PNG` with transparent background for fast use
- optionally `WebP` versions later for optimization

Style direction:

- soft
- warm
- charming
- slightly storybook
- clean enough for small mobile rendering
- not hyper-realistic
- not generic emoji style

## Required Flower Assets

Generate at least 2 to 4 variations for each flower type so users can choose overrides without the field feeling repetitive.

### Core Flower Types

- Sunflower
- Rose
- Tulip
- Wildflower
- Lavender
- Daisy
- Bellflower

### Variation Count

Recommended minimum:

- `3` variants per flower type

That gives:

- `21` flower assets total for the core set

## Special Field Assets

Generate:

- `1` central signpost asset for the first-ever post
- `1` empty-patch or starter-soil asset for brand new fields if desired

## UI Supporting Assets

Generate simple supporting assets for:

- `water` reaction icon
- `sunshine` reaction icon
- field background texture or subtle soil/grass tile if needed
- optional soft decorative sparkles or petals for headers

## Recommended Asset Naming

Use a predictable naming system:

```text
public/flowers/sunflower-01.png
public/flowers/sunflower-02.png
public/flowers/sunflower-03.png
public/flowers/rose-01.png
public/flowers/rose-02.png
public/flowers/rose-03.png
public/flowers/tulip-01.png
...
public/flowers/signpost-center-01.png
public/ui/reaction-water-01.png
public/ui/reaction-sunshine-01.png
```

## Category-to-Flower Mapping

Use these defaults:

- Friends -> Sunflower
- Partners -> Rose
- The Little Things -> Tulip
- Nature -> Wildflower
- Life -> Lavender
- Health -> Daisy
- Memory -> Bellflower
- Other -> user can choose from available flowers

## Exact Asset Checklist

### Flowers

- `3x` Sunflower
- `3x` Rose
- `3x` Tulip
- `3x` Wildflower
- `3x` Lavender
- `3x` Daisy
- `3x` Bellflower

### Special

- `1x` Signpost centerpiece
- `1x` Optional empty field patch

### Reactions

- `1x` Water icon
- `1x` Sunshine icon

### Optional Decorative Assets

- `1x` Soft grass or meadow texture
- `1x` Light soil patch texture
- `1x` Petal/sparkle accent set

## Prompting Guidance For Image Generation

Use prompts that specify:

- transparent background
- centered composition
- consistent lighting
- soft illustrated style
- mobile-friendly readability

Example prompt structure:

```text
Create a soft illustrated [flower type] for a cozy gratitude social app, transparent background, centered composition, warm natural colors, slightly storybook, clean silhouette, high readability at small mobile sizes, no text, no border, no pot, no shadows outside the transparent object.
```

## Signpost Prompt Guidance

Example:

```text
Create a charming illustrated wooden garden signpost for a cozy gratitude social app, transparent background, centered composition, warm natural materials, whimsical but clean, suitable as the centerpiece of a digital meadow, no text on the sign, no border, high readability at small sizes.
```

## Reaction Prompt Guidance

Water icon:

```text
Create a small charming illustrated water droplet icon for a cozy gratitude social app, transparent background, soft warm palette, clean silhouette, readable at small sizes, no text, no border.
```

Sunshine icon:

```text
Create a small charming illustrated sunshine icon for a cozy gratitude social app, transparent background, warm golden tones, soft friendly style, readable at small sizes, no text, no border.
```

## Priority Order If Time Is Limited

Generate in this order:

1. Signpost centerpiece
2. One variant each of all 7 flower types
3. Water icon
4. Sunshine icon
5. Remaining flower variants
6. Decorative textures

## Minimum Viable Asset Set

If you need the absolute minimum to ship:

- `1x` Signpost
- `1x` Sunflower
- `1x` Rose
- `1x` Tulip
- `1x` Wildflower
- `1x` Lavender
- `1x` Daisy
- `1x` Bellflower
- `1x` Water icon
- `1x` Sunshine icon

That is enough to launch the MVP and add variety later.
