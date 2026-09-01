# SOL BAY — Art Direction Bible

A production bible for a three-platform short-form channel set in an original
GTA-6-flavoured open world. Images are made with **Nano Banana Pro**, motion
with **Seedance 2.5**. It plugs into the existing `vice-city-skit` and
`ue5-short-director` skills — same syntax, same style discipline, wider cast.

---

## THE ONE-LINE PITCH

Six mid-tier streamers live in a sun-bleached crime city where clout is the
only currency, a leaderboard decides who keeps their apartment, and every one
of them is convinced they are winning.

---

## WHAT GOES WHERE

| Platform | Format | Master | Runtime | Cadence |
|---|---|---|---|---|
| **Instagram** | Loading-screen poster reels — roster cards, grids, splits | 4:5 poster + 9:16 reel | 5–7 s loop | 5/week + Sunday leaderboard drop |
| **TikTok** | Skits, hook-first | 9:16 | 15 s | 5/week |
| **YouTube Shorts** | Skits, full beat | 9:16 | 30 s | 3/week |

Instagram is the **art channel** — it sells the world and the faces. TikTok and
Shorts are the **joke channel** — they sell the characters. One feeds the other:
a poster drops Sunday, that character carries the week's skits.

---

## THE FILES

| File | What it settles |
|---|---|
| `01-lore.md` | The city, the leaderboard, the season engine |
| `02-cast.md` | Six characters: visual lock, register, comedic engine, reference-sheet prompts |
| `03-style-locks.md` | **LOCK A** render · **LOCK B** key art · **LOCK C** grid — verbatim blocks |
| `04-formats-instagram.md` | Six poster layouts + living-poster motion recipe |
| `05-formats-shorts.md` | 15 s and 30 s beat specs, platform cuts |
| `06-registry.md` | Every `@char_` / `@loc_` / `@evt_` / `@prop_` tag with role + exclusion |
| `examples/` | Three complete, copy-paste-ready productions |

---

## PRODUCTION ORDER

Never out of order. Reversing steps 2 and 3 is what produces drift.

1. **Pick** the character, the location, the event.
2. **Write** the script — beats first, VO words second.
3. **Render the voiceover** as one continuous take, measure the WAV.
4. **Generate missing reference sheets** in Nano Banana Pro, in LOCK A, from
   the role sentences in `06-registry.md`.
5. **Build the Seedance prompt** — appearance lives only in the reference
   contract, action lives only in the timeline.
6. **Test the riskiest segment** at 4–5 s before spending the full run.
7. **Full generation**, references in fragility order, `@audio1` last.
8. **Edit**: delete the generated audio track, original WAV on frame 0.

---

## THE THREE RULES THAT ACTUALLY HOLD THE LOOK

1. **Style locks are quoted, never paraphrased.** A rewritten style block is
   the single most common cause of drift. Copy the whole thing every time.
2. **Every feature is described in exactly one place.** If `@image1` carries
   the cap, the cap appears only in the reference contract — never again in
   CHARACTERS, never in the TIMELINE. The timeline says what a character
   *does*, never what they *look like*.
3. **Lighting beats everything.** Name the motivated source and three colour
   layers — base tone across the large area, secondary tone on the subject,
   one small recurring accent. This one paragraph moves image quality more
   than every other modifier combined.

---

## CONTENT BOUNDARY

The cast are **original characters**. No real name, no real face, no cloned
voice, no verbatim quote from a real person. The energy of the real streaming
scene is studied and translated into fiction — that is parody. Anything closer
is identity theft, and it is also the fastest route to a channel strike.

The register is adult, mean and suggestive — **and postable**. Instagram,
TikTok and YouTube all demonetise or remove explicit content, so explicit
content cannot be the format. What survives the filters and still lands:
innuendo the audience completes themselves, real humiliation, physical comedy,
a character being honest by accident. That is funnier than explicitness and it
stays monetised.

Filter hygiene: no profanity in the voiceover, no anatomical vocabulary, no
threat language in prompts. Describe direction and speed, not intent — see
`05-formats-shorts.md`.
