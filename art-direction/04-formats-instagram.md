# 04 — INSTAGRAM: THE POSTER REELS

Instagram is the art channel. Every post is a loading-screen plate — a still
made in Nano Banana Pro, given four to seven seconds of restrained motion in
Seedance 2.5, and looped. People save these as wallpapers. Saves are the metric
that matters here, not likes.

**Two masters per drop:**

- **4:5 poster** — the feed post and the carousel page. This is the artwork.
- **9:16 reel** — the same plate re-composed taller, animated, looped.

Generate the 9:16 natively with the same prompt and a changed aspect line
rather than cropping the 4:5. A crop loses the type placement and the
composition rule that makes the poster work.

---

## THE SIX LAYOUTS

Rotate them. Six layouts across a week keeps a grid from going flat, and each
one has a different job.

### L1 — ROSTER CARD
*The core format. One character, full bleed. Runs twice a week.*

Single figure at three-quarter turn, hips at frame centre, head in the upper
third, one hand doing something characteristic. Flat ground in the character's
signature colour. Name lower left, rank numeral upper right behind the figure.
Nothing else in frame — no props that are not the character's own.

> **Composition note:** the figure must break the type's line but never cover
> it. Overlap the numeral, clear the name.

### L2 — THE PLATE
*All six, panel grid, LOCK C. Runs Sunday as the Drop.*

Six panels, two columns by three rows, one panel double-height carrying this
week's rank one. Each panel is a bust, not a full figure. Shared palette,
shared light direction. Rank numeral small in the corner of each panel. Cream
gutters.

### L3 — THE SPLIT
*Two rivals. Runs after a crossover short.*

Hard diagonal from upper left to lower right. One character each side, each on
their own signature ground colour, the two colours chosen complementary. Both
faces turned into the diagonal, both lit from the seam so the rim light reads
as one shared source. Names stacked at the bottom, separated by a slash.

### L4 — THE STRIP
*Vertical triptych. Runs when you want the world, not a face.*

Three stacked bands with cream gutters: character bust on top, a vehicle in the
middle, the location wide at the bottom. Same palette down the stack. This is
the layout that sells Sol Bay as a place rather than a backdrop, and it is the
best-performing wallpaper because it survives an app icon grid.

### L5 — THE PLATE WIDE
*Establishing art. Runs once a week, no character focus.*

Location fills the frame, one small figure at roughly 12 percent of frame
height placed on a third, back to camera. Enormous title type across the sky
band. Atmospheric perspective doing all the work. This is the post that gets
saved by people who do not follow you yet.

### L6 — THE CHYRON
*The leaderboard itself. Sunday, second slot, carousel page two.*

Six small square busts in a ranked vertical stack with the rank numeral large
to the left of each, cream rules between rows, the whole thing on one flat
ground. Deliberately plain. It is a scoreboard, and scoreboards get screenshotted.

---

## COMPLETE POSTER PROMPT — STRUCTURE

Assemble in this order. Structure matters more than length.

```
[LOCK B verbatim]
[POSTER light recipe verbatim]
GROUND: [character signature colour] flat, no gradient beyond a single soft
vertical falloff.
SUBJECT: [character role sentence from 06-registry.md]
POSE: [one sentence — what the body is doing, no appearance]
LAYOUT: [layout spec from above]
TYPE: [typography block from 03-style-locks.md, with the exact strings]
[Poster constraints block]
```

Appearance appears **once**, in SUBJECT. Never restate it in POSE. A worked
example is in `examples/ig-roster-tobson.md`.

---

## MAKING IT MOVE — THE LIVING POSTER

The reel is the poster breathing, not a scene. Restraint is the entire craft
here: the moment the figure acts, it stops being a poster and starts being a
bad video.

**Feed the still to Seedance 2.5 as `@image1` and animate only these:**

| Layer | Motion | Amount |
|---|---|---|
| Camera | Slow push-in or vertical parallax | 3–5 percent over the full clip |
| Figure | Breathing, one slow blink, hair or cloth settling | Almost nothing |
| Environment | Palm fronds, water, cloth edge, a flag | Continuous, small |
| Light | Neon flicker, a sign cycling, a slow warm-up | One event per clip |
| Grain | Print grain drifting | Constant |

**Motion prompt:**

```
@image1 is the finished poster artwork and the literal first frame. Keep its
composition, its colours, its lettering and its illustrated surface exactly as
shown in every frame. Do not add anything that is not already in it and do not
re-render it photographically.
Animate it as a living poster: a slow continuous camera push-in of four percent
over the full duration with no easing and no stop, the background plane drifting
slightly slower than the figure so a shallow parallax opens between them. The
figure breathes once, shallow, and blinks once, slowly, at around two thirds
through. Loose cloth and hair settle by a few millimetres with a one-frame lag.
The print grain drifts continuously across the surface. That is the only motion.
The lettering never moves relative to the frame and never distorts.
The last frame matches the first frame exactly for a seamless loop.
no dialogue, no subtitles, no captions, no background music, no logos, no watermarks, no on-screen interface.
```

**Duration 5 s.** Six is acceptable. Beyond seven the loop becomes visible and
the push-in runs out of headroom.

**The loop is the whole trick.** `The last frame matches the first frame
exactly` is what turns a five-second clip into an infinite wallpaper and drives
watch time past 100 percent. If a generation will not loop, take the last frame
as the new first frame and generate the return leg, then boomerang in the edit.

---

## AUDIO

No voice, ever, on a poster reel. One ambient bed under all of them:

- **Day plates** — cicadas, distant surf, one car passing, a rope tapping a mast.
- **Night plates** — a neon ballast hum, distant bass from a car, water dripping.
- **Storm plates** — rain on metal, a single roll of thunder late.

Use one library bed across a whole month so the feed has a sonic identity.
Then a single low synth pad, quiet. Instagram autoplays muted — the audio is
for the second watch, not the first.

---

## WEEKLY CADENCE

| Day | Post | Layout |
|---|---|---|
| Sun | **THE DROP** — carousel: plate + chyron | L2 + L6 |
| Mon | Roster card, this week's climber | L1 |
| Tue | Strip — world building | L4 |
| Thu | Split — whoever collided in the week's shorts | L3 |
| Fri | Roster card, this week's faller | L1 |
| Sat | Wide plate, no character | L5 |

Six posts, one carousel, one generation session. Batch all six stills in a
single Nano Banana Pro sitting so the palette stays honest across the week,
then animate them together.

---

## CAPTIONS

Short and in-world. Never explain the joke, never say "AI".

- Roster card: the character's own claim, in their voice, one line. `RANK 4. Zu Unrecht. — TOBSON`
- Drop: the six names and numbers, nothing else.
- Wide plate: a place name and a time. `PELICAN DRIVE — 04:40`

First comment carries the tags and the "which one are you" prompt. The
character replies in their own voice to the top comment. That reply is
consistently the highest-engagement action available on this format and it
costs one sentence.
