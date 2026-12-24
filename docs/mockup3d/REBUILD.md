# Rebuild: the 3D room as an app, step by step

Everything you need to build the room again, in Android or anywhere else, without reading 2800 lines of prototype code. **What** the features do is in [FEATURES.md](FEATURES.md), **every text, colour, form and default** in [REFERENCE.md](REFERENCE.md), the product rules in [README.md](README.md) and [`AGENTS.md`](../../AGENTS.md).

> **Status.** Nothing here is `Geplant` yet. The [open decisions](README.md#open-decisions) come first, then the [build order](#build-order). Kotlin in this file is a sketch that shows types and names; it has not been compiled.

## Contents

1. [The idea in ten sentences](#the-idea-in-ten-sentences)
2. [Architecture](#architecture)
3. [Build order](#build-order)
4. [Data model](#data-model)
5. [Where the data lives in Firestore](#where-the-data-lives-in-firestore)
6. [The 3D room](#the-3d-room)
7. [Figures](#figures)
8. [Camera](#camera)
9. [The close-up engine](#the-close-up-engine)
10. [All 17 surfaces](#all-17-surfaces)
11. [Touch](#touch)
12. [Navigation and back](#navigation-and-back)
13. [Rules and formulas](#rules-and-formulas)
14. [Time table](#time-table)
15. [Look: colours, type, shapes](#look-colours-type-shapes)
16. [Speed and battery](#speed-and-battery)
17. [Accessibility](#accessibility)
18. [Step by step: one close-up from start to finish](#step-by-step-one-close-up-from-start-to-finish)
19. [Acceptance checklist](#acceptance-checklist)
20. [Traps we fell into](#traps-we-fell-into)
21. [Keeping the documents up to date](#keeping-the-documents-up-to-date)

## The idea in ten sentences

1. There is **one screen**: a room as tall as the phone, 6.6 × 10.5 m, seen straight on, with two figures.
2. Each person has **one state out of nine**, set by hand. It decides where the figure is and how the light looks.
3. **Seven places** hold everything: fridge, picture wall, shelf, side table, lamp, window and the two figures.
4. A tap moves the **camera** until the object's surface stands square in front of you at a fixed size.
5. Exactly there, **normal UI** (buttons, fields) is laid on the surface.
6. You can **take one thing in your hand**; there is no third level.
7. Closing runs the same thing backwards, **one step at a time**: a tap beside it is enough.
8. The room's look is **data**: 19 pieces, each with a form, a material and colours.
9. The couple shares room, content and states; the look of the interface belongs to each phone.
10. Nothing measures the partner: no last seen, no read receipts, no streaks.

## Architecture

```mermaid
flowchart LR
    subgraph shared [Shared, Firestore]
        P[presence] --- R[room] --- C[content: letters, notes, moments …]
    end
    subgraph device [This phone, DataStore]
        S[settings] --- D[drafts]
    end
    shared --> VM[RoomViewModel]
    device --> VM
    VM -->|RoomUiState| Scene[Scene: furniture, figures, light]
    VM -->|RoomUiState| Bars[Header, bottom row]
    VM -->|StationUiState| St[Close-up content]
    Scene -->|tap on object| VM
    St -->|events| VM
    Cam[Camera controller] --> Scene
    Cam -->|four corners| St
```

| Module | Job | In the prototype |
| --- | --- | --- |
| Catalogue | Which pieces exist, their forms, materials, details | `CAT`, `ITEMDEF`, `PRESETS`, `PAL` |
| Builders | Turn a piece's data into a mesh | `BUILD[id]`, `movable()`, `rebuild(id)` |
| Figures | Body, clothes, props, poses, walking | `person()`, `spot()`, `animFigure()` |
| Navigation grid | Ways around the furniture | `buildNav()`, `route()` |
| Camera | Spring in the room, flight to an object | `view`, `goal`, `resetCam()`, `fly()` |
| Close-up engine | Knows no single object; reads a description | `STATIONS`, `ST`, `poseOf()`, `placeWin()` |
| Programs | Title and body of each app | `PROG`, `def(id, title, body)` |
| Overlays | Toast, tour, photo mode, lock screen, widgets | `toast()`, `tour()`, `openLock()` … |
| State | Load, migrate, save | `DEF`, `load()`, `save()` |

**Suggested packages** (follow section 4 of `AGENTS.md`): `domain/room/` (state, catalogue, rules: pure Kotlin with unit tests), `data/repository/` + `remote/mapper/` (Firestore), `ui/screens/room/` (`RoomScreen`, `RoomViewModel`), `ui/screens/room/scene/` (renderer), `ui/screens/room/station/` (engine and one file per object).

**Three rules keep it simple:**

- The scene only **reads** state. A tap sends an event, the state changes, the scene follows.
- The engine never contains an object's name. A new object is a new entry.
- Everything in `domain/room/` works without a screen, so the hard parts (moon, ways, dates, matching) are tested without a phone.

## Build order

Each step runs and can be shown. Do not start a step before the one above it feels right.

| Step | Build | Finished when | Read |
| --- | --- | --- | --- |
| 0 | **Rendering spike:** the empty room with a sofa in Compose Canvas (isometric) and in Filament/SceneView | You decided by APK size, start time, frame rate on a mid-range phone, widgets | [README](README.md#building-it-in-android) |
| 1 | `domain/room`: states, catalogue, default room, settings, load and save | Unit tests: an unknown field or a wrong type falls back to the default | [Data model](#data-model) |
| 2 | Room shell, light, all 19 pieces in their **first** form | Looks like [`room.png`](screenshots/room.png) | [The 3D room](#the-3d-room) |
| 3 | Camera: turn, zoom, move, reset | Never shows a wall from behind | [Camera](#camera) |
| 4 | Figures, nine states, walking, door | Every state looks like its [picture](FEATURES.md#figures-and-states) | [Figures](#figures) |
| 5 | Header, bottom row, names, highlight, touch | A tap 24 dp beside a small object hits it | [Touch](#touch) |
| 6 | **Close-up engine with the letter** (the hardest object, so it proves the engine) | [Checklist](#acceptance-checklist) passes for it | [The close-up engine](#the-close-up-engine) |
| 7 | Status, fridge, calendar, moments: what the Android app already has, plus states | Uses the existing repositories | [Data in Firestore](#where-the-data-lives-in-firestore) |
| 8 | Decorating with all forms, drag, undo | Every close-up still works with every form | [FEATURES](FEATURES.md#decorating) |
| 9 | The remaining objects, one by one, simplest first: plant, lamp, window, parcels, „Wir“, close, shelf, games, dates, suitcase, map | Each one passes the checklist before the next begins | [All 17 surfaces](#all-17-surfaces) |
| 10 | Visit day, tour, photo mode, widgets | | [FEATURES](FEATURES.md) |

If you want the shortest useful version: steps 0–7. That is a room that shows how the other is, a letter, notes, the countdown and your moments.

## Data model

One object, saved as JSON under `cb3d.v3`. **Loading is forgiving:** start from the defaults, copy a saved value only if its type matches, repair lists, move past dates on. Never crash on old data.

`by` is `noah` or `mila` in the prototype; in the app it is the auth UID. Dates are ISO days (`2026-12-25`). A text of the sample data is a pair `[de, en]`; a text typed by a user is a plain string.

### Content

| Field | Type | Default | Limits and meaning |
| --- | --- | --- | --- |
| `status` | `{noah, mila}`: state id | `zimmer` | One of the nine [states](REFERENCE.md#states) |
| `until` | milliseconds | 0 | When your state falls back to `zimmer`; 0 = never |
| `names` | `{noah, mila}` | Noah, Mila | 2–30 characters |
| `meet` | day | 2026-12-25 | Next visit; today … +2 years |
| `visits` | list of `{d, t, v, m?}` | 3 | Past visits: date, place, picture |
| `visitSeen` | day | – | The visit day already played for this date |
| `after` | day | – | Last visit; the suitcase stands packed for 2 days |
| `wishes` | 3 booleans | – | Your hearts on the wish list |
| `packWish` | list of strings | empty | ≤ 5 wishes, ≤ 60 characters |
| `wake` | `{noah: [up, sleep], mila: …}` | 7, 23 | up 4–12, sleep 18–26 (26 = 2:00) |
| `cyc` | `{who, mode, len, fert, quiet, days, wish, share, rem}` | Mila keeps it | Cycle calendar. `mode` = `zyklus`, `wunsch`, `schwanger`, `pause`; `len` = cycle length until one is known (28); `share` = `{phase, next, fert, mood}`; `rem` = `{per, fer, pill, log}`; `days` = list of `{d, f, s, m, …}` or `null` for the sample: `f` bleeding 0–4, `s` symptoms, `m` mood (lists of indexes), optional `e` energy, `w` sleep, `z` discharge, `x` sex, `p` pill, `o`/`g` tests, `t` temperature 35–40, `n` note ≤ 200, `end` = 1 when the period was ended by hand |
| `news` | `{mail, boxes, photos}` | | Something unseen lies on this object |
| `traces` | `{photos, games, list}` | | Left on purpose by the partner; cleared after your visit there |
| `morning` | boolean | false | A note lies on the pillow |
| `letters` | list of `{d, by, t, enc?}` | 3 | `t` ≤ 600; `enc` = `{m: momentId}` or `{f: 1}`; newest last |
| `drafts` | `{mail, enc, air, moment, list, neu, card, wrap, cap}` | empty | Unsent input. Belongs to the **phone**, not to Firestore |
| `list` | list of `{t, c}` | 3 | Main note; `t` ≤ 60, `c` = ticked |
| `lists` | list of `{id, t, items}` | 1 | ≤ 3 more notes, name ≤ 30 |
| `noteAt` | `{noteId: [x, y]}` | – | Place on the door; x 12–112, y 140–600 |
| `word` | string | BALD | ≤ 8 of A–Z ÄÖÜß ♥ |
| `cook` | list of food ids | 2 | What is in the fridge |
| `moments` | list of `{id, t, v, m, img?, by, h, d, place?, lines?}` | 6 | `t` ≤ 80; `v`/`m` = drawn view and light, `img` = JPEG; `h` hearts; `lines` = one line per person ≤ 60; `place` = `{name, lat, lng}` or `null` = deliberately none |
| `wishPlaces` | list of ids | 1 | Wish pins, from date ideas |
| `own` | list of `{t, tm}` | empty | Your date cards; `t` ≤ 60, `tm` = `h` half hour, `a` evening, `w` weekend |
| `plan` | list of `{i, t}` | empty | Agreed dates (icon, title) |
| `stubs` | list of `{t, d}` | 1 | Past dates; the first 6 are shown |
| `book` | list of `{d, q, noah, mila}` | 3 | Answered questions of the day; answer ≤ 200 |
| `slips` | list of `{at, by, t}` | 1 | Note between pages; `at` = page, ≤ 140, one per page and person |
| `breath` | list of `{by, d, p}` | 1 | Drawing on the glass: ≤ 40 strokes, each ≤ 400 numbers x, y from 0 to 1; valid only on day `d` |
| `packed` | list of `{w, p, r, e}` | empty | Own parcels: tag ≤ 40, paper, ribbon, content `{t}` ≤ 200, `{m}` or `{f}` |
| `capsules` | list of `{t, text, date, by, hint?}` | 2 | title ≤ 60, text ≤ 400, hint ≤ 16; date ≥ tomorrow |
| `pressed` | number | 1 | Pressed blossoms left |
| `bloomAt` | day | – | Day of the last picking; blooms again when it is past |
| `presets` | list of `{name, items}` | empty | ≤ 6 saved rooms, name ≤ 24, the oldest drops out |

### `room`

| Field | Type | Meaning |
| --- | --- | --- |
| `items` | `{itemId: {form, color, mat, …}}` | [Catalogue](REFERENCE.md#furniture-catalogue) and [defaults](REFERENCE.md#default-room) |
| `pos`, `rot` | `{itemId: [x, z]}`, `{itemId: angle}` | Only for moved pieces; the angle is in radians, always a multiple of 45° from the start |
| `look` | `{noah, mila}` | [Hair, clothes, skin …](REFERENCE.md#colours-and-figures) |
| `view`, `twoSkies` | id, boolean | Window |
| `pet` | `katze`, `hund`, `keins` | |
| `season`, `lights`, `party` | booleans | Winter, fairy lights, party decor |
| `water` | 1–6 | Level of the plant |
| `opened` | boolean | A parcel was opened |
| `boardMatch` | date idea or `null` | The card pinned in the room |
| `wall` | list of moment ids or `null` | Which moment hangs in which frame; `null` = the newest |

### `set`

All 32 device settings with their defaults are in the [reference](REFERENCE.md#settings-and-their-defaults), what they do in [FEATURES.md](FEATURES.md#settings). They belong in DataStore.

```kotlin
// Sketch, not compiled
enum class RoomState(val id: String, val light: Light) {
    IN_ROOM("zimmer", DAY), ONLINE("online", DUSK), WORKING("arbeit", DAY), COOKING("kocht", DAY),
    READING("liest", DAY), NEEDS_CLOSENESS("naehe", DUSK), OUT("unterwegs", DAY),
    ASLEEP("schlaeft", NIGHT), AWAY("weg", NIGHT)
}
@Immutable data class RoomItem(val form: String, val color: String, val material: String? = null,
    val details: Map<String, String> = emptyMap(), val x: Float? = null, val z: Float? = null, val turns: Int = 0)
@Immutable data class RoomUiState(val own: RoomState, val partner: RoomState, val items: Map<ItemId, RoomItem>,
    val news: Set<StationId>, val traces: Set<StationId>, val visit: VisitStatus, val open: OpenStation?)
```

## Where the data lives in Firestore

A proposal that fits the free Spark plan and the existing schema (`FirestoreSchema.kt`). Existing collections are reused.

| Path under `spaces/{id}` | Fields | Who writes | Feature |
| --- | --- | --- | --- |
| `presence/{uid}` | `state`, `until` | only that person | States. **No timestamp of the change** |
| `room/current` | `items.{itemId}.*`, `looks.{uid}`, `view`, `twoSkies`, `pet`, `season`, `lights`, `wall` | both, field by field | Decorating |
| `presets/{presetId}` | `name`, `items` | both | Saved rooms |
| `memories/{id}` **exists** | + `place`, `lines.{uid}`, `hearts` | both; a line only by its author | Moments, map, backs |
| `notes/{id}` **exists** | + `door` = `{x, y}` | both | Fridge notes. The four on the door are the pinned ones |
| `settings/fridge` | `word`, `cook` | both | Magnet word, next meal |
| `reunion/current` **exists** | + `wishes.{uid}` | both; own entry | Calendar |
| `visits/{id}` | `date`, `place` | both | Stamps, snow globes |
| `settings/rhythm` | `wake.{uid}` = `[up, sleep]` | own entry | *Beide wach* |
| **not here:** `users/{uid}/cycle/{day}` | the day entries of `cyc` | **only the keeper reads and writes** | Cycle calendar |
| `cycleShared/{uid}` | only the released values: `day`, `phase`, `next`, `fertile`, `mood`, `wish` | the keeper; both read | What the partner sees. A switch turned off deletes its field |
| `letters/{id}` | `text`, `from`, `sentOn` (day), `visibleFrom` (day), `memoryId` or `flower` | sender, once | Letters; airmail = `visibleFrom` tomorrow |
| `gestures/{id}` | `type`, `from`, `knock` (≤ 24 times) | sender; the receiver deletes it after playing, and the sender's screen never mentions that | Hug, poke, ping, knock, gifts |
| `questions/{day}/answers/{uid}` | `text` ≤ 200 | that person, once | Question of the day, our book |
| `questions/{day}/slips/{uid}` | `text` ≤ 140 | that person | Notes in the book |
| `dates/{ideaId}` | `yes.{uid}`, `title`, `length`, `place`, `state` = open, agreed, done, `doneOn` | own vote; both | Dates, stubs, wish pins |
| `suitcase/current` | `items`, `wishes` | the traveller packs, the other one wishes | Suitcase |
| `plant/current` | `level`, `pickedOn`, `pressed.{uid}` | both, in a transaction | Plant |
| `parcels/{id}` | `label`, `paper`, `ribbon`, `text`/`memoryId`/`flower`, `hint`, `from`, `opensOn` | sender; that you opened it stays on your phone, or the sender would get a read receipt | Parcels, capsules |
| `breath/{uid}` | `strokes`, `day` | that person | Glass; ignored when `day` is not today |

**Rules worth writing down before the first line of code:**

- **Do not store what nobody may see.** *Invisible* writes `weg` and keeps the real state on the phone. Do not write an "opened at" for letters, parcels, slips or traces. Firestore itself keeps `updateTime` per document; never read it in the UI.
- **Locked means locked on the server.** The partner's answer to today's question must be refused by the rules until your own document exists (`exists(…/answers/$(request.auth.uid))`); the text of a capsule belongs in a sub-document that can only be read from `opensOn` on.
- **The cycle is health data** (GDPR Article 9): ask for separate consent, keep everything unshared until a switch is turned on, and delete it with the account. Firestore rules are combined with *or*, so the generic member rule under `spaces/{id}` would let the partner read any entry stored there. The entries therefore live under `users/{uid}`, and that path needs its own rule for the owner only. Nothing about it goes to analytics or crash reports.
- **Merge field by field**, never replace the whole room, or two people decorating erase each other.
- **Local first:** the change shows at once, the write follows, a failure shows a message and takes it back, as the app does today.
- **No push backend:** never promise "jetzt gerade". A knock is played when the app is open.
- New paths fall under the generic member rule in `firebase/firestore.rules`; the ones with "own entry" need a rule like the one for `reunion`.

## The 3D room

Units are metres. x runs right along the back wall, z runs towards the viewer, y is up. The room is a box with an open front, and you look straight into it from there.

| Part | Numbers |
| --- | --- |
| Inside | x −3.4 … 3.2, z −3 … 7.2; about 6.6 × 10.5 m, close to the shape of the display between header and bottom row |
| Floor, back wall | 24 m wide, the floor 17 m deep, the back wall 14 m high: they run past every screen edge, so there is never a backdrop to be seen |
| Side walls | Planes that are visible from inside only; when the room is turned they never cover it |
| Door | Back wall, x = −2.9; figures step out at z = −2.62 |
| Window | Back wall, centre (0.2, 2.55) |

```
                 back wall (z = -3)
   door   shelf      WINDOW         picture wall
 +--------------------------------------------------+
 | tree  suitcase     SOFA           stove | fridge |
 | plant                                            |
 |                                                  |
 | lamp         rug, coffee table        side table |
 |                                          parcels |
 |                                                  |
 | armchair            pet                          |
 |                                            desk  |
 +--------------------------------------------------+
            you look from here, straight on
```

| Movable piece | Starts at x, z | | Fixed piece | Position |
| --- | --- | --- | --- | --- |
| `lampe` | −2.7, 2.3 | | `kueche` fridge | x = 2.72 |
| `post` side table | 2.5, 1.45 | | `regal` shelf | back wall, x = −1.83 |
| `paeckchen` | beside the side table | | `rahmen` pictures | back wall, x = 2.25, y 3.16 |
| `sessel` | −2.1, 4.5 | | `karte` map | back wall, 2.5, 3.72, at .5 |
| `schreibtisch` | 2, 5.1 | | `wir` cabinet | back wall, 2.07, 1.76, at .42 |
| `pflanze` | −1.98, .62 | | `kalender` | fridge door, 2.86, 1.44, at .27 |
| Pet | .1, 4.3 | | `pinnwand` | fridge door, 2.79, .62, at .17 |
| | | | Suitcase | −1.86, 0, −1.78 |
| | | | Winter tree | −2.84, −1.05 |

**Small copies instead of more walls.** Calendar, pinboard, map and cabinet are built at full size in their own coordinates and then hung as a scaled group: `hang(id, origin, k, turn, position)`. `surfIn()` puts the surface of the close-up through the same matrix, so the camera simply flies closer and the UI does not know how small the thing is. A new form of the piece, or another fridge, only calls `hangAll()` again.

- **Moving:** x stays in −2.95 … 2.8, z in −2.55 … 5.2, both snap to 0.25. If the footprint overlaps another piece by more than 0.04, search rings of 0.25 up to 2.5 m for the nearest free place.
- **Every form returns its measures** (seat height, top edge, reading height of the books, the face of the lamp). Poses and close-ups use only these, never the form's name. This is what keeps 60 forms working with 17 close-ups.
- **Materials:** fabric, velvet, leather, wood, painted, metal, terrazzo, glass: small canvas textures (stripes, grain, herringbone …) tinted with the chosen colour, plus roughness and metalness.
- **Light:** one sun with shadow, one sky light, one lamp. Values per mood are in the [reference](REFERENCE.md#light); blend between them. `night` also lifts the glow of windows, fairy lights and the lamp.

All forms side by side: [furniture](FEATURES.md#all-pieces-and-their-forms).

## Figures

About 1.3 m tall, large head, built from capsules and spheres.

| Part | Shape | Position |
| --- | --- | --- |
| Body | Capsule r .21, length .2 | y .6 |
| Head | Sphere r .21, eyes r .028 at x ± .075, z .195 | y 1.04 |
| Arms | Capsule r .06, length .26; hand r .058 | shoulder ± .25, .74; turn around the shoulder |
| Legs | Capsule r .075, length .24 | hip ± .1, .36 |
| Extras | 6 hairstyles, 3 glasses, beanie, scarf, earrings, skirt, hood, cardigan | hidden or shown |
| Props | phone, cup, book, laptop, blanket, bag | shown by state |

**Poses** (`spot()`); angles in rad, "you / partner":

| State | Place | Body |
| --- | --- | --- |
| `zimmer` | Sofa, x −.25 / .65, z −2.2, seat height of the form | legs −1.5 |
| `zimmer`, both in | closer: x −.05 / .45 | plus a cup each |
| `online` | standing, x −.85 / 1, z 1.45 / 1.6 | right arm −1.05, head .22 |
| `arbeit` | on the desk chair | both arms −1.1, typing sway .07 at 14 rad/s |
| `kocht` | at the stove, x 1.45 / .9, z −1.85, turned 2.2 | arms −.9, −1.2, stirring .18 at 5 rad/s |
| `liest` | in the armchair; if both read, the partner stays on the sofa | arms −1, head .2 |
| `naehe` | sofa | head .28, arms −.7, cloud above |
| `unterwegs` | by the door | bag |
| `schlaeft` | lying on the sofa, z −2.45 / −2 | turned π/2, eyes closed, blanket grows in .7 s |
| `weg` | walks out, then 30 % visible on the sofa | |
| hug | rug, x .18 ± .26, z 1.5, facing each other | arms −1.35 |
| hold | hand in hand, swinging .16 at 1.9 rad/s | |
| lean | sofa, tilted ± .2 | |

**Walking.** 27 × 34 cells of .25 m from x −3.4, z −3; a cell is blocked if a footprint (plus .16 m) covers it. A* over the cells, then drop every corner that a straight line can skip. Speed = max(3 m/s, length / .75 s), so no walk takes longer than .75 s. Legs swing .6 · sin(7.5 · distance). Walk only if the target is more than .6 m away, otherwise blend.

**Leaving:** walk to the door, open it, step out while fading (.45 s), close it, show the shadow on the sofa. **Returning** runs the other way.

## Camera

| Value | Number |
| --- | --- |
| Field of view | 30° vertical at the 412 × 915 design size |
| Rest | yaw 0, pitch .7 rad, looking at (−.1, .8, z); distance `baseR` and z are **searched**, not fixed |
| Fit (`fitRoom`) | The nearest distance (26 halvings between 6 and 90) at which the room's width of 6.36 m fits between the screen edges, the height 3.95 m on the back wall stays below the header and the floor at z = 4.6 stays above the bottom row; z then centres it. While decorating the tray replaces the row |
| Limits | yaw ± .35, pitch .45–1.05, distance .55–1.15 × `baseR`, target x −2.4 … 2.2, z −2.2 … 4.6 |
| Drag | yaw −.003 rad per px, pitch +.003 per px |
| Wheel | .01 per step |
| Spring | critically damped, stiffness 130 (320 with *Kurz*): `v += (k·(goal − x) − 2·√k·v)·dt` |

Position = target + distance · (cos pitch · sin yaw, sin pitch, cos pitch · cos yaw).

**Every phone is filled.** Up to 520 px window width the page is as wide as the window: the virtual screen is 412 to 600 wide and up to 1010 high, whatever has the same shape as the device. Close-ups keep their 412 px design and stand in the middle. On anything wider the phone is drawn as a phone.

## The close-up engine

The one idea that makes everything else simple: **an object describes its surface, and the engine derives the camera.**

```mermaid
stateDiagram-v2
    [*] --> Room
    Room --> Flying: tap (540 ms)
    Flying --> Open: controls visible 110 ms before the end
    Flying --> Flying: other target, or back
    Open --> InHand: take one thing (320 ms)
    InHand --> Open: put back (220 ms)
    Open --> Flying: swipe sideways to the next thing of the place, or back to the place it was opened from
    Open --> Returning: back
    Returning --> Room: camera at the angle you had
```

**1. Describe the surface:** centre `c`, `yaw` and `pitch` of its normal, size `w` × `h` in metres. For the screen: how wide it shall be (`px`) and where its centre goes (`at`).

**2. Derive the camera.** With S = 915 (screen height), W = 412 and focal factor F = 1 / (2 · tan 15°) = 1.866:

```
u = (cos yaw, 0, −sin yaw)                                   right on the surface
v = (−sin yaw · sin pitch, cos pitch, −cos yaw · sin pitch)  up on the surface
k = px / w                                                   pixels per metre
distance = F · S / k
target   = c + u · (W/2 − at.x)/k + v · (at.y − S/2)/k
```

The camera looks along the normal, so the surface appears without any perspective distortion, exactly `px` wide.

**3. Fly.** 540 ms (250 short), progress q from 0 to 1: `ease = 1 − (1 − q)³ · (1 + .6 q)`. Interpolate yaw (the short way round), pitch, distance and target. At the same time the lens moves from the picture of the room to the middle of the screen.

**4. Lay the UI on it.** Project the four corners of the surface. While flying, stretch the UI onto them with a perspective matrix (homography from four points; CSS `matrix3d`, in Compose `Matrix.setPolyToPoly` or a `graphicsLayer`). Once it stands still, use **plain whole-pixel coordinates**: text stays sharp and touch is exact.

**5. Clear the view.** Shoot 5 × 5 rays at the surface. What they hit first and does not belong to the object fades out within 150 ms. Fade **copies** of the materials, otherwise every other object with the same material fades too.

**6. Let the object act.** `enter`: flap opens, notes grow. `leave`: the same backwards. Each part remembers its rest pose once; any later movement replaces a running one, so tapping wildly never leaves a crooked calendar.

**7. In your hand.** The thing grows from its place to the reading size and returns there (FLIP). Focus moves to its title and back.

**8. Go back** to the exact camera from before. Everything faded returns, the copies are thrown away.

| Field of a station | Meaning |
| --- | --- |
| `item`, `own()` | Which meshes belong to it; a tap that hits none of them is a tap beside it |
| `free` | There is no object to miss (the shelf fills the screen): every tap that is not on a button is beside |
| `surface()` | Centre, angles, size; asked again after every change of form |
| `px`, `at` | Width and centre on the screen ([table](REFERENCE.md#close-ups)) |
| `place` | Name on the way-back button |
| `build(box, state)` | The UI on the surface |
| `up(box, key, state)` | The thing in your hand |
| `prep`, `enter`, `cover`, `leave`, `away`, `shut` | Movement of the object before, on arrival, while something is held, on leaving |
| `fade()` | Things that always make way |
| `dim`, `bg` | Darken the room (lamp .86) or set the backdrop |
| `solo(key)`, `full(key)`, `still(key)` | The held thing hides the surface, fills the screen, or allows no gestures |

**In Compose.** `StationHost(spec, progress) { content }` with one `Animatable` for the progress. Predictive back drives the same value backwards (`PredictiveBackHandler` gives 0 … 1), so the object can be pushed away with the thumb; letting go finishes or returns. Without real 3D, keep steps 3 to 8 and use a **container transform** from the object's bounds: the drawing of the object grows to the reading size, the content fades in at the end.

## All 17 surfaces

Widths and screen centres are in the [reference](REFERENCE.md#close-ups). Numbers in metres; "of the form" means the form reports it.

| Station | Centre of the surface | yaw, pitch | w × h |
| --- | --- | --- | --- |
| `status` | your own head, .12 lower | your direction, ± .8 at most, .1 | 1.15 × 1.04 |
| `near` | between the two heads, .12 lower | the partner's direction, ± .8 at most, .1 | max(1.25, distance + .75), alone 1.15 |
| `ping` | face of the lamp shade, of the form | 0, 0 | of the form |
| `mail` | side table's top + .0955 | table's rotation, 90° (from above) | .55 × .4 |
| `list` | 2.72, 1.1, −2.26 | 0, 0 | .66 × 1.5 |
| `calendar` | hung: −1.7, 2.5, −2.92 before scaling | 0, 0 | .8 × 1.12, times .27 |
| `morning` | card on the pillow, seat height of the form | 0, 90° − tilt | .24 × .23 |
| `games` | centre of the table top, of the form | 90°, 90° (from above) | 380/k × 460/k, k of the form |
| `quiz` | hung: book row at eye level + .33, of the form | 0, 0 | 1 × .66 |
| `dates` | hung: −2.872, 2.45, 1.6 before scaling | 0, 0 | .75 × 1.4, times .17 |
| `photos` | 2.25, 3.16, −2.9 | 0, 0 | 1.27 × 2.4 |
| `map` | hung: −2.738, 2.41, 1.6 before scaling | 0, 0 | 1.86 × 3.9, times .5 |
| `suitcase` open | in the case: 0, .2, −.19 | 0, 1.25 | .62 × .86 |
| `suitcase` closed | in the case: 0, .4, .132 | 0, 0 | .5 × .66 |
| `us` | hung: 0, 0, .082 before scaling | 0, 0 | .78 × 1.52, times .42 |
| `plant` | plant, .62 high | 0, .1 | .9 × 1.25 |
| `boxes` | stack, .34 high | 0, .45 | .94 × .78 |
| `window` | the pane, of the form | 0, 0 | of the form |

## Touch

| Case | Rule |
| --- | --- |
| Tap or drag | Below 6 px it is a tap |
| Tap | Ray into the scene; if it hits nothing useful, the nearest object within 24 px |
| Long press | 520 ms without moving |
| Double tap | Within 320 ms: reset the camera |
| Pinch in a close-up | Below .72 of the start: one step back |
| Swipe in a close-up | Down more than 90 px, from anywhere that neither scrolls nor drags: back. Sideways more than 90 px and twice as far as down: next thing of the same place (`GROUPS`) |
| Tap beside | Pressed **and** released within 10 px, on neither the paper in your hand nor the object, more than 14 px away from any button, not during a flight: back. If a field had the focus on a touch screen, it only loses it |
| Drag a note | From 8 px |
| Tear a page | 70 px |
| Swipe a date card, a picture | 60 px |
| Close a picture | 110 px down |
| Shake a parcel | Two changes of direction of more than 14 px each |
| Circle a date | Closed loop of at least 9 px, the day nearest to its centre |

## Navigation and back

One screen, no navigation graph. Back always does the first of these that applies, **exactly one step**:

1. end the tour
2. leave photo mode
3. close an overlay (lock screen, widgets, introduction)
4. put back what is in your hand
5. put away the bottom row called in a close-up
6. leave the close-up: to the place you came from (`ui.via`: calendar → fridge), otherwise to the room; leave a page
7. leave decorating
8. leave the app

Button, Escape, tap beside, swipe down, pinch and the system's back all end in the same function (`goBack()`, `leave()`), so they cannot drift apart. In the browser one history entry exists while anything is open; `popstate` runs one step and sets the entry again if something is still open. Only from the quiet room does Back leave the page.

**Where things belong** is one table (`GROUPS`): the first of each group is the place, the others lead back to it when opened from there. `ROW` holds the bottom row in its order.

A sequence that is playing (visit day, lights out) is skipped by a tap. Keep the open object and the held thing in `SavedStateHandle`, so turning the phone or a process death brings them back.

**Deep links** open a station directly ([list](REFERENCE.md#deep-links)); map them to `couplebubble://room/{station}` in the existing `DeepLinkTarget`.

## Rules and formulas

All of these are pure functions. Write them first, with tests.

| Topic | Rule |
| --- | --- |
| Days together | days since the anniversary + 1 (the first day is day 1) |
| Milestones | day 1, 100, 500, 1000 and every full year |
| Days to the visit | whole days, never below 0; ≤ 0 = visit day |
| Suitcase | packed things = clamp(8 − days, 0, 7); visible from 1 |
| Way home | 2 days after the visit |
| Past date | becomes a visit (if the day was played and lies at most 2 days back); in the demo the next visit moves to today + 6 |
| State expires | at `until`, back to `zimmer`, also after a restart |
| Seen state | what the partner sees = `weg` if invisible, otherwise the state |
| *Ein Jahr her* | same day in an earlier year, ± 3 days |
| Period | days with bleeding ≥ light, gaps of at most two days inside; spotting does not start one |
| Cycle length | average of the last six lengths between 15 and 60 days, otherwise `len`; period length likewise, otherwise 5 |
| Next period | last start + average; if that is past, it is expected from today on. Uncertainty = half the spread, rounded up, at least 1 day; 3 days with fewer than two cycles |
| Ovulation, fertile days | 14 days before the next start; fertile = that day and the five before |
| Pregnancy | week = whole weeks since the last start + 1; due date = last start + 280 days |
| Hint to see a doctor | average below 21 or above 35 days, spread above 9, or period longer than 8 days |
| Match | both said yes; the wish place appears if the idea has one |
| This or That | equal / 4 · 100 %, texts from 75 and from 50 |
| Plant | level 1–6; blooms at 6 if not picked today |
| Lines per note | [table](REFERENCE.md#other-small-tables) by number of notes |
| Greeting hearts | 10 + 18 · charge (0 … 1 over 900 ms) |
| Distance | great circle (haversine), rounded |
| Place name | nearest of 57 cities: < 25 km its name, < 120 km „bei …“, else free text |
| Day light in a window | 7–17 day, 17–20 dusk, else night, by the city's own clock |
| Contrast of an accent | keep the hue, saturation ≤ .85, move lightness by .02 until text has 4.5 : 1 on the background; text on it is white or `#0F172A`, whichever contrasts more |

**Moon** (error below 1°). With d = days since 2000-01-01 12:00 UTC, all angles in degrees:

```
D = 297.8501921 + 12.19074912 d     M = 357.5291092 + .98560028 d     m = 134.9633964 + 13.06499295 d
angle = D + 6.289 sin m − 2.1 sin M + 1.274 sin(2D − m) + .658 sin 2D + .214 sin 2m + .11 sin D
lit   = (1 − cos angle) / 2          0 = new, 90 = first quarter, 180 = full
```

**Night on the map.** Mean anomaly g = 357.529 + .98560028 d; ecliptic length l = 280.459 + .98564736 d + 1.915 sin g + .02 sin 2g; tilt 23.439°. Declination = asin(sin 23.439 · sin l). Longitude of the sun = right ascension − (280.46062 + 360.98564737 d). For each longitude the border lies at latitude atan(−cos(lng − sunLng) / tan(declination)).

**Map.** Web Mercator, latitudes −57 to 80, world at most 30 000 px wide. Pins closer than 44 × 48 px stack; a tap zooms in if they lie more than 45 km apart, otherwise it opens the pictures. Land and borders are Natural Earth 1:50m, rounded to .1° (about 10 KB).

**Paths of the puzzle, map thread, laces:** plain quadratic curves; see `pieceCv`, `drawMap` in `index.html`.

## Time table

| ms | What |
| --- | --- |
| 150 | fade with reduced motion; clearing the view |
| 220 / 320 | put back / pick up |
| 240 | flip a sign |
| 250 / 540 | flight short / full |
| 260 | one flash of a knock |
| 300 | hold before a hug stays; pull a ribbon |
| 420 | turn a page, tear a sheet, fold a letter, open the fridge, roll the map |
| 480–500 | unfold a letter (130 + 210 + 210, overlapping), then a line of ink every 450 |
| 520 | long press; fly on the map |
| 700–750 | longest walk |
| 800 | two wrong cards turn back |
| 900 | charge the lamp; press a blossom |
| 1300–1400 | show an answer, then turn the page |
| 2000 | names on arrival |
| 2800 / 7000 | message / message with undo |
| 4000 | hug after a short tap |
| 4800 | one step of the tour |
| 5000 | one picture of the slide night |
| 6900 | visit day |
| 7000 | lights out |

## Look: colours, type, shapes

Tokens for both themes are in the [README](README.md#design-system) and match the app's Material theme. Room specials:

- **Paper stays paper**, also in the dark theme, only dimmed: `#FFFDF6` with ink `#2A2320` by day, `#E4DAC6` with `#241D19` in the dark theme. Contrast is checked against the paper, not the theme.
- **Titles on objects** lie on a strip of paper or tape, so they stay readable on any furniture colour.
- **Fonts:** the app's sans serif; letters, answers and slips use the system's serif or cursive.
- **Large text** makes a close-up 115 % and lets it scroll; nothing gets a fixed height.
- **One label per close-up** („Konzept“ or „In der App“) beside its title; a second one only for a part with another status opened inside it (cycle, our book).
- **No text below 12 px.**
- **Never:** purple gradients, emojis, sparkle icons, cards inside cards, a panel that slides in from an edge.

## Speed and battery

| Measure | Rule |
| --- | --- |
| Draw only when needed | Full rate while something moves, 15 fps when idle, **nothing** while a close-up stands still or the app is in the background |
| Quality | Pixel ratio at most 2; if the average of 90 frames is above 36 ms, go to 1. Shadow map 1024, with *Sparsam* 512 |
| Rebuild | Only the piece that changed |
| Textures | Draw once, reuse; throw away with the piece |
| Goal | First picture under 1 s, flight at 60 fps on a mid-range phone |

## Accessibility

- Every place is a button in a fixed order ([list](REFERENCE.md#objects-in-the-room)) with name and state; in Compose an invisible, focusable box on each object's place with `contentDescription` and `onClick`.
- One live region says in a sentence what the room shows, only when it changes.
- A close-up is a focus group; opening moves the focus to its title, closing returns it.
- Each gesture has a button: tear, swipe, shake, tilt, circle, hold.
- 48 dp targets, 4.5 : 1 text, font scale up to 200 %.
- `LocalReducedMotion`: no flights, no walking, no loops, shorter lights out; the content is the same.

## Step by step: one close-up from start to finish

Example: the plant.

1. **Look** at the three pictures in [FEATURES.md](FEATURES.md#plant) and its film strip.
2. **Data:** `level`, `pickedOn`, `pressed`. Pure rules: `water(level)`, `blooms(level, pickedOn, today)`, `pick()`. Tests.
3. **Mesh:** a pot and six levels for one form. It reports its height.
4. **Surface:** centre at the plant, .62 high, straight on, .9 × 1.25 m, 380 px wide, centre at (206, 390).
5. **Content:** title strip at the top, paper with „Stufe 3 von 6“, button *Gießen* below.
6. **Enter and leave:** a short sway of the leaves.
7. **Gesture:** the can follows the finger and tilts towards the pot; water runs from 32° on; after 1.1 s the level rises. The button does the same.
8. **In your hand:** the blossom, then *Pressen*.
9. **Edge cases:** level 6 picked today, pressed 0, reduced motion, dark pot, moved plant, large text.
10. **Check** with the list below, take the pictures, update the documents, set the status.

## Acceptance checklist

The prototype checks all of this by machine (`tools/shots.mjs --check`). Use it for every object of the app.

- [ ] The UI lies on the surface: corners within 3 px, for **every form**, rotated and moved
- [ ] Nothing stands in front of it
- [ ] Closing or changing the target after 100 and 300 ms leaves nothing faded, moved or crooked
- [ ] The camera returns to the angle from before
- [ ] No frame is drawn while it stands still
- [ ] All targets ≥ 48 px, text ≥ 4.5 : 1 on very light and very dark furniture, in both themes
- [ ] A tap beside it, the back button, Escape and a swipe each go back exactly one step; a tap or drag inside does not
- [ ] At most one label, no text below 12 px
- [ ] Works with 360 × 640, 412 × 915 and a wide screen, German and English, large text, reduced motion
- [ ] Focus stays inside, returns afterwards; each gesture has a button
- [ ] Input survives closing; deleting can be undone
- [ ] Old saved data loads
- [ ] Offline works, a failed write is said and taken back
- [ ] The partner learns nothing that was not sent on purpose

## Traps we fell into

| Trap | Way out |
| --- | --- |
| Fading a wall faded every object with the same material | Fade copies, throw them away afterwards |
| Tapping quickly left the calendar askew | Remember the rest pose once, let a new movement replace the old one |
| Text on the surface was blurred | Matrix only in flight, whole pixels at rest |
| The view jumped when the scene grew to the full screen | Let the lens grow with the flight |
| White titles on a white fridge | Titles always on paper or tape |
| A beanbag has no seat, a floating shelf no floor | Each form reports its own measures |
| A preview of the visit day stayed after a reload | Restore the states when the page is hidden, too |
| Dates in the sample data grew old | Count them back from today |
| Checks failed around midnight | Take "today" once per run; the same goes for unit tests with fixed dates |
| Dark theme looked at only inside the phone: the text beside it was navy on black | Check every theme at every width |
| A message covered the title of a close-up | Messages stand at the bottom; test with a message visible |
| The message at the bottom swallowed the tap that should close the paper | Only its button takes taps, the rest lets them through |
| The tap that skips the flight also pressed the button that appeared under the finger | Swallow the click of a touch that began during the flight |
| A tap just beside a small button closed everything | 14 px around every button count as "missed the button", not as "beside" |
| A square room in a tall display left two thirds empty | Give the room the shape of the display and search the camera distance instead of fixing it |
| Everything on the walls at reading size looked like a shop | Hang small copies at the place they belong to; the close-up makes them big |

## Keeping the documents up to date

**The documents are updated all the time during development, in the same commit as the code.** A change is finished only when code, documents and pictures agree. This applies to the prototype now and to the app later.

| You changed | Update |
| --- | --- |
| A text, colour, form, default value, deep link | `node docs/mockup3d/tools/docs.mjs` writes [REFERENCE.md](REFERENCE.md) anew |
| What a feature does, a limit, a new feature | its chapter in [FEATURES.md](FEATURES.md) and a picture |
| The stored state, a formula, the engine, a duration | this file |
| Status, ideas, decisions, privacy | [README.md](README.md) |
| Anything visible | `node docs/mockup3d/tools/shots.mjs <name>` (also `--strip`, `--forms`) |
| A rule for working on the project | [`AGENTS.md`](../../AGENTS.md) |
| Something moves into the Android app | status in the README, the root [README](../../README.md), the difference to the prototype in FEATURES.md |

Before each commit:

```
node docs/mockup3d/tools/docs.mjs           # writes REFERENCE.md
node docs/mockup3d/tools/docs.mjs --check   # fails if the documents no longer fit the prototype
```

The check fails if REFERENCE.md is out of date; if FEATURES.md does not name an app, state, setting, object or piece; if this file does not name a stored field; if a link, an anchor or a picture is missing; if a picture has no description, is shown nowhere or cannot be retaken; or if `index.html` grows beyond 520 KB. It cannot see whether a sentence is still true. That stays your job.
