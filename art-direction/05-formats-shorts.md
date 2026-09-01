# 05 — TIKTOK & YOUTUBE SHORTS

Same world, opposite discipline. Instagram is composed; the shorts are handheld,
cheap-looking and fast. That contrast is deliberate — the polished poster sells
the character, the ugly short sells the joke.

**Two runtimes only.** 15 s is TikTok's, 30 s is Shorts'. Do not invent
in-between lengths; the beat maths stops working.

---

## THE FOUR BEATS

Every skit, both runtimes, no exceptions.

| Beat | What happens |
|---|---|
| **1 CLAIM** | The character brags, live, to camera. Specific and checkable. |
| **2 BREAK** | Something in the world contradicts the claim physically. They cut off mid-sentence. |
| **3 BETRAYAL** | The kill. MONOLOGUE: their own honesty finishes them. DIALOG: a second character lands one flat line. |
| **4 REFUSAL** | No resolution. They leave, or the frame does. |

**If time is short, cut beat 1. Never beat 3.** Beat 3 is the video.

### Timing

| Runtime | Segments | Words | Beat map (whole seconds) |
|---|---|---|---|
| **15 s** | 4 | 26–28 | CLAIM 0-4 · BREAK 4-8 · BETRAYAL 8-12 · REFUSAL 12-15 |
| **30 s** | 5 | 55–58 | CLAIM 0-7 · BREAK 7-14 · BETRAYAL 14-26 · REFUSAL 26-30 |

Word counts at 1.9 words per second. In DIALOG the words split — the lead keeps
the clear majority, the second character gets one or two lines of maximum
force. At 30 s, run beat 3 as a slide: in aggressive, continuously quieter,
last line almost toneless.

---

## WHAT MAKES A TAKE LAND

- **One breath of escalation.** No calm setup. Hype → genuine fright →
  cover-up → self-betrayal, without a pause between them.
- **The fright is real.** The reflex noise at the BREAK is unperformed, short,
  and cut off immediately. The more sincere the fright, the funnier the
  justification that follows.
- **The betrayal is concrete.** Not *I wasn't cool about it* but *that was a
  proper little-girl noise* — an image they cannot forgive themselves for.
- **Everyone else is calm.** The world does not react. The disproportion is the
  joke.
- **No punchline on the way out.** They resolve nothing. They leave.

---

## MONOLOGUE OR DIALOG

Exactly one per skit. Neither needs a chat overlay — the character being *live*
is the motor, and it replaces the chat entirely.

**MONOLOGUE** is the default and the better take: you watch someone disassemble
themselves in real time. One voice, one VO file.

**DIALOG** when the punch has to come from outside, or when the second
character is a joke in themselves. Two voices in one VO file, plus a speaker
marker on every segment of the prompt — the audio waveform can tell the model
*that* someone speaks, never *who*.

```
7-14s: ... TOBSON speaks, DEZ listens with a flat face.
14-20s: ... DEZ speaks one short line, TOBSON's mouth is closed and still.
```

---

## CAMERA MODES

Exactly one per skit. Never mixed.

**SELFIE** — strongest at 15 s, because the phone-flip carries a whole beat.
```
filmed by the subject holding a phone at arm's length, 26mm front lens with mild edge distortion. The frame is his arm, not a rig: it breathes with every step and tips when he gestures. His eyes flick between the lens and his own screen. When the incident begins he swings the phone away in one fast blurred arc to film it, autofocus hunting once as it lands, holds it one to two seconds, then flips back to his face.
```

**OPERATOR** — for full-body reactions, two-handers, and most 30 s skits.
```
filmed handheld by an untrained friend walking, 35mm, no gimbal, visible walking bounce on every step. The operator reacts late: pans begin half a second after the subject reacts, overshoot by ten to fifteen degrees and correct back. Autofocus hunts once when the distance changes. Framing drifts low once and corrects. When the subject stops suddenly the camera carries forward a few centimetres before stopping.
```

---

## VERTICAL FRAMING

9:16 is not a cropped 16:9.

- **Eyes at 38 percent of frame height from the top.** The bottom 15 percent is
  under platform UI — nothing narrative down there.
- **Wide shots do not work vertically.** Scale comes from verticality in the
  world: stairs, towers, palms, building canyons.
- **Lateral camera moves read badly.** Push-in, tilt, vertical crane. Pan only
  along a line of sight.
