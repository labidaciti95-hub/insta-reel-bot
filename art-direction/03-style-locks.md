# 03 — STYLE LOCKS

Three locks. Quote them **verbatim, whole, unedited**. A paraphrased style
block is the number-one cause of look drift, and it is invisible until you put
two outputs side by side a week apart.

| Lock | Look | Use for | Engine |
|---|---|---|---|
| **A — RENDER** | Real-time AAA engine, UE5/RAGE | Every video frame, every reference sheet, "screenshot" posts | Nano Banana Pro + Seedance 2.5 |
| **B — KEY ART** | Painted loading-screen illustration | Instagram roster cards, wallpapers, cover art | Nano Banana Pro |
| **C — PLATE** | Panel grid, box-art montage | Carousels, profile grid, the weekly Drop | Nano Banana Pro |

**The distinction that makes this look like the real thing:** a GTA loading
screen is not a screenshot. In-game is a real-time render; the artwork is
hand-painted illustration with ink outlines, blocked shadows and flat colour.
Channels that use one look for both read as "AI person in Miami." Channels that
separate them read as a game. Keep the locks apart.

---

## LOCK A — RENDER

Identical string to `vice-city-skit` and `ue5-short-director`. Do not fork it.

```
STYLE: modern AAA open-world 3d game graphics, real-time engine render, Unreal
Engine 5 quality, contemporary Miami open-world look, vertical 9:16. Lumen
global illumination with colour bleed from nearby surfaces onto skin and
cloth. Nanite micro-detail on facades, palm bark and paving, no LOD popping.
Physically based materials, distinct roughness per surface. Humid coastal haze
with depth falloff to the horizon. Filmic ACES tonemap, highlights rolling
off. Real-time render feel, not an offline path-traced look: temporal
anti-aliasing softness on motion, mild specular shimmer, 2 percent film grain,
slight chromatic aberration and vignette at the edge. Camera motion blur on
moves, per-object motion blur on fast limbs. Real-time character shader:
subsurface scattering in ears and finger edges, wet eye meniscus and a
catchlight, hair moving one frame behind the head, cloth with seams, sweat
and dirt in the albedo. The face deforms, it never morphs. Grounded realistic
proportions.
```

The load-bearing clause is `real-time render feel, not an offline path-traced
look`. Drop it and the model returns flawless ray-traced architecture — the
result looks like an estate agent's visualisation, not a game.

For reference sheets, swap `vertical 9:16` for `square 1:1` and append:
`Plain mid-grey seamless backdrop, even frontal key with a soft fill, no
environment, no props beyond the described costume.`

---

## LOCK B — KEY ART

New. This is the Instagram look.

```
STYLE: hand-painted open-world crime-saga key art, digital illustration cover
plate, vertical 4:5. Confident tapered ink outline on the figure only, weight
varying with form, thinning to nothing along the lit edge and never drawn on
the background. Airbrushed gradient skin with a hard shadow terminator and two
blocked shadow values, no soft rendering through the midtones. Cast shadows
cel-blocked with clean vector edges. Limited palette: one saturated ground
colour, one complementary neon accent, a warm skin range, cream paper white for
the highest highlights. Background painted flatter, cooler and lower in
contrast than the figure so the silhouette separates completely at thumbnail
size. Print surface: subtle offset texture, faint halftone dots in the largest
flat areas, 4 percent paper grain, a one-pixel CMYK misregistration along a
single edge. Poster lighting, not photographic: one hard rim from behind camera
left, one broad ambient fill, no bounce logic, no lens flare, no depth of field,
no motion blur. Grounded realistic proportions, illustrated not stylised.
```

Three clauses do the heavy lifting:

- **`ink outline on the figure only`** — outlining the background is what makes
  illustration read as a cartoon. Line on the figure, none behind it.
- **`background flatter, cooler and lower in contrast than the figure`** — this
  is the whole loading-screen composition rule in one sentence. It is why the
  real thing works at postage-stamp size.
- **`offset texture / halftone / CMYK misregistration`** — the print artefacts
  are what say *printed poster* rather than *digital painting*. Without them the
  output looks airbrushed and modern; with them it looks like game packaging.

---

## LOCK C — PLATE

The panel montage: box-art grids, carousel pages, the weekly Drop.

