# 06 — ASSET REGISTRY

Every tag with a **role** sentence and an **exclusion** sentence. The role
sentence doubles as the Nano Banana Pro generation prompt for that reference
sheet — write it once, use it in both places, and the sheet and the contract
can never disagree.

**Check every tag against this file before sending a prompt.** A tag that does
not exist here does not exist.

---

## THE REFERENCE CONTRACT

A reference image brings in **everything** that is on it — the sky, the parked
cars, the light, the people in the background. So every tag needs both halves:
what it defines, and what it must not contribute.

Upload order is weight. Most fragile first:

| Slot | Content |
|---|---|
| `@image1` | Character — the face drifts fastest, so it goes first and gets the tightest fidelity |
| `@image2` | Location — also sets the first frame and the composition |
| `@image3` | Event subject — animal, vehicle, water |
| `@image4` | Second character (DIALOG) or hero prop |
| `@audio1` | Voiceover, always last |

Budget: 50 assets — 30 images, 10 video, 10 audio. **Three to four
distinguishable subjects is the optimum.** Every one beyond that is drift risk.

---

## CHARACTERS

Full visual locks and registers are in `02-cast.md`. Role sentences repeated
here so the registry stands alone.

| Tag | Role sentence | Exclusion |
|---|---|---|
| `@char_tobson` | `defines TOBSON: face, light stubble, small tattoo on the left cheekbone, heavy blackwork neck tattoos, grey-white trucker cap with an embroidered patch, brown distressed leather jacket over a print tee.` | `Do not use its background and do not use its lighting.` |
| `@char_marla` | `defines MARLA: face, pale skin with a faint sunburn across the nose, platinum-bleached hair grown out to dark roots and shaved short above one ear, sharp black cat-eye liner, one wired earbud in the left ear with the cable hanging, chipped black nail polish, an oversized faded windbreaker in washed teal worn open over a plain white vest.` | `Do not use its background and do not use its lighting.` |
| `@char_dez` | `defines DEZ: face, dark brown skin, short fade with a shaved side part and a trimmed beard, one gold-capped upper tooth visible when he smiles, a thin gold chain, small gold hoop in the left ear, an immaculate box-fresh white tracksuit with a narrow gold stripe down the sleeve, white trainers with no creasing.` | `Do not use its background and do not use its lighting.` |
| `@char_pippa` | `defines PIPPA: face, fair freckled skin, blunt honey-blonde bob cut to the jaw, small pearl stud earrings, enormous dark tortoiseshell sunglasses pushed up into the hair, a cream linen shirt with the sleeves rolled, a quilted shoulder bag in pale rose with visibly loose stitching at one corner.` | `Do not use its background and do not use its lighting.` |
| `@char_brayden` | `defines BRAYDEN: face, heavy build, tight buzzcut with a receding hairline, a hard sunburn line across the forehead where a cap sits, wraparound sport sunglasses on a neck cord, a sleeveless red-and-white team jersey over broad shoulders, a coach whistle on a lanyard, a cheap tablet gripped in one hand.` | `Do not use its background and do not use its lighting.` |
| `@char_candy` | `defines CANDY: face, warm brown skin, long dark waves with one bleached front strand falling past the cheekbone, dewy makeup with a high glossy highlight, a matched lilac athleisure set, a small clear quartz pendant on a fine chain, a tall iced drink in a clear cup held in one hand.` | `Do not use its background and do not use its lighting.` |