- **Two figures staggered in depth, never side by side.** One person owns the
  frame; the second is a shoulder, a shadow, a reflection.
- **35–50 mm equivalent** for OPERATOR. Wider than 28 mm visibly distorts in a
  tall crop.
- **Tighter headroom.** The empty space belongs under the chin.

---

## VOICEOVER

One continuous take across the full runtime, always. The four beats are drama
*inside* one recording — never separate files, never a cut. Uploaded as
`@audio1`, last in the reference order.

- `...` for breath pauses, CAPS for volume peaks. No emotion tags in brackets.
- No profanity, no anatomical vocabulary. US-hosted filters flag both.
- Never laugh at your own joke.
- In DIALOG, both voices in the one file, with real overlap at the interruption.
- **Render, then measure the WAV, then distribute across segments.** Never
  write timings first and record to fit — that is how you get a beat 3 that
  arrives half a second late, which is the only place it must never arrive.

The model knows when to move the mouth from the **waveform**, not from text.
Loud audio moves the mouth, silence closes it. The per-segment `Mouth:` note is
insurance for the hard moments only: the mid-word cut-off and the long silences.

> **Open question, test once before your first 30 s:** one source gives 2–15 s
> as the ceiling for an audio reference (documented against Seedance 2.0). If a
> 30 s WAV will not upload, split it at a silence in the VO and check that the
> two halves still line up.

---

## THE PLATFORM CUTS

One master, three exports. Do not make three videos.

| | TikTok | YouTube Shorts | Instagram Reels |
|---|---|---|---|
| Runtime | 15 s | 30 s | 15 s |
| Opening | Cold on the BREAK, CLAIM as flashback | Linear from CLAIM | Cold on BREAK |
| Subtitles | Burned in, full | Burned in, full | Burned in, full |
| End | Hard cut on REFUSAL | Hard cut + 1 s roster card | Hard cut, loops |
| Audio | VO + SFX | VO + SFX + quiet bed | VO + SFX |

**Burn subtitles in the editor, never in the generation.** `【 】` in a Seedance
prompt produces baked-on lettering you cannot restyle, respell or localise.

**The 15 s cold open is worth building for.** Leading on the BREAK — the
alligator, the sprinkler, the pelican — buys about a second and a half of
retention over leading on a man talking. Then cut back to the CLAIM as a
two-second flashback. Same VO file, reordered in the edit.

**One extra second on Shorts.** A single roster card in LOCK B on the last
frame, held one second, cross-promotes Instagram for free.

---

## PROMPT HYGIENE

Classifiers read words, not intent. A false flag costs credits and a wait.

| Instead of | Write |
|---|---|
| `chased by`, `attack`, `panic` | direction and speed: `walks away while X moves in the same direction behind him` |
| `shot`, `shooting` (as in filming) | `segment`, `frame`, `filming` |
| `police chase` | `two patrol cars passing at speed with their lights on` |
| listing body parts | describe the clothing |
| real names, brands, logos | generic description, plus `no logos` in constraints |

**Base rule: describe what the camera sees, never what it means.** No German in
the prompt — the prompt is entirely English, the German lives in the VO, which
is external.

---

## CREDIT DISCIPLINE

Before the full run, generate the **riskiest segment alone at 4–5 s** with
identical references and style. It is nearly always the event segment: an
animal or a vehicle holding a constant motion. If that holds, the rest holds.
It costs a fifth of a full run.

Check in this order: does the event move evenly through frame → does the camera
mode read → in DIALOG, does the right mouth move per segment → does any mouth
move during a silence. The first three mean regenerate. The last one only means
sharpen the `Mouth:` note.

---

## SEGMENT CHECKLIST

- Timestamps whole seconds, gapless, ascending, one range per line, `HARD CUT.`
  between segments, five maximum.
- No `{ }` and no `【 】` anywhere. A search for quotation marks comes back empty.
- Every reference tag has a role sentence **and** an exclusion sentence.
- Every segment has a `Mouth:` note; silent ones explicitly `closed and still`.
- DIALOG: every segment has a speaker marker.
- Style lock quoted, not paraphrased.
- Lighting names a motivated source and three colour layers.
- Appearance nowhere except the reference contract.
- Subject count stated twice, matching between CHARACTERS and CONSTRAINTS.
- `@audio1` exactly the generation length, reset to zero.
- One action per segment, closed with `That is the only action.`
