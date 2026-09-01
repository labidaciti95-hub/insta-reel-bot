# EXAMPLE — 15 s SHORT: CANDY × THE PELICAN

**Runtime** 15 s · **Mode** MONOLOGUE · **Camera** SELFIE · **Location**
`@loc_promenade` (DAY) · **Event** `@evt_pelican` · **Platform** TikTok primary,
Instagram Reels secondary.

The claim is *abundance finds me*. The pelican takes her breakfast. She never
breaks character — and that is what makes the honest line land, because she
delivers it in exactly the same serene tone as the affirmation.

Output comes in three separated parts. Never mix them.

---

## PART 1 — THE VOICEOVER

**One file. One continuous take. 15 s.** The four beats are drama inside the
one recording, not four recordings.

Voice: female, US, soft Californian uptalk, unhurried, everything delivered as
a gift. `...` is a breath, CAPS is a volume peak. No emotion tags.

```
Day nine of manifesting... abundance just FINDS me.

— okay that's mine, that was MY breakfast...

Fourteen dollars. I cried in the car.

...Anyway. Blessed.
```

25 words. At 1.9 words per second that is about 13 s of speech inside 15 s —
the remaining two seconds are the pause before *Anyway*, and that pause is the
joke. **Render it, measure the WAV, then adjust the segment boundaries below to
what you actually recorded.** Never the reverse.

The critical delivery note: *Fourteen dollars. I cried in the car.* is said at
the same volume, the same pace and the same warmth as the affirmation. She does
not know she just told the truth.

Save as `candy_pelican_15.wav`, trimmed to exactly 15.000 s, starting at zero.

---

## PART 2 — THE IMAGES TO UPLOAD

| Slot | Asset | Shows | Status |
|---|---|---|---|
| `@image1` | `@char_candy` | Face plate, 3/4 turn, LOCK A, grey backdrop | Generate |
| `@image2` | `@loc_promenade` | Promenade wide, DAY, no people | Generate |
| `@image3` | `@evt_pelican` | Pelican, body only, wings partly open | Generate |
| `@image4` | `@prop_phonestick` | Phone in a hand on a short stick | Generate |
| `@audio1` | VO | `candy_pelican_15.wav` | From Part 1 |

Generation prompts are the role sentences in `06-registry.md`, rendered in
**LOCK A** with the reference-sheet suffix. Example for `@image1`:

```
STYLE: modern AAA open-world 3d game graphics, real-time engine render, Unreal
Engine 5 quality, contemporary Miami open-world look, square 1:1. Lumen global
illumination with colour bleed from nearby surfaces onto skin and cloth. Nanite
micro-detail, no LOD popping. Physically based materials, distinct roughness
per surface. Filmic ACES tonemap, highlights rolling off. Real-time render
feel, not an offline path-traced look: temporal anti-aliasing softness, mild
specular shimmer, 2 percent film grain, slight chromatic aberration and
vignette at the edge. Real-time character shader: subsurface scattering in ears
and finger edges, wet eye meniscus and a catchlight, cloth with seams. The face
deforms, it never morphs. Grounded realistic proportions.
Plain mid-grey seamless backdrop, even frontal key with a soft fill, no
environment, no props beyond the described costume.
SUBJECT: a woman of twenty-nine at a three-quarter turn, neutral expression,
eyes to camera, defined by: face, warm brown skin, long dark waves with one
bleached front strand falling past the cheekbone, dewy makeup with a high
glossy highlight, a matched lilac athleisure set, a small clear quartz pendant
on a fine chain, a tall iced drink in a clear cup held in one hand.
no logos, no watermarks, no text.
```

---

## PART 3 — THE SEEDANCE PROMPT · 15 s

