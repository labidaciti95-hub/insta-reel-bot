# EXAMPLE — 30 s SHORT: TOBSON × DEZ × THE SPRINKLERS

**Runtime** 30 s · **Mode** DIALOG · **Camera** OPERATOR · **Location**
`@loc_parking` (DAY) · **Event** `@evt_sprinkler` · **Platform** YouTube Shorts
primary.

A crossover. TOBSON's claim is about someone else — he is showing off the most
expensive man on the Coast. The sprinklers ruin the white tracksuit, TOBSON
screams like a kettle, and DEZ, who has said nothing for twenty seconds, ends
him with seven words.

Two languages in one file is not a problem to solve. It is the Coast.

---

## PART 1 — THE VOICEOVER

**One file. One continuous take. 30 s. Two voices.**

- **TOBSON** — male, German, Ruhr inflection, loud, fast, gets faster when
  unsure. Never laughs at himself.
- **DEZ** — male, London English, warm and fast normally, but here: flat,
  quiet, completely still. The contrast is the weapon.

`...` is a breath, CAPS is a volume peak. Real overlap at the interruption —
record them together if you can, and let DEZ start half a syllable before
TOBSON finishes.

```
TOBSON:  Leute, guckt mal wen ich hab. Der Anzug kostet mehr als mein Auto.

TOBSON:  — NEIN. Nein nein nein nein... Brudi. BRUDI. Dein Anzug.

TOBSON:  Ist nur Wasser! Das trocknet sofort! Das ist sogar gut fürs Material, ne?

TOBSON:  ...sagt man. Ne?
DEZ:     You screamed. On stream. Like a kettle.

TOBSON:  ...Ja. Ich hol mal ein Handtuch.
```

52 words, TOBSON keeping 45 of them. At 1.9 words per second that is roughly
27 s of speech in 30 s. **Fifty words with real pauses beats fifty-eight
rushed** — the silence after *Like a kettle* is worth more than any line you
could put in it.

Beat 3 runs as a slide: TOBSON goes in aggressive on *Ist nur Wasser!*, gets
continuously quieter across the justification, and *...sagt man. Ne?* is almost
toneless before DEZ speaks.

Render, measure the WAV, then adjust the boundaries below to what you recorded.
Save as `tobson_dez_sprinkler_30.wav`, exactly 30.000 s, starting at zero.

> If a 30 s audio reference will not upload, split at the silence before
> *You screamed* and run two generations. Test this once before you need it.

---

## PART 2 — THE IMAGES TO UPLOAD

| Slot | Asset | Shows | Status |
|---|---|---|---|
| `@image1` | `@char_tobson` | Face plate, 3/4 turn, LOCK A | Exists |
| `@image2` | `@loc_parking` | Beachfront lot, DAY, valet stand, no vehicles | Exists |
| `@image3` | `@char_dez` | Full-length plate — the tracksuit must be visible head to foot | Generate |
| `@image4` | `@evt_sprinkler` | Brass pop-up head and the shape of its water fan | Generate |
| `@audio1` | VO | `tobson_dez_sprinkler_30.wav` | From Part 1 |

**DEZ takes slot 3, not slot 4**, because a second face is more fragile than a
prop and slot order is weight. And his plate must be **full-length**: the joke
is the whole tracksuit, so a bust plate leaves the model guessing below the
waist, and it will guess wrong.

Role sentences for the two new plates are in `06-registry.md`. Render both in
LOCK A with the reference-sheet suffix from `03-style-locks.md`.

---

## PART 3 — THE SEEDANCE PROMPT · 30 s

