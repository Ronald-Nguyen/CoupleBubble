# CoupleBubble 3D Room: clickable prototype

A high-fidelity, clickable prototype of a shared **3D room** for two people. It is the design reference for a possible future version of the CoupleBubble Android app: layout, navigation, figure states, room customisation, settings, copy and design tokens are worked out here so they do not have to be invented while writing Compose code.

**Live:** [ronald-nguyen.de/demos/couplebubble3d](https://ronald-nguyen.de/demos/couplebubble3d/) (shows the last commit pushed to `main`)
**Local:** open [`index.html`](index.html) in a browser. No build, no server.

> Everything is sample data. The partner ("Mila") is simulated, nothing is sent anywhere and the page makes no external requests. Your changes stay in your browser's `localStorage`.

| The room | Dark mode | Decorating |
| --- | --- | --- |
| <img src="screenshots/room.png" width="250" alt="3D room with both figures"> | <img src="screenshots/room-dark.png" width="250" alt="Room in dark mode"> | <img src="screenshots/edit-colors.png" width="250" alt="Decorate mode, colours tab"> |

## Contents

1. [Five-minute tour](#five-minute-tour)
2. [First start](#first-start)
3. [The room](#the-room)
4. [Bottom bar](#bottom-bar)
5. [Figure states](#figure-states)
6. [Closeness: gestures and gifts](#closeness-gestures-and-gifts)
7. [Decorating the room](#decorating-the-room)
8. [Apps](#apps)
9. [Settings](#settings)
10. [Lock screen and widgets](#lock-screen-and-widgets)
11. [Dark mode, English, offline](#dark-mode-english-offline)
12. [Design system](#design-system)
13. [Navigation model](#navigation-model)
14. [Building it in Android](#building-it-in-android)
15. [Design decisions](#design-decisions)
16. [Open decisions](#open-decisions)
17. [Ideas](#ideas): living figures, zoom effects, highlighting, usability, moments map, deep customisation
18. [Privacy](#privacy)
19. [Accessibility](#accessibility)
20. [Limits of the prototype](#limits-of-the-prototype)
21. [Technical notes](#technical-notes)

## Five-minute tour

1. Skip or click through the introduction.
2. Drag the room to turn it. Scroll to zoom.
3. Tap **Du: Im Zimmer** (top left) and choose *Kocht*. Your figure walks to the stove.
4. In the same sheet switch to **Mila (nur Demo)** and choose *Schläft*. Night falls.
5. Tap Mila's name tag and choose *Umarmen*.
6. Tap **Einrichten**, pick a mood, then drag the armchair. Tap it to rotate it.
7. Tap the gear (top right) and switch to English, dark mode or an always-visible bar.

## First start

Three short pages with *Überspringen* at the top and *Los geht's* at the end. They explain the room, that things are tappable and that the room is shared. The introduction can be shown again from the settings.

<img src="screenshots/onboarding.png" width="250" alt="Introduction, first page">

## The room

The room is the home screen. It answers one question at a glance: *what is my person doing right now?*

**Screen anatomy, top to bottom**

| Area | Content | Tap |
| --- | --- | --- |
| Top bar | Both avatars, "Mila is …", her local time | Avatars open the status sheet |
| Top bar, right | Days until the next visit, settings gear | Visit / Settings |
| Scene, top left | Your own status | Status sheet |
| Scene, top right | *Einrichten* | Decorate mode |
| Scene | 3D room, round buttons on objects, name tags | See below |
| Below the scene | Partner status, *Anpingen*, *Brief*, question of the day, *Programme* | Opens the matching sheet |

**Objects are the menu**

| Object | Opens | Button in the room |
| --- | --- | --- |
| Bookshelf | Quiz | Quiz |
| Pinboard | Date ideas | Dates |
| Coffee table with console | Games | Spielen |
| Wall calendar | Next visit | Treffen |
| Picture frames (show your two newest moments) | Moments | Momente |
| Fridge | Shared notes | Zettel |
| Side table with a letter | Letter | Brief |
| Heart lamp | Ping | Anpingen |
| Window | Decorate mode, window tab | none |
| Plant | Shared plant | none |
| Parcels | "Open when …" | none |
| Cat or dog | A little reaction | none |
| Armchair | Your figure sits down to read | none |
| Desk | Your figure starts working | none |
| Your figure / name tag | Status | name tag |
| Partner figure / name tag | Gestures and gifts | name tag |

The light of the room follows the **partner's** state: day (warm), dusk (coral, online or needs closeness) and night (asleep or away).

## Bottom bar

The bar is **hidden in the room by default**, so the room gets the space.

| Situation | "When needed" (default) | "Always shown" |
| --- | --- | --- |
| Looking at the room | hidden, a *Programme* button is shown | visible |
| Tapped *Programme* | slides up; tapping the room hides it | visible |
| An app is open (from an object or the bar) | visible below the sheet, so you can switch with one tap | visible |
| Decorating | hidden | hidden |

The bar always starts with **Zimmer**, followed by up to four apps of your choice out of *Spielen, Dates, Momente, Zettel, Brief, Treffen, Wir* (default: Spielen, Dates, Momente, Wir).

| Hidden (default) | Shown on demand | Always shown, English |
| --- | --- | --- |
| <img src="screenshots/room.png" width="250" alt="Room without bottom bar"> | <img src="screenshots/room-bar.png" width="250" alt="Bottom bar opened with the Programme button"> | <img src="screenshots/room-en-bar-always.png" width="250" alt="English room with permanent bottom bar"> |

## Figure states

Each figure has its own state. A state changes **where** the figure is, **how** it sits or stands and **what** it holds, so it can be read without the label.

| State (German) | In the room | Light |
| --- | --- | --- |
| Im Zimmer | Sits on the sofa | day |
| Online | Stands with a glowing phone | dusk |
| Arbeitet | At the desk with a laptop, typing | day |
| Kocht | At the stove with a pot, steam rises | day |
| Liest | In the armchair with a book | day |
| Braucht Nähe | On the sofa, head down, floating heart | dusk |
| Unterwegs | By the door with a bag | day |
| Schläft | Lies on the sofa under a blanket, "z z z" | night |
| Weg | A faded shadow on the sofa | night |

| Im Zimmer | Online | Arbeitet |
| --- | --- | --- |
| <img src="screenshots/state-zimmer.png" width="250" alt="State: in the room"> | <img src="screenshots/state-online.png" width="250" alt="State: online"> | <img src="screenshots/state-arbeit.png" width="250" alt="State: working"> |
| **Kocht** | **Liest** | **Braucht Nähe** |
| <img src="screenshots/state-kocht.png" width="250" alt="State: cooking"> | <img src="screenshots/state-liest.png" width="250" alt="State: reading"> | <img src="screenshots/state-naehe.png" width="250" alt="State: needs closeness"> |
| **Unterwegs** | **Schläft** | **Weg** |
| <img src="screenshots/state-unterwegs.png" width="250" alt="State: out"> | <img src="screenshots/state-schlaeft.png" width="250" alt="State: asleep"> | <img src="screenshots/state-weg.png" width="250" alt="State: away"> |

**Choosing your state**

- States are **set by hand**. Nothing is detected from sensors, app usage or location.
- A state lasts until you change it, or for 1 or 4 hours. It survives a reload.
- **Invisible** shows you as *Weg*, without telling your partner.
- **Gute Nacht sagen** puts your figure to sleep and leaves a good-night note.
- The *Mila (nur Demo)* switch exists only so the prototype can show every partner state. The app must not have it.

<img src="screenshots/status.png" width="250" alt="Status sheet">

## Closeness: gestures and gifts

Tap your partner's figure or the status line.

- **Umarmen** (hug), **Anlehnen** (lean in), **Stupsen** (poke): both figures act it out for four seconds, hearts rise and the room buttons step aside.
- **Etwas dalassen** (leave something): coffee, a flower or a cookie appears on the coffee table, up to three at once. It is a trace your partner finds later.
- If the partner is asleep or away, the message says the gesture waits in the room.

| Gestures and gifts | A hug |
| --- | --- |
| <img src="screenshots/near.png" width="250" alt="Gestures and gifts sheet"> | <img src="screenshots/gesture-hug.png" width="250" alt="Both figures hugging"> |

## Decorating the room

*Einrichten* lowers the camera a little, hides all buttons and opens a tray **below** the room, so every change is visible while you make it. Movable things get a ring: **drag to move, tap to rotate by 45°**. *Fertig* saves. The room belongs to both partners.

| Tab | Options |
| --- | --- |
| Farben | 5 moods (Gemütlich, Nordisch, Waldhaus, Nachtzug, Verliebt); 5 wall colours; 4 floors; 5 sofa colours (rug and curtains follow) |
| Deko | Rug: round, square, heart. Pet: cat, dog, none. Fairy lights. Winter decor (tree in December, snow in the window). Reset with undo |
| Fenster | New York, Erfurt, Sea, Mountains, Winter forest, each with day, dusk and night |
| Figuren | For both figures: hair (short, long, bun), glasses, 6 hair colours, 7 top colours (the avatars follow) |

**Movable:** heart lamp, side table, armchair, desk, plant, parcels, pet.

| Colours | Decor | Window | Figures |
| --- | --- | --- | --- |
| <img src="screenshots/edit-colors.png" width="190" alt="Colours tab"> | <img src="screenshots/edit-decor.png" width="190" alt="Decor tab"> | <img src="screenshots/edit-window.png" width="190" alt="Window tab"> | <img src="screenshots/edit-figures.png" width="190" alt="Figures tab"> |

| Nordic, with a dog and the sea | Smitten, with fairy lights and a blooming plant |
| --- | --- |
| <img src="screenshots/room-nordic.png" width="250" alt="Nordic room"> | <img src="screenshots/room-smitten.png" width="250" alt="Smitten room"> |

## Apps

Apps open as a bottom sheet over the room. The handle at the top toggles full height. The camera turns towards the object the app belongs to.

### Play

| Overview | Question of the day | This or That |
| --- | --- | --- |
| <img src="screenshots/games.png" width="250" alt="Games overview"> | <img src="screenshots/daily.png" width="250" alt="Question of the day"> | <img src="screenshots/this-or-that.png" width="250" alt="This or That"> |
| **How well do you know Mila?** | **Who is more likely …?** | **Memory** |
| <img src="screenshots/quiz-partner.png" width="250" alt="Partner quiz"> | <img src="screenshots/who-is-more-likely.png" width="250" alt="Who is more likely"> | <img src="screenshots/memory.png" width="250" alt="Memory"> |

- The bookshelf opens a short **quiz menu** with the four question games.
- **Weekly duel:** a score for both; the loser plans the next date.
- **Question of the day:** your partner's answer unlocks only after you answered.
- **This or That:** four pairs, both choose, at the end a match percentage.
- **Partner quiz:** three questions with instant right/wrong feedback.
- **Memory:** six pairs, move counter, the partner "watches".
- **Doodle:** draw a word with five colours, the partner guesses.

<img src="screenshots/doodle.png" width="250" alt="Doodle together">

### Date ideas

Swipe or use the two round buttons. A yes from both is a **date match** with a suggested time in both time zones, which can be added to the calendar.

| Swiping | Match |
| --- | --- |
| <img src="screenshots/dates.png" width="250" alt="Date idea card"> | <img src="screenshots/date-match.png" width="250" alt="Date match"> |

### Moments

A photo grid. Add a moment (title and picture), open it full screen, give hearts, delete with undo, swipe down to close. The two newest moments hang on the wall of the room. In the prototype the "photos" are drawn scenes.

| Grid | Full screen | New moment |
| --- | --- | --- |
| <img src="screenshots/moments.png" width="250" alt="Moments grid"> | <img src="screenshots/moment-fullscreen.png" width="250" alt="Full screen viewer"> | <img src="screenshots/moment-new.png" width="250" alt="Adding a moment"> |

### Notes, letter, ping

- **Notes:** the shared list on the fridge. Tick, add with Enter, delete with undo.
- **Letter:** read the letter lying in the room, reply using a starter text, leave it on the side table.
- **Ping:** one big button. Heart, good night, miss you or good morning.

| Notes | Letter | Ping |
| --- | --- | --- |
| <img src="screenshots/notes.png" width="250" alt="Shared list"> | <img src="screenshots/letter.png" width="250" alt="Letter"> | <img src="screenshots/ping.png" width="250" alt="Ping"> |

### Next visit, us, plant, open when

- **Next visit:** big day counter, editable date (no past dates), both local times with the best time to call, a wish list.
- **Us:** days together and a list of everything else.
- **Plant:** either partner waters it, six levels, it blooms at the top and **never dies**.
- **Open when …:** sealed parcels for certain moments ("… you miss me").

| Visit | Us | Plant | Open when |
| --- | --- | --- | --- |
| <img src="screenshots/visit.png" width="190" alt="Next visit"> | <img src="screenshots/us.png" width="190" alt="Us"> | <img src="screenshots/plant.png" width="190" alt="Plant"> | <img src="screenshots/open-when.png" width="190" alt="Open when parcels"> |

## Settings

Opened with the gear at the top right. Every change applies immediately and is saved.

| Group | Setting | Default | Effect in the prototype |
| --- | --- | --- | --- |
| Language | Deutsch / English | Deutsch | All texts |
| Bottom bar | When needed / Always shown | When needed | See [Bottom bar](#bottom-bar) |
| | Apps in the bar (max. 4) | Play, Dates, Moments, Us | Bar content |
| Appearance | System / Light / Dark | System | Theme, including the room's backdrop |
| | Labels in the room | on | Text under the round buttons |
| | Large text | off | Sheets and panel at 118 % |
| | Reduce motion | off (follows the system) | No camera flights, pulsing or looping animation |
| | Vibration | on | Short vibration where the device supports it |
| Privacy | Invisible | off | You appear as *Weg* |
| | Share daily timeline | off | Shows the partner's day as a colour bar in the status sheet |
| | Hide content on lock screen | on | Lock screen shows only neutral text |
| Notifications | Pings, question of the day | on | Adds or removes the card in the lock screen preview |
| | Visit countdown, new moments | on | Design only, stored but nothing is sent |
| | Quiet hours 22–7 | on | Design only |
| Names | Both nicknames (2–30 characters) | Noah, Mila | Everywhere |
| Room | Decorate, reset (with undo) | | |
| Previews | Lock screen, widgets | | |
| Prototype | Simulate offline, show introduction again, reset demo | | For testing states |

| Settings, top | Settings, further down |
| --- | --- |
| <img src="screenshots/settings.png" width="250" alt="Settings: language and bottom bar"> | <img src="screenshots/settings-more.png" width="250" alt="Settings: appearance and privacy"> |

## Lock screen and widgets

Previews of what CoupleBubble could show outside the app. With *hide content* on (default), the lock screen never reveals names, states or messages.

| Lock: distance | Lock: status, private | Lock: ping | Widgets |
| --- | --- | --- | --- |
| <img src="screenshots/lock-distance.png" width="190" alt="Lock screen distance"> | <img src="screenshots/lock-status-private.png" width="190" alt="Lock screen with hidden content"> | <img src="screenshots/lock-ping.png" width="190" alt="Lock screen ping"> | <img src="screenshots/widgets.png" width="190" alt="Widgets"> |

## Dark mode, English, offline

| Room, dark | "Us", dark | Offline banner |
| --- | --- | --- |
| <img src="screenshots/room-dark.png" width="250" alt="Dark room"> | <img src="screenshots/us-dark.png" width="250" alt="Dark Us sheet"> | <img src="screenshots/offline.png" width="250" alt="Offline banner"> |

## Design system

The tokens follow the existing app (see [`AGENTS.md`](../../AGENTS.md), section 2).

**Colour**

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `background` | `#FBF8F4` | `#0F151B` | Screen and sheets |
| `surface` | `#FFFFFF` | `#162B48` | Fields, tiles, bar |
| `surfaceContainer` | `#F1EAE0` | `#1D3456` | Icon boxes, segmented controls |
| `onSurface` | `#0F2137` | `#EAF1FA` | Text |
| `onSurfaceVariant` | `#4F5B6B` | `#AFBED2` | Secondary text |
| `outline` | `#E3D8CC` | white 10 % | 1 px borders and dividers |
| `primary` | `#0F2137` | `#97CBFF` | Feature blocks, selected segment |
| `secondary` (accent) | `#B8441C` | `#FF8A65` | Main actions |
| `secondaryContainer` | `#FBE3DA` | `#47291F` | Soft buttons, selection |

Figure defaults: Noah `#4ECDC4`, Mila `#FF6B6B`, navy initials on both.

**Type** (Roboto / system font): screen title 22 sp extra bold, list title 15.5 sp bold, body 14 sp, support 13 sp, section label 12 sp uppercase with 1.4 sp tracking, hero number 48–56 sp extra bold.

**Shape and space:** sheets 28 dp top corners, feature blocks and tiles 20–24 dp, buttons fully rounded (52 dp high), 20 dp side padding, rows at least 64 dp.

**Rules:** no purple or indigo gradients, no emojis, no sparkle icons, one card layer at most, left-aligned text, 1 px borders instead of heavy shadows.

**Icons:** 24 dp line icons with 2 dp stroke; use the matching Material Symbols Rounded in the app.

**Motion:** sheets and bar slide with a spring-like ease (about 350–400 ms); the camera eases to its target; figures glide between places. All of it stops with reduced motion.

**Haptics:** on confirmed actions (state set, message sent, item saved, game choice).

**Copy:** German "du", warm and short, no marketing phrases. Success messages say what the partner will see.

## Navigation model

One screen (the room) with layers on top. No navigation stack is needed.

```
Room
├── Bottom bar (on demand)
├── App sheet ── full height on demand
│     └── full-screen viewer (moments)
├── Decorate tray
└── Previews: lock screen, widgets
```

**Back order** (Escape in the prototype, system back in the app): overlay, then a game returns to its menu (there is also a back arrow), then sheet or bar, then decorate mode, then leave the app.

## Building it in Android

This section is a proposal, not something the app already does.

**Screens and state**

| Prototype | Compose |
| --- | --- |
| Room screen | `RoomScreen(state, onEvent)` with a `RoomViewModel` |
| App sheet | `ModalBottomSheet`, or a custom sheet if the bar has to stay above the scrim |
| Bottom bar | `NavigationBar` inside `AnimatedVisibility` |
| Settings | Extend the existing `SettingsScreen` |
| Toast with undo | `SnackbarHost`, like the existing delete flows |
| Texts | `strings.xml`, `values-en` for English |

**Rendering the room** is the largest open technical question:

| Option | Good | Bad |
| --- | --- | --- |
| Isometric 2D drawing in Compose Canvas | No new library, small, easy widgets | Fixed angle, no free rotation |
| Filament (or a Compose wrapper such as SceneView) | Real 3D like the prototype | New dependency, larger APK, more work and testing |
| WebView with this page | Fast to try | Feels non-native, bridge needed, poor for widgets |

Adding a library needs explicit approval (see `AGENTS.md`). A good first step is the 2D isometric room: the states, positions and settings in this document work the same way.

**Data sketch (Firestore, fits the free Spark plan)**

| Path | Fields | Written by |
| --- | --- | --- |
| `spaces/{id}/presence/{uid}` | `state`, `until`, `updatedAt` | only that user |
| `spaces/{id}/room/current` | `wall`, `floor`, `sofa`, `rug`, `view`, `pet`, `lights`, `season`, `positions`, `rotations` | both |
| `spaces/{id}/room/current.looks.{uid}` | `hair`, `hairColor`, `top`, `glasses` | both |
| `spaces/{id}/gestures/{gestureId}` | `type`, `from`, `createdAt` | sender |
| `spaces/{id}/plant/current` | `level`, `wateredAt` | both |
| `spaces/{id}/parcels/{parcelId}` | `label`, `text`, `from`, `openedAt` | sender; receiver sets `openedAt` |

Notes, moments, reunion and names already exist in the app. Device-only settings (theme, bar, labels, haptics) belong in DataStore. **Invisible** should be done on the sender's device by writing `weg`, so the server never holds the real state. New collections need matching rules in `firebase/firestore.rules`.

Without a push backend the app can only notify while its process is alive, so pings and states cannot be promised "instantly" on the Spark plan.

**Suggested order**

1. Manual presence states with a simple room illustration (highest value).
2. Shared room colours and window view.
3. Gestures and gifts.
4. Furniture positions and figure looks.
5. Games, plant, parcels.

## Design decisions

| Decision | Choice | Why |
| --- | --- | --- |
| Home screen | The room | It shows the partner at a glance |
| Navigation | Tap objects; bar only when needed | More room, still one tap to switch |
| Status | Set by hand, can expire, invisible mode | Presence must never become surveillance |
| Status visibility | Pose, place, prop, name tag and text | Never colour alone |
| Decorating | Tray below the room | Changes stay visible |
| Sheets | Bottom sheets, not new screens | The room stays the context |
| Delete | Undo instead of a confirm dialog | Same as the app |
| Plant | Cannot die | No guilt mechanics |
| Money, streaks | No paywall, no ad unlocks, no streak pressure | Common complaints about similar apps |
| Music | Removed | Not part of the product |

## Open decisions

These still need your answer before building:

1. **Is presence part of the product at all?** `AGENTS.md` currently says the app never pretends to know the partner's presence. Manual states are compatible with that idea, but the rule should be reworded first.
2. **3D or 2D isometric** (table above).
3. **Daily timeline:** keep it as an opt-in, or drop it? It is the feature closest to monitoring.
4. **Relationship to the current app:** does the room replace the dashboard, or become a third tab?
5. **Long-distance only?** Visit countdown, time zones and remote dates assume it.
6. **Room conflicts:** what happens when both decorate at the same time? Proposal: last write wins per field.

## Ideas

Everything in this section is **not built yet**. It describes where the prototype should go next. Screenshots show how things look **today**; flows that do not exist yet are drawn as diagrams. Effort is for this prototype and the Android app together: **S** small, **M** medium, **L** large.

**Decisions with mockups:** [Decisions](#decisions)

**In this section:** [Living figures](#1-living-figures) · [Zoom and open](#2-zoom-and-open) · [Hide icons, highlight objects](#3-hide-the-icons-highlight-what-can-be-tapped) · [Peak usability](#4-peak-usability) · [Moments on a map](#5-moments-on-a-map) · [Deep customisation](#6-deep-customisation-furniture-forms-and-colour-schemes) · [More ideas](#7-more-ideas) · [Order of work](#8-suggested-order)

### 1. Living figures

**Idea:** tapping something makes **your figure walk there** before anything opens. The room then feels like a place you move through, not a menu with a 3D picture behind it.

```mermaid
flowchart LR
    A[Tap the letter] --> B[Your figure stands up]
    B --> C[Walks around the furniture]
    C --> D[Turns to the table and reaches]
    D --> E[Camera closes in]
    E --> F[Letter opens]
```

**How it should behave**

- **Real walking:** legs and arms swing, the figure turns into the direction of travel and slows down before arriving.
- **Paths go around furniture.** Because furniture can be moved, the path has to be calculated (a small grid over the floor is enough).
- **Each place has its own arrival pose:** reach for the letter, pull a book, sit down at the coffee table, water the plant, crouch to the pet.
- **Your partner reacts:** looks over, waves, or makes room on the sofa.
- **Tap the empty floor** and your figure walks there.
- **Status changes are visible too.** Switching to *Unterwegs* or *Weg* sends the figure out through a door; coming back, it walks in again. Falling asleep: it walks to the sofa and pulls up the blanket.
- **Never in the way:** a second tap skips the walk. The walk takes at most about 600 ms, however far it is.

> **Important rule:** walking is only a local animation. It does **not** change the shared status. Otherwise tapping the bookshelf would tell your partner that you are reading.

### 2. Zoom and open

**The problem today:** tapping an icon moves the camera a little, but the sheet slides up at the same moment and covers exactly that movement. The effect is there and nobody sees it.

| Today: the sheet appears, the room hardly matters |
| --- |
| <img src="screenshots/letter.png" width="230" alt="Today the letter opens as a plain sheet"> |

**New sequence: three beats, then the content**

```mermaid
sequenceDiagram
    participant Y as You
    participant F as Figure
    participant C as Camera
    participant O as Object
    participant W as Window
    Y->>O: Tap
    F->>O: Walks over
    C->>O: Flies in until the object fills the screen
    O->>O: Does its own action
    O->>W: Window grows out of the object
    Y->>W: Close
    W->>O: Shrinks back, the action plays in reverse
    C->>C: Returns to the room
```

1. **Approach** (about 350 ms, overlaps the walk): everything else softens, the camera flies right up to the object.
2. **Object action** (about 400 ms): the object does what the real thing would do.
3. **Window** (about 300 ms): the app grows **out of the object** instead of sliding up from the bottom.

All motion uses springs, as the app's design rules require.

**The letter as the showcase**

| Step | What you see |
| --- | --- |
| 1 | The camera dives to the side table. An unread letter trembles slightly |
| 2 | The envelope lifts and turns towards you |
| 3 | The seal breaks, the flap folds open, small paper crumbs fall |
| 4 | The sheet of paper slides out and unfolds in two folds |
| 5 | The paper grows to full screen. Its texture and handwriting-style heading stay: you are reading *that* letter |
| Sending | The paper folds up, slips into an envelope, the seal is stamped (short vibration), the envelope lands on the table |

**An effect for every object**

| Object | Opening | Inside | Closing or finishing |
| --- | --- | --- | --- |
| Letter | Envelope opens, paper unfolds | Ink appears line by line on a new letter | Folds back and is sealed |
| Bookshelf (quiz) | The figure pulls out a book, it flies to you and opens | Next question is a page turn; right answers get a bookmark | Book closes and slides back into its gap |
| Pinboard (dates) | A pin pops out, a card comes loose | Swiped cards fly off the board; on a match two cards are pinned together | Matched date stays visible on the board |
| Coffee table (games) | Both sit down, the console lights up | Cards are dealt, memory cards flip in 3D | Figures lean back; the winner raises their arms |
| Calendar (visit) | Pages tear off quickly until the visit date | A hand-drawn heart circles the day | Pages fly back to today |
| Picture frames (moments) | The camera moves *into* the picture | Other photos drop in like polaroids | A new moment develops like a polaroid and flies onto the wall |
| Fridge (notes) | A note peels off under its magnet | Checking off is a pen stroke, deleting crumples the paper | The note snaps back with a click |
| Heart lamp (ping) | Hold to charge: the lamp glows brighter | A heart rises out of the lamp | It flies out of the window towards your partner; an incoming ping flies in |
| Window | The camera flies through the glass into the view | Swipe to change the view | Fly back into the room |
| Plant | A watering can tips, drops fall | A new leaf unrolls | At level 6 the blossom opens |
| Parcels | The ribbon unties, the lid jumps off | The note floats up | Lid closes, the parcel stays open-looking |
| Cat or dog | The pet runs to your figure | Purrs or wags | Lies down again |
| Armchair and desk | The figure sits down, opens a book or laptop | | Stands up |

**Keep it fast**

| Situation | Animation |
| --- | --- |
| First time an object is opened | Full |
| Every later time | Full, one tap anywhere skips it |
| Switching through the bottom bar | Short (about 200 ms fade), so switching stays quick |
| *Reduce motion* is on | No flights, a plain crossfade |
| Settings and the gear | No cinematic effect, it is a tool |

New setting **Animationen: Voll / Kurz / Aus**.

**In Compose:** shared element transitions for "grows out of the object", predictive back to scrub the zoom backwards with the system gesture.

### 3. Hide the icons, highlight what can be tapped

**Idea:** the round buttons can be switched off. The room is then clean, and the **objects themselves** show that they can be tapped.

| Today: eight buttons and two name tags on the room |
| --- |
| <img src="screenshots/room.png" width="230" alt="Today the room carries many buttons"> |

New setting **Symbole im Zimmer** (replaces *Beschriftungen im Zimmer*):

| Value | Behaviour |
| --- | --- |
| Immer | As today |
| Beim Antippen | Hidden; touching the room shows them for two seconds |
| Aus | Never; objects are highlighted instead |

**Highlight styles** (selectable)

| Style | Look | Best for |
| --- | --- | --- |
| Outline | A terracotta line around the object, slowly "breathing" | Clarity, the default |
| Glow | The object itself shines warmly from within | Night rooms |
| Floor ring | A soft coloured ring under the object | Calm, minimal |

**Rules**

- **News is stronger than normal:** an unread letter, a new parcel or a thirsty plant pulses more brightly and bounces once.
- **Long press on the floor:** every tappable object lights up with its name for two seconds ("show me everything").
- **Finger down on an object:** it lifts a little and its name appears; sliding away cancels.
- **First start with icons off:** the objects light up one after another, once.
- **Never colour alone:** outline and movement carry the same information.
- **Screen readers and keyboard** still find every button; it is only invisible.
- **Name tags** follow the same setting, so a clean room is really clean.

### 4. Peak usability

**Gaps in the current prototype, to fix first**

| Gap | Fix | Effort |
| --- | --- | --- |
| No two-finger zoom, only the mouse wheel | Pinch to zoom, two fingers to move | S |
| A sheet cannot be swiped down | Drag the handle: down closes, up expands | S |
| Plant, parcels and pet are small targets | Invisible touch areas of at least 48 dp around every object | S |
| Name tags are under 48 dp | Larger touch area around the tag | S |
| Furniture can be dragged into other furniture | Collision check and snapping | M |

**Gestures**

- **Double tap on the floor:** camera back to the start view.
- **Long press on an object:** quick actions without opening (lamp: send a heart; letter: write a new one; plant: water).
- **Swipe sideways on a sheet:** next app.
- **System back:** plays the zoom backwards.
- **One-time hints**, only one at a time, like the app's existing gesture hints.

**Orientation**

- **News lives on the object**, not as a number badge: flag up at the letter, new parcel, new photo in the frame.
- **"Since your last visit":** a short camera tour to what is new (letter, gift on the table, watered plant). Always skippable.
- **Undo everywhere**, including moving furniture.
- **Drafts everywhere:** nothing you typed is ever lost.

**Comfort**

- **Left-handed mode:** the *Programme* button and main actions move to the other side.
- **Sounds per object** (paper, page, click of a magnet), off by default; haptics only for confirmed actions.
- **Offline you can see:** a paper plane waits on the windowsill and flies off once you are online again.
- **Battery:** render at full rate only while something moves, otherwise slow down or pause.
- **Start:** the room is visible within a second; details may appear afterwards.

### 5. Moments on a map

**Idea:** when you save a moment you can attach **where it happened**, and see all your moments on a map.

| Today: moments are a grid without places |
| --- |
| <img src="screenshots/moments.png" width="230" alt="Today moments are a photo grid"> |

**Views in *Momente*:** *Raster* · *Karte* · *Zeitachse*

```mermaid
flowchart TD
    S[Save a moment] --> Q{Add a place?}
    Q -->|No, default| G[Grid and timeline only]
    Q -->|Set it yourself| M[Pin on the map]
    Q -->|From the photo, after asking| M
    Q -->|Rough current location| M
```

**On the map**

- Moments appear as **small polaroids**; close ones stack with a count.
- Tap one to open the photo, swipe to the next one in time.
- Filter by year; a slider "plays" your story and lets the pins drop one after another.
- A curved line between Erfurt and New York with the distance.
- **Wish places** as hollow pins, connected to the date ideas.
- **"Ein Jahr her":** the map reminds you what happened at this place.
- A small summary: cities together, countries, kilometres travelled to each other.

**In the room:** a world map on the wall. Tapping it zooms in until the wall map becomes the real map view, so it fits the effects from section 2.

**Privacy conflict to decide first**

`AGENTS.md` allows only **rough** location (about 10 km) and never fine or background location. A memory map invites exact pins. Proposal:

- **No place by default.** Every place is chosen per moment.
- Automatic places are stored at **city level**.
- An **exact spot** exists only if you put the pin there yourself.
- Places are visible to the two of you only, can be removed at any time, and are never used to show where someone is now.

**Technical notes**

- Prototype: a drawn map, because the page must not make external requests.
- Android: a real map needs a new library (for example Google Maps SDK or MapLibre) and therefore your approval; a drawn map needs none.
- Data: the moment gets an optional `place` (`name`, `lat`, `lng`, `precision`).
- Reading the place from a photo has to happen before the photo is compressed, and Android's photo picker may strip location data. Check this early.

### 6. Deep customisation: furniture, forms and colour schemes

**Idea:** make as much of the room and its look customisable as possible. Every piece of furniture should have selectable **forms, colours, materials and details**, and the **colour scheme** itself should be built to support customisation instead of locking the couple into a few fixed presets.

| Today: a handful of presets, fixed furniture shapes, rug and curtains tied to the sofa |
| --- |
| <img src="screenshots/edit-colors.png" width="230" alt="Today decorate mode offers only a few preset colours"> |

**Every piece of furniture customisable**

In decorate mode, tapping any object (or wall/floor) opens a compact inspector for that item: **Form · Colour · Material · Position/Rotation**.

```mermaid
flowchart LR
    A["Tap Einrichten"] --> B["Tap any piece, wall or floor"]
    B --> C["Choose form and style"]
    B --> D["Pick colour and material"]
    B --> E["Drag, rotate or swap"]
    C --> F["Live preview in the room"]
    D --> F
    E --> F
    F --> G["Save or undo"]
```

| Item | Form and style options | Colour, material and details |
| --- | --- | --- |
| Sofa | Classic two-seater, L-shaped corner sofa, Chesterfield, minimalist daybed, floor cushion lounge | Fabric, velvet or leather; independent cushion and blanket colours |
| Armchair | Wingback, round lounge chair, beanbag, rocking chair | Independent upholstery and frame wood/metal |
| Coffee & side table | Round, square, oval, nested pair | Wood tones, painted, stone/terrazzo or glass top |
| Bookshelf | Tall wooden unit, floating wall shelves, cube grid, ladder shelf | Frame colour/wood; book spine palette |
| Desk & chair | Sleek study desk, writing bureau, drafting table; matching chair styles | Wood, painted or metal; lamp/accessories on top |
| Lamp | Heart lamp, mushroom lamp, arched floor lamp, paper lantern | Base/shade colour and warm, cool or tinted light glow |
| Rug | Round, square, heart, runner, scalloped/organic | Own colour and pattern (solid, striped, woven), independent of the sofa |
| Curtains & window | Long drapes, sheer curtains, blinds, none; grid, arched or wide frame | Curtain colour/opacity and window frame finish |
| Kitchen & fridge | Retro rounded or modern flat fridge; compact stove/countertop | Fridge body colour, handle finish, magnet style, countertop material |
| Wall & decor items | Frame styles (wood, brass, Polaroid, gallery cluster), pinboard shapes (cork, felt, wire grid), plant species and pot shapes | Own colours and finishes for frames, pots, calendar and parcels |
| Walls & floor | Matte paint, accent wall, wallpaper patterns (stripes, botanical, dots), wood panelling, brick; parquet, herringbone, tiles, concrete | Any wall or floor tone, plus optional trim/baseboard colour |
| Figures | More hairstyles, outfits, glasses and small accessories | Expanded skin, hair and clothing colours |

> **Important rule:** changing an object's form never breaks its app feature. A beanbag is still the reading spot, floating shelves still open the quiz, and a mushroom lamp still sends pings.

**A colour scheme built for customisation**

Today the UI uses a fixed Navy (`#0F2137`) + Terracotta (`#B8441C`) palette, and room moods bundle walls, floor, sofa, rug and curtains together. Once couples can design their own room freely, a rigid colour scheme starts to clash with their choices.

- **Neutral, adaptable UI chrome:** sheets, top bar and controls use calm, neutral surfaces (or take a subtle tint from the room's palette) so they harmonise with any room — whether warm terracotta, sage green, pastel rose, monochrome or deep forest.
- **Customisable app accent:** couples can choose their own accent colour for buttons, highlights and selections, or let it derive automatically from their room mood. Contrast is checked and clamped automatically so text and controls stay WCAG-readable in both light and dark mode.
- **Moods as starting points, not locks:** picking a mood fills in a coordinated base across walls, floor and furniture, after which every single item can be overridden individually. Rug and curtains no longer have to copy the sofa.
- **Free colour picking with harmony helpers:** offer curated palettes, a *"Colours in this room"* quick row (so new pieces match effortlessly) and a full colour picker for exact shades.
- **Saved room presets:** save multiple custom room setups (for example *Sommer*, *Winterabend*) and switch between them with one tap.
- **Shared room, personal UI:** furniture forms, materials and room colours are shared between both partners; light/dark mode and optional UI tint overrides stay per device.
- **No paywalls:** all furniture forms, materials and colours remain free (matching the app's design decisions; milestone unlocks stay optional and free).

**Technical notes**

- **Data model:** store each customisable item in `spaces/{id}/room/current.items.{itemId}` with `{ form, color, material, pos, rot }`, keeping a small flat document that merges cleanly per item on concurrent edits.
- **Geometry in 3D / 2D:** build furniture forms from modular procedural parts (or swappable lightweight templates) so adding forms stays small in bundle size and requires no external assets.
- **Theme tokens:** compute safe `onPrimary` / `onSecondary` / container tones from the chosen accent (similar to Material 3 dynamic colour roles) so dark mode, light mode and large text keep full contrast.

### 7. More ideas

**Together in the room**

| Idea | What it adds | Effort |
| --- | --- | --- |
| Tea for two | When both are in the room, two cups appear and both sit closer | S |
| Lights out | "Gute Nacht": the lights go off one after another, the lamp last | S |
| While you were away | The hug or poke you missed is played again when you come back | M |
| Both tap | If both touch the same object at the same time, something special happens | M |
| Visit day | A suitcase fills up over the last week; on the day the door opens and the figures meet | M |
| Two skies | The window is split: your sky on one side, your partner's on the other | S |

**Things that stay**

| Idea | What it adds | Effort |
| --- | --- | --- |
| Souvenir shelf | Every visit and milestone leaves an object | M |
| Voice note on the side table | Hear the voice, not only read | M |
| Fridge drawings | Sketch directly on a note | M |
| Own photos in frames | Choose which moment hangs where | S |
| Morning note | A letter waits on the pillow after "good night" | S |
| Time capsule | A parcel that only opens on a chosen date | S |
| Draw your own poster | A personal picture for the empty wall | M |

**Small delights**

| Idea | What it adds | Effort |
| --- | --- | --- |
| Mood cloud | A small weather symbol above a figure on a rough day | S |
| Sleeping pet | The pet settles next to whoever needs closeness | S |
| Birthdays and anniversaries | Garland and cake appear automatically | S |
| Unlock by milestones | New furniture at 100 and 365 days, free | M |
| Best time to call | The overlap of both days, one line in the room | M |
| Balcony or kitchen | A second area for stargazing or cooking dates | L |

**Outside the app**

| Idea | What it adds | Effort |
| --- | --- | --- |
| Interactive widget | Send a heart straight from the home screen | M |
| Live wallpaper | The room as the phone's wallpaper | L |
| Watch tile | Partner state and a ping on the wrist | L |
| Room snapshot | Save a picture of the room as a moment | S |

**Considered and rejected:** music player (removed), automatic presence from phone sensors or location, "last seen" times and read receipts, paid pet food, streaks that break.

### 8. Suggested order

| Step | Content | Why first | Effort |
| --- | --- | --- | --- |
| 1 | **Letter pilot:** walk, zoom, open, seal | Proves the whole feeling on one object | M |
| 2 | Touch basics: pinch, swipe sheet, larger targets | Cheap and felt at once | S |
| 3 | Hide icons and highlight objects | Cleaner room, builds on step 2 | M |
| 4 | Walking and effects for all other objects | Reuses the pilot | L |
| 5 | Door and animated status changes | Makes the states come alive | M |
| 6 | Deep customisation: furniture forms, materials and flexible colour scheme | Makes every room truly personal | L |
| 7 | Moments map | Needs the privacy decision first | L |
| 8 | Rituals and small delights | One at a time | S each |

### Decisions

These were open questions. Answers and recommendations, with mockups to decide visually.

**1. Full animation every time, but short.** Every object plays its full sequence on every tap, so the room always feels alive. The total stays under about 1.2 seconds: figure walk at most 600 ms, camera 350 ms, object action 400 ms, window 300 ms. Responsiveness comes from three rules:

- **Never blocked:** a new tap during an animation jumps to the new target at once.
- **Input first:** the sheet is usable as soon as the window starts to grow, not when the animation ends.
- **Skippable:** a tap anywhere during the walk finishes it instantly.

**2. Does the figure stay after closing? My recommendation: a mix (C).**

| Option | For | Against |
| --- | --- | --- |
| A: stays where it is | The room stays honest. A figure sitting in the armchair means "reading", which is the real status. | After a one-off action such as a letter, the figure stands around as if it were still busy. |
| B: walks back | Always clean, the room looks like a resting place. | A second walk costs time and makes every tap feel slower. |
| **C: mixed (recommended)** | Ongoing states (*Liest*, *Arbeitet*, *Kocht*) keep the figure at their place. One-off actions (letter, ping, note) walk back. | Two rules to explain, and the code needs to know which case applies. |

C matches the states you already see in the room, so the figure never contradicts your status. The rule is easy to state: *"it stays while you are doing something, and returns when you are done."*

![Figure after closing: stays, walks back, mixed](screenshots/ideas/after-close.png)

**3. Highlight style: glow (chosen as default).** The mockup shows the three styles on the same spot. Glow reads as light coming from the object, which fits the warm mood of the room. Two things to check when building:

- **Daylight contrast:** on the cream background a glow is weaker than an outline. Test it on the day palette before settling. If it is too faint, the outline can be used automatically in daylight, with glow at night.
- **Keep the setting:** the style stays selectable, so the choice can be changed without a rebuild.

![Three highlight styles on the same object](screenshots/ideas/highlight-styles.png)

**Everything else:** all ideas are written down in this section, including the ones that were only in conversation. Nothing has been implemented yet.

## Privacy

Presence features can slide from care into control. The rules of this design:

- Nothing is detected automatically; every state is a deliberate choice.
- No "last seen", no durations, no read receipts.
- Invisible mode looks exactly like *Weg*.
- The timeline is off by default.
- The lock screen hides content by default.
- Location is only a distance, as in the app's reunion feature.

## Accessibility

- Buttons, switches and checkboxes are real controls with names and states; sheets and toasts have roles.
- Main touch targets are at least 48 px.
- Full keyboard use for the interface; Escape goes back. The 3D scene itself is pointer-only, but every object with a feature is also reachable through its round button, the apps or "Us".
- Status is shown with text and pose, not only colour.
- Reduced motion and large text settings.

Name tags above the figures are smaller than 48 px (the status line below the room is the large alternative). Not done yet: a screen reader test, a full contrast audit and focus trapping inside sheets. In the app, follow section 5 of `AGENTS.md`.

## Limits of the prototype

- The partner is simulated; answers and scores are fixed sample values.
- No accounts, no sync, no notifications.
- Gifts on the table and the letter left in the room are gone after a reload; states, room, lists, moments, wishes and settings are kept.
- Moment pictures are drawn scenes, not photo uploads.
- Tested in desktop Chromium with software rendering, **not on real phones**.
- The bundled three.js build logs a deprecation warning.
- Data such as distance and time zones is fixed to Erfurt and New York.

## Technical notes

| File | Purpose |
| --- | --- |
| `index.html` | The whole prototype: styles, data and texts, 3D scene, UI, apps, settings |
| `lib/three.min.js` | Local copy of three.js |
| `screenshots/` | Images used in this README (540 px wide) |

The website's Dockerfile copies **only** `index.html` and `lib/three.min.js`. Keep the prototype in those two files, or update the Dockerfile together with a split.

- Storage key: `cb3d.v2` in `localStorage`. *Reset demo* in the settings clears it.
- For scripted testing the page exposes `window.cb`: `open(id)`, `close()`, `setState(who, state)`, `openEdit(tab)`, `closeEdit()`, `openLock(view)`, `openHome()`, `set(key, value)`, `gesture(type, text)`, `state()`.
- When a visible screen changes, retake the affected screenshots.