```
@image1 is the character CANDY. Keep her face, hair, the bleached front strand and her clothing exactly as shown in every frame. Do not use its background or its lighting.
@image2 is the location and the literal first frame. Build the whole world from it. Do not use its sky colour and do not place any people from it in the scene.
@image3 is the pelican, its body only. Do not use its environment.
@image4 is the phone and the short stick, how it sits in the hand. Do not use anything visible on its screen.
@audio1 drives speech timing only. The mouth follows its rhythm and stays closed whenever it is silent. Do not generate any voice.
STYLE: modern AAA open-world 3d game graphics, real-time engine render, Unreal Engine 5 quality, contemporary Miami open-world look, vertical 9:16. Lumen global illumination with colour bleed from nearby surfaces onto skin and cloth. Nanite micro-detail on facades, palm bark and paving, no LOD popping. Physically based materials, distinct roughness per surface. Humid coastal haze with depth falloff to the horizon. Filmic ACES tonemap, highlights rolling off. Real-time render feel, not an offline path-traced look: temporal anti-aliasing softness on motion, mild specular shimmer, 2 percent film grain, slight chromatic aberration and vignette at the edge. Camera motion blur on moves, per-object motion blur on fast limbs. Real-time character shader: subsurface scattering in ears and finger edges, wet eye meniscus and a catchlight, hair moving one frame behind the head, cloth with seams, sweat and dirt in the albedo. The face deforms, it never morphs. Grounded realistic proportions.
LIGHT: single low late-afternoon sun from the sea side on camera right, warm bounce off the pale sand into the shadows. Warm cream base, turquoise water behind, one recurring red element as the accent. Shadows warm blue, never pure black.
CAMERA: filmed by the subject holding a phone at arm's length, 26mm front lens with mild edge distortion. The frame is her arm, not a rig: it breathes with every step and tips when she gestures. Her eyes flick between the lens and her own screen. When the incident begins she swings the phone away in one fast blurred arc to film it, autofocus hunting once as it lands, holds it one to two seconds, then flips back to her face. Vertical 9:16 framing, eyes at 38 percent height.
SCENE: one woman sits on a low railing on a beachfront promenade in the late afternoon, filming herself on a phone while holding a pastry in her free hand, telling her stream that the universe provides for her. Exactly two subjects in the whole video, one woman and one bird, exactly two subjects.
0-4s: she sits on the railing facing the lens, the sea behind her over her shoulder, and lifts the pastry slowly into frame beside her face as she talks, turning it once. That is the only action. Mouth: speech through the full four seconds, low steady jaw amplitude, unhurried. HARD CUT.
4-8s: a large pelican lands on the railing beside her, takes the pastry from her hand in one smooth movement, and lifts off low over the sand. Neither of them moves quickly. Her arm swings the phone away to follow the bird, the focus hunts once, holds on the sand, then swings back. That is the only action. Mouth: a hard mid-word cut-off with the mouth left half-open, then speech again from the fifth second, higher jaw amplitude, faster. HARD CUT.
8-12s: she holds the phone still and looks directly into the lens with her empty hand open in her lap, palm up, the fingers relaxed, not moving. Her shoulders drop about four centimetres over the four seconds. The sea moves behind her. That is the only action. Mouth: speech through the first three seconds, low flat jaw amplitude with no rise, then closed and still. HARD CUT.
12-15s: she stands up in one movement and walks away from the railing, the arm dropping so the frame tips down to the paving and the sky leaves the shot. That is the only action. Mouth: speech in the second second only, two short openings, then closed and still.
PHYSICS: her hair moves one frame behind her head and lifts on the onshore wind throughout. The pelican's wings compress the air on the lift-off and the loose sand below moves once. Loose cloth settles after every arm movement.
CONSTRAINTS: her face, her hair with the single bleached front strand and her clothing are identical in the first frame, the last frame and every frame between. Exactly two subjects, one woman and one bird, exactly two subjects. No other person appears at any point. The pelican appears only in the second segment.
<onshore wind, distant surf, gulls far off, a single wingbeat, palm fronds>
no dialogue, no subtitles, no captions, no background music, no logos, no watermarks, no chat window, no on-screen interface.
```

---

## PRODUCTION NOTES

**Test first.** Generate 4-8s alone at 4 s before the full run. The pelican
landing, taking and leaving in one smooth pass is the whole video; everything
else is a woman sitting still. If that segment holds, the rest holds, and it
costs a quarter of a full generation.

**In the editor:** delete the generated audio track, put
`candy_pelican_15.wav` on frame 0, model SFX optional at −12 dB. Burn the
subtitles here, never in the prompt.

**TikTok cut:** open cold on 4-8s, the pelican, then cut back to 0-4s as a
two-second flashback. Same VO, reordered. It buys about a second and a half of
retention over opening on a woman talking.

**Instagram Reels cut:** identical to TikTok, but end on a hard cut so it
loops. No end card.