```
@image1 is the character TOBSON. Keep his face, tattoos, cap and clothing exactly as shown in every frame. Do not use its background or its lighting.
@image2 is the location and the literal first frame. Build the whole world from it. Do not use its vehicles and do not place any people from it in the scene.
@image3 is the character DEZ. Keep his face, his gold tooth, his chain and his white tracksuit exactly as shown in every frame. Do not use its background or its lighting.
@image4 is the sprinkler head and the shape of the fan of water it throws. Do not use its environment and do not use its lawn.
@audio1 drives speech timing only. Each mouth follows its rhythm and stays closed whenever it is silent. Do not generate any voice.
STYLE: modern AAA open-world 3d game graphics, real-time engine render, Unreal Engine 5 quality, contemporary Miami open-world look, vertical 9:16. Lumen global illumination with colour bleed from nearby surfaces onto skin and cloth. Nanite micro-detail on facades, palm bark and paving, no LOD popping. Physically based materials, distinct roughness per surface. Humid coastal haze with depth falloff to the horizon. Filmic ACES tonemap, highlights rolling off. Real-time render feel, not an offline path-traced look: temporal anti-aliasing softness on motion, mild specular shimmer, 2 percent film grain, slight chromatic aberration and vignette at the edge. Camera motion blur on moves, per-object motion blur on fast limbs. Real-time character shader: subsurface scattering in ears and finger edges, wet eye meniscus and a catchlight, hair moving one frame behind the head, cloth with seams, sweat and dirt in the albedo. The face deforms, it never morphs. Grounded realistic proportions.
LIGHT: single low late-afternoon sun from the sea side on camera right, warm bounce off the pale sand into the shadows. Warm cream base, turquoise water behind, one recurring red element as the accent. Shadows warm blue, never pure black.
CAMERA: filmed handheld by an untrained friend walking, 35mm, no gimbal, visible walking bounce on every step. The operator reacts late: pans begin half a second after the subject reacts, overshoot by ten to fifteen degrees and correct back. Autofocus hunts once when the distance changes. Framing drifts low once and corrects. When the subject stops suddenly the camera carries forward a few centimetres before stopping. Vertical 9:16 framing, eyes at 38 percent height. No lateral camera moves.
SCENE: two men stand at the kerb of a beachfront parking lot in the late afternoon. The first is presenting the second to the camera as the most expensive man on the coast. They are staggered in depth, the first nearer the lens on the left, the second a step behind him on the right. Exactly two men in the whole video, no two identical, exactly two men.
0-7s: the first man stands close to the lens and sweeps one open hand slowly back toward the second man, who stands a step behind him with his weight on one leg and his hands loose at his sides, holding still and letting himself be presented. That is the only action. TOBSON speaks, DEZ listens with a flat face. Mouth: TOBSON speech through the full seven seconds, rising jaw amplitude. DEZ closed and still throughout. HARD CUT.
7-14s: a line of low sprinkler heads rises out of the ground one after another along the kerb and begins a slow sweeping arc across the pavement, throwing water at knee height, the sweep passing over the same ground every four seconds without changing speed. The second man does not move at all and does not look down. The first man steps back out of the arc in one fast movement. The camera pans half a second late and overshoots. That is the only action. TOBSON speaks, DEZ is silent. Mouth: TOBSON a hard mid-word cut-off with the mouth left half-open at the first second, then speech again from the third second, high jaw amplitude, fast. DEZ closed and still throughout. HARD CUT.
14-20s: the first man moves back in toward the second man with both hands raised to shoulder height, palms out, and brushes the air near the wet sleeve twice without touching it. The second man looks down at his own sleeve, once, slowly, and back up to a point past the camera. That is the only action. TOBSON speaks, DEZ is silent. Mouth: TOBSON speech through the full six seconds, continuously dropping jaw amplitude. DEZ closed and still throughout. HARD CUT.
20-26s: both men stand still. The first man's hands come down to his sides over two seconds. The second man turns his head to look directly at the first man and holds it there without any other movement. The sprinkler arc keeps sweeping behind them at the same unchanged pace. That is the only action. TOBSON speaks for the first two seconds, then DEZ speaks one short line while TOBSON's mouth is closed and still. Mouth: TOBSON speech in the first two seconds, very low jaw amplitude, then closed and still. DEZ closed and still until the third second, then speech, four short openings, low flat amplitude, then closed. HARD CUT.
26-30s: the first man turns away from the camera and walks out of frame to the left at an ordinary pace without looking back. The second man stays exactly where he is, facing the camera, not moving. The camera drifts low and corrects. That is the only action. TOBSON speaks as he leaves, DEZ is silent. Mouth: TOBSON speech in the second second only, three short openings, then closed and still, his back already to the lens. DEZ closed and still throughout.
PHYSICS: the water sweeps in a continuous arc and never pulses or stops. Wet fabric darkens where it is hit and clings, and it stays darkened for the rest of the video. Loose cloth settles after every movement with a one-frame lag. The blown sand on the asphalt moves where the water reaches it and stays wet.
CONSTRAINTS: both faces, both sets of clothing and both hairlines are identical in the first frame, the last frame and every frame between. Exactly two men, no two identical, exactly two men. No other person appears at any point. The second man's tracksuit is dry in the first segment and stays visibly wet on the right side from the second segment to the last frame. The sprinklers run continuously from the second segment to the end and never change speed.
<sprinkler heads popping up in sequence, a steady sweeping spray, water on asphalt, distant surf, a car door far off, gulls>
no dialogue, no subtitles, no captions, no background music, no logos, no watermarks, no chat window, no on-screen interface.
```

---

## PRODUCTION NOTES

**Test 7-14s alone at 5 s.** Two things are at risk there and nowhere else: the
sprinklers rising in sequence and holding one constant sweep, and DEZ standing
completely still while TOBSON moves fast. If the water pulses or DEZ flinches,
regenerate before spending the full thirty.

**Then check, in this order:** does the water sweep evenly → does the handheld
bounce read → **does the right mouth move in each segment** → does any mouth
move during a silence. The first three mean regenerate. The last only means
sharpening the `Mouth:` note on that one segment.

**The wet-state continuity line in CONSTRAINTS is doing real work.** Without
`stays visibly wet on the right side from the second segment to the last
frame`, the tracksuit dries between segments and the entire video stops making
sense.

**In the editor:** delete the generated audio, `tobson_dez_sprinkler_30.wav` on
frame 0, model SFX at −12 dB, quiet bed underneath. Subtitles burned in here —
and this one needs them in two languages, which is exactly why they were never
put in the prompt.

**YouTube Shorts cut:** linear from the CLAIM, hard cut on the REFUSAL, then
one second of DEZ's LOCK B roster card. It cross-promotes the Instagram feed
for free and gives the silence somewhere to land.

**TikTok cut, 15 s:** open cold on the sprinklers, keep 14-20s and DEZ's line,
drop the presentation entirely. The claim survives as one subtitle over the
first frame.