```
STYLE: open-world game cover plate built as a panel montage, vertical 4:5. A
grid of rectangular panels separated by clean cream-white gutters of even
width, each panel bounded by a one-pixel near-black hairline. Every panel is
painted in the same hand-illustrated manner: tapered ink outline on figures
only, blocked two-value shadow, airbrushed gradients, flat cooled backgrounds.
The panels share one palette and one light direction so the plate reads as a
single artwork rather than a collage. One panel is given twice the area of the
others and carries the primary figure. Print surface across the whole plate,
crossing the gutters: subtle offset texture, faint halftone in flat areas, 4
percent paper grain. No panel borders in colour, no drop shadows on the
gutters, no perspective on the grid, no photographic lens effects anywhere.
```

`the panels share one palette and one light direction` is the clause that stops
a montage looking like six unrelated images stapled together.

---

## LIGHT RECIPES

Lighting is the strongest single modifier in the prompt. Always name **where
the light comes from** and give **three colour layers**: a base tone across the
large area, a secondary tone on the subject, one small recurring accent that
leads the eye. Shadows are always coloured, never pure black.

**DAY** — for LOCK A
```
Single low late-afternoon sun from the sea side on camera right, warm bounce
off the pale sand into the shadows. Warm cream base, turquoise water behind,
one recurring red element as the accent. Shadows warm blue, never pure black.
```

**NIGHT** — for LOCK A
```
Single neon key from signage above the shopfronts, magenta on one side of the
face and cyan on the other. Warm spill from a lit doorway as the only warm
source. Deep blue base, magenta on the subject, warm amber accent recurring.
Shadows deep blue-violet, never black. Neon reflections in the wet pavement.
```

**STORM** — for LOCK A, the twenty-minute downpour
```
Overcast key from a bright break in the cloud directly overhead, no direction
in the shadows. Desaturated grey-green base, cold rain sheen on every upward
surface, a single warm sodium streetlamp as the only saturated accent. Shadows
soft, cool green-grey, never black. Standing water reflecting the bright sky
gap.
```

**POSTER** — for LOCK B and C
```
One hard rim light from behind camera left separating the figure from the
ground, one broad ambient fill at half strength from the front. Base ground in
the character accent colour at full saturation, skin in a warm range against
it, cream white reserved only for the rim and the type. Shadows in a deepened
version of the ground colour, never black, never neutral.
```

---

## PER-CHARACTER COLOUR SIGNATURE

Set the poster ground to the character's colour. Six posters side by side in a
profile grid then read as a set rather than a pile.

| Character | Ground | Accent | Rim |
|---|---|---|---|
| TOBSON | Sodium orange | Deep teal | Cream |
| MARLA | Pale cyan | Hot coral | Cream |
| DEZ | Deep bottle green | Gold | Cream |
| PIPPA | Dusty rose | Pearl grey-blue | Cream |
| BRAYDEN | Signal red | Turf green | Cream |
| CANDY | Magenta | Pale lilac | Cream |

Cream rim is constant across all six on purpose — it is the thread that makes
the set a set.

---

## TYPOGRAPHY

Nano Banana Pro renders lettering reliably when you give it the exact string in
quotes and say where to put it. Use that; do not composite type afterwards
unless a render fails twice.

```
TYPE: heavy condensed grotesque, all capitals, tight tracking, cream white,
with a hard two-pixel offset duplicate behind it in the accent colour and no
blur. Set the name across the lower left over the flat background, baseline at
18 percent from the bottom, never crossing the figure. Set the rank as a single
numeral in the upper right at three times the cap height of the name, in the
accent colour at 60 percent opacity, behind the figure. Render the lettering
exactly as given, correctly spelled, with no additional text anywhere in the
image.
```

**Safe zones for a 4:5 poster:** keep the bottom 12 percent and the top 8
percent clear of anything load-bearing — Instagram's own UI eats both. On the
9:16 reel extension, clear the bottom 20 percent.

---

## CONSTRAINTS BLOCK

Short. Everything else is stated positively — describing what the hands *do*
beats forbidding extra fingers.

**Video (LOCK A):**
```
no dialogue, no subtitles, no captions, no background music, no logos, no watermarks, no chat window, no on-screen interface.
```

**Poster (LOCK B / C):**
```
no logos, no watermarks, no signature, no extra text beyond the specified lettering, no photographic lens flare, no depth of field.
```

**Style defence**, only if a look actually drifts, and never longer than this:
```
not cel shaded, not anime, not an offline path-traced render.
```
Anything beyond that is superstition. The documented negatives are the ones
above; the style holds through the positive description, not through a wall of
prohibitions.