**Costume variants.** Beach: TOBSON's jacket becomes `an open short-sleeved
shirt over a print tee`; DEZ's tracksuit becomes `a white linen short-sleeved
shirt and white shorts`. Storm: everyone identical but `soaked through, hair
flat to the head, fabric dark and clinging`. Generate a variant plate — never
describe a variant in the timeline.

---

## SUPPORTING CHARACTERS

Own creations, never based on a real person. Each has one function and one
speech colour.

| Tag | Role sentence | Exclusion | Tone |
|---|---|---|---|
| `@char_valet` | `defines the valet: a calm bored man in his fifties, red vest, clipboard in hand.` | `Do not use its background.` | Deadpan, American, says little, hits hard. The recurring bit — background of every third short. |
| `@char_kollege` | `defines the friend: lean young man, tank top, sunglasses pushed up on his head.` | `Do not use its background.` | Dry, annoyed, one sentence. Speaks German. |
| `@char_local` | `defines the older woman: seventies, visor cap, roller skates, entirely unbothered.` | `Do not use its background.` | Says nothing. Destroys people physically by overtaking them. A counter without words. |
| `@char_lifeguard` | `defines the lifeguard: young woman in a red one-piece and a whistle, zinc stripe across the nose, arms folded.` | `Do not use its background.` | Bored authority. One instruction, repeated. Never explains. |

---

## LOCATIONS

| Tag | Time | Role sentence | Exclusion |
|---|---|---|---|
| `@loc_promenade` | DAY | `defines the location: wide beachfront promenade, pastel deco facades on one side, pale sand and turquoise water on the other, tall palms, low railing, a red lifeguard tower in the middle distance.` | `Do not use its sky colour and do not place any people from it in the scene.` |
| `@loc_pelican` | NIGHT | `defines the location: a deco strip at night, neon signage in magenta and cyan above shopfronts, wet pavement, parked cars, palms lit from below.` | `Do not use its sky and do not place any people from it in the scene.` |
| `@loc_marina` | DAY | `defines the location: a boat marina, wooden docks, moored motorboats, cleats and ropes, masts in depth.` | `Do not use its sky colour and do not place any people or boats from it in the foreground.` |
| `@loc_parking` | DAY/NIGHT | `defines the location: a beachfront parking lot, painted bays, low kerbs, palms along one edge, a valet stand, sand blown across the asphalt.` | `Do not use its vehicles and do not place any people from it in the scene.` |
| `@loc_backstreet` | DAY | `defines the location: a residential side street behind the strip, low pastel houses, power lines, overgrown palms, cracked pavement, a fire hydrant.` | `Do not use its sky colour and do not place any people from it in the scene.` |
| `@loc_halcyon` | DAY | `defines the location: a gated white sandbar street, clipped hedges, pale render walls, a single royal palm, a paved drive with no cars, sprinkler heads set into a flawless lawn.` | `Do not use its sky colour and do not place any people or vehicles from it in the scene.` |
| `@loc_basin` | NIGHT | `defines the location: a container port yard, stacked shipping containers, a gantry crane in depth, wet concrete, chain-link fence, tall sodium mast lights.` | `Do not use its sky and do not place any people or vehicles from it in the scene.` |
| `@loc_slack` | DAY | `defines the location: a swamp edge with a wooden boardwalk on pilings, black water, cypress knees, hanging moss, dense green canopy overhead.` | `Do not use its sky colour and do not place any animals or people from it in the scene.` |
| `@loc_stripmall` | DAY | `defines the location: an inland strip mall, flat roofline, faded awnings over blank shopfronts, a cracked asphalt apron, a tall pole sign with no lettering, dry grass at the kerb.` | `Do not use its sky colour, do not use any lettering from it, and do not place any people or vehicles from it in the scene.` |

---

## EVENTS

Beat 2. **Rule: the event must contradict the CLAIM physically, or interrupt it
mid-sentence.** Action lines are written as **observation** — direction, speed,
posture, never threat. Nobody is pursued, nothing makes contact. This is both
filter-safe and funnier, because everyone else's total calm is what makes the
reaction ridiculous.

### Existing

**`@evt_alligator`** · `@loc_promenade` · against *nothing shocks me*
- *Role:* `defines the alligator: body size, hide texture, head shape, low walking gait.` · *Excl:* `Do not use its environment and do not use its pose.`
- *Action:* `an alligator walks across the paved path from the sand toward the facades at one unhurried pace, head low, in a single straight line, never changing speed or direction and never turning toward anyone.`

**`@evt_pelican`** · `@loc_promenade` · against *everyone respects me* / *abundance finds me*
- *Role:* `defines the pelican: wingspan, plumage, beak shape.` · *Excl:* `Do not use its environment.`
- *Action:* `a large pelican lands on the railing beside a person holding food, takes the food from their hand in one smooth movement, and lifts off low over the sand. Neither of them moves quickly.`

**`@evt_jetski`** · `@loc_pelican` · against *I have the best ride*
- *Role:* `defines the jet ski and its trailer: hull shape, colour, trailer frame.` · *Excl:* `Do not use its environment and do not use the towing vehicle from it.`
- *Action:* `a pickup tows a jet ski on a trailer along the boulevard at walking pace, a man sitting on the jet ski holding a drink, entirely relaxed, nodding once at the camera as he passes.`

**`@evt_airboat`** · `@loc_backstreet` · against *the weather doesn't touch me*
- *Role:* `defines the airboat: flat hull, large caged rear fan, raised driver seat.` · *Excl:* `Do not use its environment and do not use its water.`
- *Action:* `a flat-bottomed airboat drives slowly down the middle of a flooded street past parked cars, throwing a low spray to both sides, the driver seated high and looking straight ahead.`

**`@evt_monstertruck`** · `@loc_parking` · against *I always find parking*
- *Role:* `defines the lifted pickup: ride height, tyre size, paint, light bar.` · *Excl:* `Do not use its environment and do not use any branding from it.`
- *Action:* `an oversized lifted pickup stands parked diagonally across four marked bays, its owner beside it gesturing at a valet who holds a clipboard and shrugs.`

**`@evt_flamingo`** · `@loc_promenade` · against *I'm the most noticeable person here*
- *Role:* `defines the inflatable flamingo ring: size, colour, neck shape.` · *Excl:* `Do not use its environment.`
- *Action:* `a person walks along the pavement inside a large inflatable flamingo ring worn around the waist, at a normal walking pace, looking straight ahead, passing without acknowledging anyone.`

**`@evt_raccoon`** · `@loc_parking` · against *I have everything under control*
- *Role:* `defines the raccoon: size, fur pattern, mask markings, gait.` · *Excl:* `Do not use its environment.`
- *Action:* `a car alarm sounds and a raccoon climbs out from under the open bonnet of a parked car, drops to the ground and walks away without hurrying.`

### New

**`@evt_sprinkler`** · `@loc_parking`, `@loc_halcyon` · against anything about looking expensive. **The DEZ event.**
- *Role:* `defines the irrigation sprinkler head: a low brass pop-up nozzle set flush into the ground, and the shape of the fan of water it throws.` · *Excl:* `Do not use its environment and do not use its lawn.`
- *Action:* `a line of low sprinkler heads rises out of the ground one after another along the kerb and begins a slow sweeping arc across the pavement, throwing water at knee height, the sweep passing over the same ground every four seconds without changing speed.`

**`@evt_wave`** · `@loc_marina` · against *I know boats*
- *Role:* `defines the passing cabin cruiser: hull shape, white topsides, a low broad wake spreading behind it.` · *Excl:* `Do not use its environment and do not place any people from it in the scene.`
- *Action:* `a cabin cruiser passes the end of the dock at a steady speed and its wake reaches the moored boats eight seconds later, lifting them all at once so the docks rise and settle twice, everything moving slowly and together.`

**`@evt_paint`** · `@loc_backstreet`, `@loc_stripmall` · against *I know this city*
- *Role:* `defines the fresh paint: a wet glossy band of pastel colour along a low wall, with a small folding sign beside it.` · *Excl:* `Do not use its environment and do not use any lettering from its sign.`
- *Action:* `a man in overalls rolls fresh paint along a low wall at a steady rhythm, working away from the camera and never looking up, leaving a wet band behind him.`

**`@evt_iguana`** · `@loc_halcyon`, `@loc_promenade` · against *I belong here*
- *Role:* `defines the iguana: body length, dorsal crest, scale texture, tail proportion, colouring.` · *Excl:* `Do not use its environment and do not use its pose.`
- *Action:* `a large iguana lies motionless in the middle of a paved drive with its eyes open, and does not move at all for the whole segment while everything else in frame continues around it.`

**`@evt_tow`** · `@loc_pelican`, `@loc_stripmall` · against *I've got this handled*
- *Role:* `defines the tow truck: boom shape, amber beacon bar, worn paint, the lifted front wheels of the car it is carrying.` · *Excl:* `Do not use its environment and do not use any branding or lettering from it.`
- *Action:* `a tow truck pulls out of a lot with a car lifted at the front and drives past at walking pace, the driver looking straight ahead, the amber beacon turning steadily.`

**`@evt_downpour`** · anywhere · against *the weather here is perfect*. **The season's signature event.**
- *Role:* none — no reference image needed. · *Excl:* n/a.
- *Action:* `heavy rain starts everywhere in the frame at once, at full intensity from the first frame with no build, water bouncing off the pavement and running off every horizontal edge, while everyone else in the shot continues doing exactly what they were doing.`

**New events must follow Florida logic:** an animal in the wrong place, a
vehicle in the wrong environment, or someone doing something entirely normal
somewhere entirely wrong. Never violence, never injury. The action line is
always an observation.

---

## PROPS

| Tag | Role sentence | Exclusion |
|---|---|---|
| `@prop_phonestick` | `defines the phone and short selfie stick: phone size, grip shape, how it sits in the hand.` | `Do not use anything visible on its screen.` *Mandatory in SELFIE mode.* |
| `@prop_drink` | `defines the drink can: shape and colour only.` | `Do not use any branding, lettering or logo from it.` |
| `@prop_ringlight` | `defines the clip-on ring light: diameter, the ring of small emitters, the clamp and the short arm.` | `Do not use its environment and do not use its light colour.` |
| `@prop_scooter` | `defines the rental scooter: deck shape, stem height, thick tyres, kickstand.` | `Do not use its environment and do not use any branding or lettering from it.` |

---

## TAG NAMING

- Lower case, one underscore, prefix by class: `@char_`, `@loc_`, `@evt_`, `@prop_`.
- These are library names. In the prompt they become the platform's positional
  handles in upload order — `@image1`, `@image2`, `@audio1`.
- One tag, one asset, forever. If a character's costume changes permanently,
  that is a **new tag**, not an edited one. Overwriting a tag silently breaks
  every prompt already written against it.
