# EXAMPLE — INSTAGRAM ROSTER CARD: TOBSON, RANK 4

Layout **L1**, style **LOCK B**, engine **Nano Banana Pro**, then animated in
Seedance 2.5 as a living poster.

Three deliverables from one sitting: the 4:5 feed poster, the 9:16 reel plate,
and the 5-second loop.

> **Note on quotation marks.** Poster prompts use quotes around the strings to
> be rendered — that is how Nano Banana Pro is told what lettering to draw.
> Seedance prompts never contain quotes, because a quoted line reads as speech
> and switches on voice synthesis. Different engines, different rules.

---

## PART 1 — THE 4:5 POSTER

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

LIGHT: one hard rim light from behind camera left separating the figure from
the ground, one broad ambient fill at half strength from the front. Base ground
in sodium orange at full saturation, skin in a warm range against it, cream
white reserved only for the rim and the type. Shadows in a deepened sodium
orange, never black, never neutral.

GROUND: flat sodium orange with a single soft vertical falloff to a deeper
orange at the base. No scenery, no horizon, no props.

SUBJECT: a man in his early thirties, three-quarter turn to camera left, chin
slightly raised, defined by: face, light stubble, small tattoo on the left
cheekbone, heavy blackwork neck tattoos, grey-white trucker cap with an
embroidered patch, brown distressed leather jacket over a print tee.

POSE: he is mid-boast. One hand is up at chest height with the palm turned out
and the fingers spread, holding still. The other hand is pushing the cap back
off his forehead. The jacket is open and hangs off one shoulder. The mouth is
open on a word, the eyes are on the lens and completely certain.

LAYOUT: single figure, full bleed. Hips at frame centre, head in the upper
third, the raised hand breaking into the upper left quadrant. Deep teal used
only as the accent: the rank numeral and the offset behind the lettering.

TYPE: heavy condensed grotesque, all capitals, tight tracking, cream white,
with a hard two-pixel offset duplicate behind it in deep teal and no blur. Set
"TOBSON" across the lower left over the flat ground, baseline at 18 percent
from the bottom, not crossing the figure. Set "@TOBSON_LIVE" directly beneath
it at one third the cap height, cream white, no offset. Set "4" as a single
numeral in the upper right at three times the cap height of the name, in deep
teal at 60 percent opacity, behind the figure. Render all lettering exactly as
given, correctly spelled, with no additional text anywhere in the image.

no logos, no watermarks, no signature, no extra text beyond the specified lettering, no photographic lens flare, no depth of field.
```

---

## PART 2 — THE 9:16 REEL PLATE

Same prompt, generated fresh rather than cropped. Change these three lines:

```
STYLE: ... digital illustration cover plate, vertical 9:16. ...

LAYOUT: single figure, full bleed. Hips at 58 percent of frame height, head at
28 percent, the raised hand breaking into the upper left quadrant. The lower 20
percent of the frame is empty ground, clear of the figure and clear of type.
Deep teal used only as the accent: the rank numeral and the offset behind the
lettering.

TYPE: ... Set "TOBSON" across the lower left over the flat ground, baseline at
26 percent from the bottom, not crossing the figure. ...
```

The type moves up because Instagram's caption and action rail cover the bottom
fifth of a reel. Everything else stays word for word.

---

## PART 3 — THE LIVING POSTER · 5 s

Upload the 9:16 plate as `@image1`. Nothing else.

```
@image1 is the finished poster artwork and the literal first frame. Keep its composition, its colours, its lettering and its illustrated surface exactly as shown in every frame. Do not add anything that is not already in it and do not re-render it photographically.
Animate it as a living poster: a slow continuous camera push-in of four percent over the full duration, no easing, never stopping, the flat background plane drifting slightly slower than the figure so a shallow parallax opens between them. The figure breathes once, shallow, and blinks once, slowly, at around two thirds through. The raised hand holds its position and does not gesture. The open leather jacket and the loose hair under the cap settle by a few millimetres with a one-frame lag behind the breath. The print grain and the halftone drift continuously across the whole surface. That is the only motion.
The lettering never moves relative to the frame, never scales and never distorts.
The last frame matches the first frame exactly for a seamless loop.
<distant surf, cicadas, one car passing far off>
no dialogue, no subtitles, no captions, no background music, no logos, no watermarks, no on-screen interface.
```

**Duration: 5 s.**

---

## CHECKS BEFORE POSTING

- Shrink the poster to 120 px wide. Is TOBSON still recognisable by silhouette
  alone? If not, the background is not flat enough or the rim is too weak.
- Is the lettering spelled correctly? Re-render rather than patching in an
  editor — a composited caption never matches the print grain.
- Does the loop hold? Play it four times through. Any jump means take the last
  frame as a new first frame and generate the return leg.
- Is the accent colour used **twice at most**? Three uses and the eye stops
  being led anywhere.

**Caption:** `RANK 4. Zu Unrecht. — TOBSON`
