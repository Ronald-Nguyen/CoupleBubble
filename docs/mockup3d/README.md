# CoupleBubble 3D Room: clickable prototype

A high-fidelity, clickable prototype of a shared **3D room** for two people who live far apart. It has two jobs:

- **Portfolio piece:** it runs on the personal website, works on a phone and explains itself with a 30-second guided tour.
- **Design reference** for features that may come to the CoupleBubble Android app: layout, navigation, figure states, room customisation, settings, copy and design tokens are worked out here so they do not have to be invented while writing Compose code.

Because it plays both roles, every feature carries a **status** ([Feature status](#feature-status)). Only `App` features exist in Android today; `Konzept` features are exploration, not a promise.

**The documents**

| Document | For |
| --- | --- |
| **README.md** (this file) | Overview, status of every feature, design system, decisions, ideas, privacy |
| [**FEATURES.md**](FEATURES.md) | The feature book: every function down to limits and timings, with a picture of each state |
| [**REBUILD.md**](REBUILD.md) | The building manual: architecture, build order, data model, formulas, close-up engine, Firestore, checklist |
| [**REFERENCE.md**](REFERENCE.md) | Every text in German and English, colour, form, default value and deep link, generated from the source |

They are **updated continuously, in the same commit as every change** ([rules](REBUILD.md#keeping-the-documents-up-to-date)); `node docs/mockup3d/tools/docs.mjs --check` finds what was forgotten.

**Live:** [ronald-nguyen.de/demos/couplebubble3d](https://ronald-nguyen.de/demos/couplebubble3d/) (shows the last commit pushed to `main`)
**Local:** open [`index.html`](index.html) in a browser. No build, no server.

> Everything is sample data. The partner ("Mila") is simulated, nothing is sent anywhere and the page makes no external requests. Your changes stay in your browser's `localStorage`.

| The room | The letter, read on its table | Decorating, piece by piece |
| --- | --- | --- |
| <img src="screenshots/room.png" width="250" alt="3D room with both figures"> | <img src="screenshots/letter.png" width="250" alt="A paper letter unfolded on the side table"> | <img src="screenshots/edit-inspector.png" width="250" alt="Inspector for the sofa: form, colour, material"> |

| Your moments on a drawn map | The suitcase fills up | Visit day |
| --- | --- | --- |
| <img src="screenshots/map.png" width="250" alt="Map with small polaroids between New York and Erfurt"> | <img src="screenshots/suitcase.png" width="250" alt="Mila's suitcase, five of seven things packed"> | <img src="screenshots/visit-day.png" width="250" alt="Both figures hug by the door"> |

## Contents

1. [Case study](#case-study)
2. [Feature status](#feature-status)
3. [Road to the app](#road-to-the-app)
4. [Guided tour and first start](#guided-tour-and-first-start)
5. [The room](#the-room)
6. [Opening things: close-ups](#opening-things-close-ups)
7. [Bottom row](#bottom-row)
8. [Figure states](#figure-states)
9. [Closeness: gestures and gifts](#closeness-gestures-and-gifts)
10. [Decorating the room](#decorating-the-room)
11. [Apps](#apps)
12. [Settings](#settings)
13. [Lock screen and widgets](#lock-screen-and-widgets)
14. [Dark mode, English, offline](#dark-mode-english-offline)
15. [Design system](#design-system)
16. [Navigation model](#navigation-model)
17. [Building it in Android](#building-it-in-android)
18. [Design decisions](#design-decisions)
19. [Open decisions](#open-decisions)
20. [Ideas](#ideas): what was built, what is next, new ideas
21. [Privacy](#privacy)
22. [Accessibility](#accessibility)
23. [Limits of the prototype](#limits-of-the-prototype)
24. [Technical notes](#technical-notes)

## Case study

**Problem.** Couples at a distance use chat for everything, and chat turns closeness into a stream of messages and read receipts. The question behind the room: *can you feel that your person is there, without anyone being watched?*

**Constraints.**

- **Privacy first:** no automatic presence, no "last seen", no tracking. Every state is chosen by hand.
- **The app's real limits:** Firebase Spark plan (no push backend, so nothing can be promised as "instant"), the app's design rules (Navy and Terracotta, no purple, no emojis, springs, 48 dp targets, reduced motion), warm German copy with "du".
- **Deployment:** the website copies exactly two files, so everything lives in `index.html` plus a local three.js build. No fonts, CDNs, images or sound files are loaded: textures are drawn on canvas and sounds are synthesised with WebAudio.

**Key decisions.**

- The room *is* the home screen and fills the whole display. Seven places hold every feature, and one row at the bottom, sliding sideways, reaches all of them directly.
- A state changes where a figure is, how it sits and what it holds, so it reads without colour or text.
- An object is used where it stands: the camera flies up to it until it fills the screen, and its own surface becomes the interface. All 17 close-ups work this way; no panel slides in from an edge. Nothing blocks: one tap skips, and a tap beside it closes.
- The room belongs to both; the look of the interface belongs to each device.

**What was built.** A one-file prototype of about 500 KB: a lit room as tall as the phone, with two walking figures, a door, nine states, 27 apps and pages with an effect per object, a drawn world map of your moments, a visit day, a furniture inspector (19 items with forms, materials and any colour), a contrast-safe custom accent, a guided tour, keyboard access to the 3D objects, focus that stays inside what is open, deep links and a Playwright check that keeps it free of errors and external requests.

## Feature status

| Status | Meaning |
| --- | --- |
| `App` | Exists in the Android app today. The prototype shows it in the room's style; its close-up carries one quiet „In der App“ label |
| `Geplant` | Decided for the app; the prototype is its specification |
| `Konzept` | Showcase or exploration only, no commitment. Its close-up carries one quiet „Konzept“ label |

**One label per close-up**, beside its title. What is only a concept *inside* an app feature (tearing off calendar pages, the magnet letters) is listed in the table below and on *Über diesen Prototyp*, not marked piece by piece.

The rules for moving a feature between statuses are in [`AGENTS.md`](../../AGENTS.md) (*Prototype-First Workflow (3D Room)*).

| Feature | Status | Notes |
| --- | --- | --- |
| Moments (photos, date, timeline by year, full screen, delete with undo) | `App` | The app has real photos, two per moment |
| Moments on a map, places, wish places, *Ein Jahr her*, wall map | `Konzept` | The privacy rules are decided, a map in the app needs a library or a drawn map |
| Shared notes and lists (fridge) | `App` | |
| Reunion countdown (calendar) | `App` | The app shows distance from rough location, rounded to about 10 km |
| Suitcase and visit day | `Konzept` | What the partner packs needs shared data; the scene itself is local |
| Days together, milestones („Wir“) | `App` | |
| Nicknames and accent colours of both partners | `App` | |
| Light and dark mode | `App` | |
| Settings | mixed | Language, theme and nicknames exist in the app; the rest is `Konzept` |
| The room as home screen, figures, door | `Konzept` | Needs open decisions 1, 2 and 4 |
| Manual presence states, invisible mode | `Konzept` | Needs open decision 1 |
| Gestures and gifts | `Konzept` | |
| Letter, ping, question of the day and all games | `Konzept` | |
| Date ideas with matches | `Konzept` | |
| Plant, „Öffne, wenn …“ parcels, time capsules | `Konzept` | |
| Decorating: inspector, forms, materials, saved rooms, custom accent | `Konzept` | |
| Walking, opening effects, highlight styles, lights out | `Konzept` | |
| Close-ups of every object | `Konzept` | Only the way of opening. What the fridge, the calendar, the picture wall and „Wir“ do stays `App`; tearing off calendar pages, the wish list, the suitcase and the visit preview are `Konzept`, named on the about page |
| Fridge extras: several notes, dragging, letter magnets, looking inside | `Konzept` | The shared list itself stays `App`. In the app each note would be its own list document; the word is one field of the space |
| Lamp extras: knocking, a light for each greeting | `Konzept` | A knock is a list of up to 24 times within five seconds, played as light and vibration |
| Picture extras: a back with one line from each of you, slide night | `Konzept` | A moment gets `lines` per person (60 characters); the slide night only reads moments |
| Calendar extras: month page with circling, band of hours, stamps | `Konzept` | The date itself stays the `App` feature. The band uses hours each of you sets by hand (`wake`), never activity; stamps come from past visits and milestones |
| Cycle calendar: entries, prediction, review, sharing one by one | `Konzept` | Health data: entries may only be readable by the person who keeps them, the partner gets a separate excerpt ([REBUILD.md](REBUILD.md#where-the-data-lives-in-firestore)). An estimate, not contraception. Reminders are only switches |
| Our book and notes between its pages | `Konzept` | Every answered question of the day is kept with both answers (`book`); a note belongs to a page (`slips`) and says nothing about whether it was found |
| Letter extras: old letters, enclosures, sealing wax in the sender’s colour, airmail | `Konzept` | A letter keeps its date, sender, text, an enclosed moment (its id) or flower, and whether it goes by airmail; nobody learns when it was opened |
| Breath on the glass, the same moon | `Konzept` | A drawing is a few lines with a date (`breath`) and shows only on that day; the moon phase is calculated on the device (within 1° of five published phases in the checks) |
| Puzzle from a moment | `Konzept` | Twelve pieces, each of you holds six; the partner’s moves are simulated |
| Date extras: thread on a match, time filter, your own card, ticket stubs | `Konzept` | Own cards (`own`), agreed dates (`plan`) and stubs (`stubs`) are kept; a stub opens the form for a new moment |
| Day and night on the map, thread through your story | `Konzept` | The sun’s position is calculated from the clock (checked against solstices and equinox); nothing about the two of you is derived from it |
| Suitcase extras: tags, boarding pass, side pocket, way home | `Konzept` | The side pocket opens only on the visit day; for two days after a visit the case stands packed again (`after`), and the visit joins the souvenirs |
| Plant: tilt the can, pressed blossom | `Konzept` | Pouring needs the can tilted over the pot for a good second; the picked blossom is back the next day (`bloomAt`) and joins the pressed flowers for letters and parcels |
| Parcels: wrapping table, shaking | `Konzept` | Paper, ribbon and content are yours to choose (`packed`); a photo stays on your wall, a pressed flower is used up. The hint word is written by the sender or follows from the content |
| Close to Mila: hold a hug, hold hands | `Konzept` | The gesture lasts while the finger (or the space bar) stays down, a short tap plays it once; nobody sees how long. Gifts stand on a small tray on the coffee table |
| Lock screen and widget previews | `Konzept` | The app has its own widgets (time together, milestone, reunion) |
| Traces of your partner | `Konzept` | Only things done on purpose (`traces`), without a time; gone once you have been there, and the partner is not told |
| Photo mode, postcard | `Konzept` | The PNG is made on the device |
| The room in words | `Konzept` | One sentence for screen readers, spoken only when something changes |
| Page beside the phone on wide screens | prototype only | Portfolio feature |
| Guided tour, deep links, „Über diesen Prototyp“ | prototype only | Portfolio features, not meant for the app |

**Nothing is `Geplant` yet.** The first candidate is manual presence with a simple room, once the open decisions below are answered.

## Road to the app

1. **Answer the open decisions** that the first slice depends on: is presence part of the product at all, does the room replace the dashboard or become a tab, 3D or 2D, long-distance focus ([Open decisions](#open-decisions)).
2. **Rendering spike (1–2 days):** an isometric room drawn with Compose Canvas against SceneView/Filament. Compare APK size, start time, frame rate on a mid-range phone and how widgets could reuse it. A new library needs explicit approval.
3. **First `Geplant` slice:** manual presence states with a simple room. Set its status in this README, then build it in Android before polishing it further here.
4. **One step ahead:** from then on the prototype leads the app by at most one `Geplant` feature. When a feature ships, the prototype is brought in line with it and its status becomes `App`.

## Guided tour and first start

First-time visitors get a **guided tour** (*Rundgang*, about 30 seconds). A small card explains each step (at the top, below during a close-up) while the room acts it out:

1. *Euer Zimmer:* the camera shows the room. You are in Erfurt, Mila is in New York.
2. *Status statt Standort:* Mila sets her state by hand and her figure walks to the kitchen.
3. *Nähe ohne Worte:* a hug.
4. *Jedes Ding ist ein Fenster:* the camera flies to the letter, the seal breaks, the paper unfolds.
5. *Zettel am Kühlschrank:* the camera glides on to the fridge door.
6. *Gemeinsam einrichten:* the room changes to the *Waldhaus* mood.
7. *Jetzt du:* everything marked „Konzept“ is exploration, not a promise for the app.

Steps advance on their own after about five seconds (not with reduced motion), and *Überspringen* ends the tour at any time. Afterwards the room is exactly as before. *Einstellungen*, a drawer in „Wir“ and the page beside the phone on a wide screen replay it; the link `#tour` starts it directly.

The in-app style **introduction** (three pages with *Überspringen* and *Los geht's*) stays available from the settings. The language follows the browser (German for German browsers, English otherwise) until you pick one.

| Tour | Introduction | About this prototype |
| --- | --- | --- |
| <img src="screenshots/tour.png" width="250" alt="Tour card above the room"> | <img src="screenshots/onboarding.png" width="250" alt="Introduction, first page"> | <img src="screenshots/about.png" width="250" alt="About page with feature status"> |

Without WebGL the page shows a short, styled message instead of a blank screen.

## The room

The room is the home screen. It answers one question at a glance: *what is my person doing right now?*

**The room has the shape of the phone:** 6.6 m wide, 10.5 m deep, seen straight on, and it fills the display from edge to edge. Header and bottom row lie over it.

**Screen anatomy, top to bottom**

| Area | Content | Tap |
| --- | --- | --- |
| Header | Both avatars with a dot for each state, "Mila is …", the local time there | Avatars open your status, the line comes close to Mila |
| Header, right | Days until the next visit, settings gear | Visit / Settings |
| Scene | The 3D room on the whole display; names on arrival and on touch | See below |
| Bottom | One row with everything, sliding sideways | [Bottom row](#bottom-row) |

**Seven places instead of seventeen things**

| Place | Holds | Long press (quick action) |
| --- | --- | --- |
| **Fridge**, *Planen* | Notes; small on the door: next visit, dates, suitcase, cycle; magnet letters, the next meal inside | |
| **Picture wall**, *Momente* | Moments as grid, map and timeline, slide night, „Wir“ with souvenirs, our book | |
| **Shelf**, *Fragen & Spiele* | Question of the day, three quizzes, the games box | |
| **Side table**, *Post* | Letters; beside it parcels and time capsules; the morning note | Write a reply at once |
| **Lamp**, *Anpingen* | Ping, knock | Send a heart |
| **Window**, *Fenster* | Views, moon, breath on the glass; the plant | Water the plant |
| **The figures** | You: status. Mila: gestures and gifts | |

<img src="screenshots/room-names.png" width="250" alt="The room with the names of all seven places">

The coffee table (games), the suitcase in the last week before a visit, parcels, plant, armchair (read), desk (work) and the pet can be tapped too. They carry no name, so the picture stays calm. A tap on the empty floor sends your figure there, only on your screen; a long press lights up every place with its name.

**Gestures in the room:** drag to look around (20° to each side), pinch or scroll to zoom, two fingers to move, double tap on the floor to reset the camera. Every gesture has a button alternative (zoom buttons, the bottom row). Touch areas are at least 48 px, and a tap close to an object counts for it.

**Names and highlight.** The picture belongs to the room: on arrival all names show for two seconds, then only touch brings them back. They can also stay on or be switched off (*Symbole im Zimmer*); a choice you saved earlier is kept. Names never cover each other. The **objects themselves** show that they can be tapped, in one of three styles:

| Revealed with a long press | Three highlight styles |
| --- | --- |
| <img src="screenshots/icons-off.png" width="250" alt="Room with icons on touch, every object revealed"> | <img src="screenshots/ideas/highlight-styles.png" width="400" alt="Glow, outline and floor ring on the same object"> |

- **Glow** (default): the object shines warmly from within. In daylight it adds a thin outline, so it keeps contrast on cream.
- **Outline:** a Terracotta line around the object, slowly breathing.
- **Floor ring:** a soft ring under the object.

News lives on the object, not in a number badge: an unread letter trembles, a new parcel and a thirsty plant pulse more strongly and bounce once. If there is news on start, a toast offers a short camera tour *since your last visit*. A finger on an object lifts it a little and shows its name; sliding away cancels.

**Traces (*Spuren*).** What your partner left on purpose stays visible in the room until you have been there: your book lies askew on the picture wall, tea steams on the coffee table, a heart hangs on the fridge. One sentence says what it is when you arrive, never when it happened. The cup and the heart then stand in a free spot of the close-up and are gone once you leave.

**Photo mode.** *Foto* at the end of the bottom row hides every control. Turn and zoom the room inside the postcard frame, choose *Tag*, *Abend* or *Nacht*, write a greeting and save the card as a PNG (1200 px wide). It is created in the browser and sent nowhere.

**On a wide screen** (1024 px and more) a short text, six ways into the close-ups and the tour stand beside the phone.

| A heart left on the fridge | Photo mode | On a wide screen |
| --- | --- | --- |
| <img src="screenshots/trace.png" width="190" alt="Fridge up close, a small note with a heart hangs beside the drawing"> | <img src="screenshots/photo-mode.png" width="190" alt="The room in a postcard frame with a greeting, light buttons below"> | <img src="screenshots/desktop.png" width="520" alt="Title, three sentences and six links beside the phone"> |

**Light** follows the **partner's** state: day (warm), dusk (coral, online or needs closeness) and night (asleep or away). The window shows one view; with *Zwei Himmel* it is split into Erfurt and New York by their real clocks.

## Opening things: close-ups

Every object of the room opens as a **close-up**: the camera flies to it and its own surface is the interface. Settings and *Über diesen Prototyp* are no room objects and open as a plain page that fades in.

```mermaid
sequenceDiagram
    participant Y as You
    participant C as Camera
    participant O as Object
    participant S as Its surface (HTML)
    Y->>O: Tap
    par
        C->>O: Flies until it stands square in front (540 ms)
        O->>O: Reacts at once: the envelope lifts, the note grows, the calendar swings
    end
    O->>S: The real controls fade in exactly on the surface (120 ms)
    Y->>S: Use it, pick one thing up, put it back
    Y->>C: Tap beside it, „Zimmer“, swipe down, pinch or Back
    O->>O: Its action plays in reverse
    C->>Y: Back to the angle you had before
```

- **No panel.** Header and bottom row leave and the object is the window. Its title is written on it: on the envelope, on a strip of tape, on the calendar's header.
- **One level deeper at most.** You can pick one thing up (the list, a book, a picture, a parcel).
- **Back is one step, always.** The thing in your hand, the object, the place it hangs on (the calendar leads back to the fridge), the room. A **tap beside it** does it, and so do a swipe down, pinching, the button, Escape and the phone's back button. A near miss next to a button does not close anything, and nothing typed is lost.
- **Never blocked.** A tap skips the flight, a new target takes over in mid-air, and closing halfway leaves nothing faded, resized or misplaced.
- **It is your furniture.** Forms, colours, rotation and position from *Einrichten* are kept; whatever stands in the way fades for as long as you are there.
- **Sideways:** a swipe glides to the next thing of the same place.
- **Animationen:** *Voll* 540 ms, *Kurz* 250 ms, *Aus* and reduced motion a 150 ms fade without a flight.

| Object | The surface | What you do | Closing |
| --- | --- | --- | --- |
| **Letter** | The sealed envelope on the side table, seen from above | Break the seal: the flap opens, the paper unfolds in three folds, ink appears. Reply on the same paper; drafts are kept. Enclose a photo or a pressed flower, choose airmail (there tomorrow morning) or leave it at once; the wax has the sender's colour; old letters lie in a ribboned bundle | The paper folds up, the flap closes. Sending folds, seals and leaves the letter on the table |
| **Fridge** | The door with your notes under magnets, four small notes below | Tick on the note; take it in your hand to add and delete (with undo). Below it *Wiedersehen*, *Dates*, *Milas Koffer* and *Zyklus* each say one line and lead on. Up to four notes hang where you drag them (or press *Umhängen*), letter magnets spell one shared word, and behind the door is what you still need for the next cooking date | The notes slide back under their magnets |
| **Calendar** | The small tear-off calendar on the fridge | Tear off pages by dragging or with the button and see how many days are left; turn to the month page and circle the day with a finger or tap it; stamps mark milestones and past visits; a 24-hour band shows when you are both usually awake; wish list | It hangs as before; tearing never changes the date |
| **Status** | Your own figure up close, nine signs on a tray below | Turn a sign to set your state, choose how long, go invisible, say good night | Your figure walks to its new place |
| **Close to Mila** | Both figures at eye level, a small tray below | Hug, hold hands or lean in for as long as you keep pressing, poke, leave a coffee, flower or cookie on the small tray, write a letter | |
| **Lamp** (ping) | The lamp shade itself in a darker room | Hold it to charge, it glows brighter; four greetings, each in its own light and named (warm red, moon blue, amber, sun yellow). **Klopfzeichen:** tap a rhythm of up to five seconds, it arrives as light and vibration | The room gets light again |
| **Games box** | From the shelf onto the coffee table, seen from above: slate, deck, drawing pad, puzzle | Read the weekly duel, deal the memory cards onto the table top, lay a puzzle made from one of your moments (each of you holds half of the pieces) or take the pad in your hand | Deck and pad go back to their place |
| **Shelf** (questions) | Four question books and the games box | Pull one out; it opens as a book, a question on the upper page, the answers below. The page turns with each answer | The book goes back into its gap |
| **Dates** | The small pinboard on the fridge: cork, felt or wire | Swipe the pinned card or use the two buttons, choose how much time you have, pin your own card. On a match a red thread ties both pins; a finished date leaves a ticket stub that starts a new moment | The cards return to their pins |
| **Picture wall** (moments) | Your frames in a grid, the map, or the timeline as a strip of paper | Step into a picture, swipe on in time, give a heart, add or delete; *Wir*, *Unser Buch* and *Diaabend* start here. **Unser Buch** keeps every answered question of the day and gets thicker; slip a note between two pages | The frames hang as before |
| **Map** | It rolls down like a school map | Pan, zoom, play the story (a red thread runs from pin to pin), open a pin, set a place, read the legend. The shaded part is where it is night right now | It rolls up |
| **Suitcase** | Open on the floor, the packing list in its lid | Lift a packed thing to read what it is, tie wishes on as luggage tags, open the boarding pass at full size. The side pocket opens only on the visit day; afterwards the case stands packed for the way home | The lid closes |
| **„Wir“** | A brass plate with your days, a shelf of souvenirs and six drawers | Take a souvenir in your hand (one per visit and milestone) and go to its moment; the drawers lead to decorating, the previews, the settings, the tour and the about page | |
| **Plant** | The real plant, one step taller per level | Tilt the can over the pot (or tap the button), the new leaves unroll one by one; from level 6 it blooms, you pick the blossom, press it and enclose it in a letter. It never dies | |
| **Parcels** | The stack on the floor with a tag each | Take one, pull the ribbon, read the note; shake a sealed one (by hand or with the button) and it rattles and gives one word away; wrap a parcel of your own at the wrapping table; pack a time capsule | |
| **Window** | The pane fills the screen | Swipe through the views or split it into two skies. **Breathe on the glass** and draw with a finger, it stays until tomorrow. **Derselbe Mond** shows tonight's true moon phase | |
| **Note on the pillow** | The folded card on the sofa | Read it, put it away | It is gone until the next good night |

![Film strip: the camera flies to the letter, the seal breaks, the paper unfolds](screenshots/strip-letter.png)

More film strips: [fridge](screenshots/strip-fridge.png), [calendar](screenshots/strip-calendar.png), [status](screenshots/strip-status.png), [close to Mila](screenshots/strip-near.png), [lamp](screenshots/strip-ping.png), [table](screenshots/strip-games.png), [shelf](screenshots/strip-quiz.png), [dates](screenshots/strip-dates.png), [picture wall](screenshots/strip-photos.png), [map](screenshots/strip-map.png), [suitcase](screenshots/strip-suitcase.png), [„Wir“](screenshots/strip-us.png), [plant](screenshots/strip-plant.png), [parcels](screenshots/strip-boxes.png), [window](screenshots/strip-window.png), [note](screenshots/strip-morning.png).

| Sealed | Opened | The list in your hand | Wish list |
| --- | --- | --- | --- |
| <img src="screenshots/letter-1.png" width="190" alt="Sealed envelope on the side table"> | <img src="screenshots/letter.png" width="190" alt="The unfolded letter"> | <img src="screenshots/notes-list.png" width="190" alt="The shared list taken off the fridge"> | <img src="screenshots/visit-wishes.png" width="190" alt="Wish list in front of the calendar"> |

| The shelf | The table | A parcel | The note on the pillow |
| --- | --- | --- | --- |
| <img src="screenshots/quiz.png" width="190" alt="Four question books and the games box on the shelf"> | <img src="screenshots/games.png" width="190" alt="Slate, console, memory deck and drawing pad on the table"> | <img src="screenshots/parcel.png" width="190" alt="An opened parcel with its note"> | <img src="screenshots/morning.png" width="190" alt="A note leaning on the sofa pillow"> |

**Inside the close-ups:**

| Fridge, opened | Magnet letters | Bundle of letters | Enclose something |
|---|---|---|---|
| <img src="screenshots/fridge-inside.png" width="190" alt="The open fridge with the shelf for the next meal"> | <img src="screenshots/fridge-word.png" width="190" alt="A word made of magnet letters on the door"> | <img src="screenshots/letter-bundle.png" width="190" alt="Old letters in a bundle"> | <img src="screenshots/letter-enclose.png" width="190" alt="Photos and a pressed flower to enclose"> |

| Month sheet | Awake at the same time | Back of a photo | Slide night |
|---|---|---|---|
| <img src="screenshots/calendar-month.png" width="190" alt="A month sheet with the visit circled"> | <img src="screenshots/calendar-awake.png" width="190" alt="Two bars showing when both are awake"> | <img src="screenshots/moment-back.png" width="190" alt="The back of a photo with a line from each"> | <img src="screenshots/slide-night.png" width="190" alt="A photo projected in the dark room"> |

| Our book | Puzzle | Agreed dates | Thread and night side |
|---|---|---|---|
| <img src="screenshots/our-book.png" width="190" alt="An open book with both answers"> | <img src="screenshots/puzzle.png" width="190" alt="A puzzle of a shared moment"> | <img src="screenshots/dates-agreed.png" width="190" alt="Agreed dates with a ticket stub from the last one"> | <img src="screenshots/map-thread.png" width="190" alt="A red thread between the pins, the night side shaded"> |

| Boarding pass | Souvenir | The same moon | Breath on the glass |
|---|---|---|---|
| <img src="screenshots/boarding-pass.png" width="190" alt="A boarding pass for the visit"> | <img src="screenshots/souvenir.png" width="190" alt="A souvenir from „Wir“ with its story"> | <img src="screenshots/window-moon.png" width="190" alt="Tonight's moon above the city"> | <img src="screenshots/window-breath.png" width="190" alt="A heart drawn on the fogged glass"> |

| Pressing the blossom | Wrapping table | Holding hands | Knocking on the lamp |
|---|---|---|---|
| <img src="screenshots/plant-pressed.png" width="190" alt="The picked blossom between two pages"> | <img src="screenshots/wrapping-table.png" width="190" alt="Paper, ribbon and content for a parcel"> | <img src="screenshots/gesture-hands.png" width="190" alt="Both figures hand in hand on the rug"> | <img src="screenshots/ping-knock.png" width="190" alt="The lamp repeats a knocking rhythm"> |

**Walking.** When a state changes or you tap the floor, your figure finds a path around the furniture (a 25 cm grid), swings arms and legs and turns into the direction of travel. A tap on the armchair or the desk lets it sit down there; the cat or dog runs to you. Walking to a spot on the floor is local and never changes the shared status.

Sounds for paper, pages and magnets are synthesised and off by default (*Töne*).

## Bottom row

**One row, sliding sideways, always there in the room.** It holds every feature under its own name, so nobody has to know which object it lives in. The last visible item is always cut off, which shows that the row goes on.

*Anpingen · Brief · Tagesfrage · Zettel · Treffen · Dates · Koffer · Zyklus · Momente · Karte · Spiele · Fragen · Nähe · Status · Päckchen · Unser Buch · Wir · Fenster · Pflanze · Einrichten · Foto* (and *Morgen* after *Brief* while a note waits)

| Situation | The row |
| --- | --- |
| Looking at the room | There. A dot marks news |
| A close-up is open | Hidden, the object has the whole screen. The round button at the top right brings it back, with the current item in the middle |
| Settings, about, decorating, photo mode | Hidden |

It slides by finger, mouse wheel, dragging and arrow keys, and stays where you left it. Details: [FEATURES.md](FEATURES.md#bottom-row).

| In the room | Slid to the side | Called in a close-up | English |
| --- | --- | --- | --- |
| <img src="screenshots/room.png" width="190" alt="Room with the row at the bottom"> | <img src="screenshots/room-row.png" width="190" alt="The end of the row: Us, Window, Plant, Decorate, Photo"> | <img src="screenshots/bar-plans.png" width="190" alt="The row called in the calendar"> | <img src="screenshots/room-en.png" width="190" alt="English room"> |

## Figure states

Each figure has its own state. A state changes **where** the figure is, **how** it sits or stands and **what** it holds, so it can be read without the label. Changing a state is animated: the figure **walks** to its new place.

| State (German) | In the room | Light |
| --- | --- | --- |
| Im Zimmer | Sits on the sofa; when both are in, two cups appear and they sit closer (*tea for two*) | day |
| Online | Stands with a glowing phone | dusk |
| Arbeitet | At the desk with a laptop, typing | day |
| Kocht | At the stove with a pot, steam rises | day |
| Liest | In the armchair with a book | day |
| Braucht Nähe | On the sofa, head down, a small cloud above; the pet settles next to them | dusk |
| Unterwegs | By the door with a bag | day |
| Schläft | Walks to the sofa, lies down, the blanket pulls up, "z z z" | night |
| Weg | Walks out through the **door**; a faded shadow stays on the sofa | night |

Coming back, the figure walks in through the door. **Gute Nacht sagen** also plays *lights out*: the fairy lights and the window light go off one after another, the lamp last. Afterwards a **morning note waits on the pillow**.

| Im Zimmer | Online | Arbeitet |
| --- | --- | --- |
| <img src="screenshots/state-zimmer.png" width="250" alt="State: in the room"> | <img src="screenshots/state-online.png" width="250" alt="State: online"> | <img src="screenshots/state-arbeit.png" width="250" alt="State: working"> |
| **Kocht** | **Liest** | **Braucht Nähe** |
| <img src="screenshots/state-kocht.png" width="250" alt="State: cooking"> | <img src="screenshots/state-liest.png" width="250" alt="State: reading"> | <img src="screenshots/state-naehe.png" width="250" alt="State: needs closeness"> |
| **Unterwegs** | **Schläft** | **Weg** |
| <img src="screenshots/state-unterwegs.png" width="250" alt="State: out"> | <img src="screenshots/state-schlaeft.png" width="250" alt="State: asleep"> | <img src="screenshots/state-weg.png" width="250" alt="State: away"> |

| Leaving through the door | Lights out |
| --- | --- |
| <img src="screenshots/door.png" width="250" alt="Mila walks to the door"> | <img src="screenshots/lights-out.png" width="250" alt="The lights go out one after another"> |

**Choosing your state**

- States are **set by hand**. Nothing is detected from sensors, app usage or location.
- A state lasts until you change it, or for 1 or 4 hours. It survives a reload.
- **Invisible** shows you as *Weg*, without telling your partner.
- **Gute Nacht sagen** puts your figure to sleep and leaves a good-night note.
- The *Mila (nur Demo)* switch exists only so the prototype can show every partner state. The app must not have it.

<img src="screenshots/status.png" width="250" alt="Your figure up close, nine signs on a tray below">

## Closeness: gestures and gifts

Tap your partner's figure, the line in the header or *Nähe* in the bottom row.

- **Umarmen** (hug), **Hand halten** (hold hands), **Anlehnen** (lean in): keep pressing and the gesture lasts until you let go; the camera stays near and hearts rise. A short tap plays it for four seconds. With the keyboard, hold the space bar. How long it was is not shown to anyone.
- **Stupsen** (poke): a short nudge. Each gesture has its own vibration pattern, so it can be felt without looking.
- **Etwas dalassen** (leave something): coffee, a flower or a cookie stands on a small tray on the coffee table, up to three at once. It is a trace your partner finds later.
- If the partner is asleep or away, the message says the gesture waits in the room.

| Gestures and gifts | A hug |
| --- | --- |
| <img src="screenshots/near.png" width="250" alt="Both figures close up, a tray with gestures and gifts below"> | <img src="screenshots/gesture-hug.png" width="250" alt="Both figures hugging"> |

## Decorating the room

*Einrichten* (at the end of the bottom row) hides all buttons and opens a tray **below** the room, so every change is visible while you make it. **Tap to choose, drag to move.** A tapped piece, wall or floor gets a selection ring and opens the **inspector**: *Form · Farbe · Material · Lage* (rotate by 45°, reset). Moved furniture never ends up inside other furniture: a drop into an overlap slides to the nearest free spot, and positions snap to 25 cm. Every change can be undone (the arrow in the tray, or the toast). *Fertig* saves. The room belongs to both partners.

| Tray tab | Content |
| --- | --- |
| Stimmung | 5 moods as starting points (Gemütlich, Nordisch, Waldhaus, Nachtzug, Verliebt); **saved rooms** under your own name, switched with one tap |
| Zimmer | Walls and floor: form, colour, trim |
| Möbel | Every piece, opens the inspector |
| Deko | Pet (cat, dog, none), fairy lights, winter decor, party decor, which moment hangs in which frame |
| Fenster | New York, Erfurt, Sea, Mountains, Winter forest; *Zwei Himmel* (Erfurt left, New York right) |
| Figuren | For both figures: 6 hairstyles, 8 hair colours, 6 skin tones, 4 outfits, top and trouser colours, 4 glasses, beanie, scarf, earrings |

**Forms and materials**

| Item | Forms | Colour, material, details |
| --- | --- | --- |
| Sofa | Two-seater, corner sofa, Chesterfield, daybed, floor cushions | Fabric, velvet, leather; own cushion and blanket colours |
| Armchair | Wingback, round lounge, beanbag, rocking chair | Upholstery and frame |
| Coffee table, side table | Square, round, oval, nested pair | Wood, painted, terrazzo, glass |
| Bookshelf | Tall unit, floating shelves, cube grid, ladder | Wood, painted, metal; spine palette |
| Desk | Study desk, writing bureau, drafting table | Wood, painted, metal |
| Lamp | Heart, mushroom, arc, paper lantern | Shade and base colour; warm, cool or tinted light |
| Rug | Round, square, heart, runner, scalloped | Own colour; solid, striped or woven |
| Curtains | Long drapes, sheer, blind, none | Colour |
| Window | Grid, arched, wide | White, wood or black frame |
| Kitchen | Retro rounded or modern flat fridge | Fridge and cabinet colour, handle finish |
| Picture frames | Plain, wood, brass, polaroid, gallery cluster | Colour |
| Pinboard | Cork, felt, wire grid | Frame colour |
| Plant | Bushy, monstera, cactus, fern | Pot shape and colour |
| Map | Paper, midnight blue | Frame colour |
| Calendar, parcels | | Header and paper colour |
| Walls | Matte, accent wall, stripes, botanical, dots, wood panelling, brick | Any colour, trim colour |
| Floor | Planks, herringbone, tiles, concrete | Any colour |

**Colours:** a curated palette, a *Farben in diesem Zimmer* row so new pieces match, and a free picker (hue, saturation, brightness, hex), modelled on the app's `CustomColorPickerDialog`. All forms and colours are free.

> **Rule:** changing a form never breaks the feature. A beanbag is still the reading spot, floating shelves still open the quiz, a paper lantern still sends pings. Hotspots and camera targets are computed from the piece's bounds.

| Moods | Room: walls and floor | Inspector | Free colour |
| --- | --- | --- | --- |
| <img src="screenshots/edit-colors.png" width="190" alt="Moods tab"> | <img src="screenshots/edit-room.png" width="190" alt="Botanical wallpaper and herringbone floor"> | <img src="screenshots/edit-inspector.png" width="190" alt="Chesterfield sofa in velvet"> | <img src="screenshots/edit-colour-picker.png" width="190" alt="HSV colour picker"> |
| **Decor** | **Window** | **Figures** | **The window, full screen** |
| <img src="screenshots/edit-decor.png" width="190" alt="Decor tab"> | <img src="screenshots/edit-window.png" width="190" alt="Window tab with two skies"> | <img src="screenshots/edit-figures.png" width="190" alt="Figures tab"> | <img src="screenshots/window.png" width="190" alt="Full-screen window view"> |

| Nordic | Smitten |
| --- | --- |
| <img src="screenshots/room-nordic.png" width="250" alt="Nordic room"> | <img src="screenshots/room-smitten.png" width="250" alt="Smitten room"> |

## Apps

Every app is used on its object (see [Opening things](#opening-things-close-ups)). Every step, limit and picture is in [FEATURES.md](FEATURES.md). Drafts (letter, moment, list entry, new note, date card, parcel, time capsule) are kept.

### Play

| Overview | Question of the day | Dies oder das |
| --- | --- | --- |
| <img src="screenshots/games.png" width="250" alt="Games overview"> | <img src="screenshots/daily.png" width="250" alt="Question of the day"> | <img src="screenshots/this-or-that.png" width="250" alt="Dies oder das"> |
| **How well do you know Mila?** | **Who is more likely …?** | **Memory** |
| <img src="screenshots/quiz-partner.png" width="250" alt="Partner quiz"> | <img src="screenshots/who-is-more-likely.png" width="250" alt="Who is more likely"> | <img src="screenshots/memory.png" width="250" alt="Memory"> |

- The four question games are **books on the shelf**; memory, doodle and the puzzle lie in the games box beside them and are dealt onto the coffee table.
- **Weekly duel:** a score for both; the loser plans the next date.
- **Question of the day:** your partner's answer unlocks only after you answered.
- **Dies oder das** (*This or That*): four pairs, both choose, at the end a match percentage.
- **Partner quiz:** three questions with instant right/wrong feedback, page turns and bookmarks.
- **Memory:** six pairs dealt onto the table, 3D card flips, move counter, the partner "watches".
- **Doodle:** draw a word with five colours, the partner guesses.

<img src="screenshots/doodle.png" width="250" alt="Doodle together">

### Date ideas

Swipe or use the two round buttons. A yes from both is a **date match** with a suggested time in both time zones, which can be added to the calendar. The matched card stays pinned on the board in the room.

| Swiping | Match |
| --- | --- |
| <img src="screenshots/dates.png" width="250" alt="Date idea card"> | <img src="screenshots/date-match.png" width="250" alt="Date match"> |

### Moments

Three views of the same moments: **Raster** (grid), **Karte** (map) and **Zeitachse** (timeline by year). Add a moment with title, picture, date and, only if you want, a place. Open it full screen, **swipe sideways for the next one in time**, give hearts, delete with undo, swipe down to close. **Zimmer als Moment** saves a picture of the current room as a moment. You choose which moments hang in the frames (*Deko* tab). In the prototype the "photos" are drawn scenes.

| Grid | Full screen | New moment |
| --- | --- | --- |
| <img src="screenshots/moments.png" width="250" alt="Moments grid"> | <img src="screenshots/moment-fullscreen.png" width="250" alt="Full screen viewer"> | <img src="screenshots/moment-new.png" width="250" alt="Adding a moment"> |

#### Moments on a map

| Map | Your story, playing | Setting a place | Timeline |
| --- | --- | --- | --- |
| <img src="screenshots/map.png" width="190" alt="Map with polaroids and the line between Erfurt and New York"> | <img src="screenshots/map-story.png" width="190" alt="The pins drop one after another"> | <img src="screenshots/map-place.png" width="190" alt="A fixed pin over a movable map"> | <img src="screenshots/timeline.png" width="190" alt="Timeline by year"> |

<img src="screenshots/map-dark.png" width="250" alt="The map in dark mode">

- **Small polaroids** stand where the moments were. Close ones stack with a count; tapping a stack zooms in until it splits, tapping a photo opens it.
- Drag, pinch, scroll, double tap, the three buttons, or the keyboard (arrow keys, plus, minus).
- **Filter by year.** The play button and the slider tell your story: the pins drop one after another.
- A curved line (great circle) joins Erfurt and New York with the distance.
- **Wish places** are hollow pins. They come from date ideas with a place, once both said yes (*Nordlichter in Tromsø* is already there).
- **Ein Jahr her:** a moment whose day comes round within three days is offered at the top of the timeline and below the map.
- A small summary: how many places, and the kilometres from moment to moment.
- **On the wall,** a map with a pin for every moment hangs above the pictures and opens this view.

**Setting a place.** No moment has a place until someone adds one. The pin stays in the middle and the map moves under it; a tap recentres. The nearest city is suggested as a name and you can write your own. *Meinen Standort nehmen* asks at that moment and only for this one moment. In the prototype it is simulated: the pin lands in Erfurt and the browser's location is never requested. A place can be changed or removed at any time, with undo.

The coastlines and borders are [Natural Earth](https://www.naturalearthdata.com/) data (public domain), simplified and embedded in the page. The outline is coarse on purpose: it shows the region, not the street.

### Notes, letter, ping

- **Notes:** the shared list on the fridge door. Tick it there (pen stroke), or take it in your hand to add with Enter and delete (crumple) with undo.
- **Letter:** break the seal of the letter lying in the room, read it, reply on paper using a starter text; sending folds and seals it.
- **Ping:** hold the big button to charge it, or pick heart, good night, miss you or good morning.

| Notes | Reply | Ping |
| --- | --- | --- |
| <img src="screenshots/notes.png" width="250" alt="Shared list"> | <img src="screenshots/letter-reply.png" width="250" alt="Writing a reply on paper"> | <img src="screenshots/ping.png" width="250" alt="Ping"> |

### Next visit, us, plant, open when

- **Next visit:** a tear-off calendar with a big day counter and a hand-drawn heart, editable date (no past dates), both local times with the best time to call, a wish list.
- **Cycle calendar:** opened by a small note on the fridge, with a ring for today, day entries, a month with predictions, a review and a view that shows what the partner gets to see. Everything in detail: [FEATURES.md](FEATURES.md#cycle-calendar).
- **Us:** days together, souvenirs and six drawers, including the tour and *Über diesen Prototyp*. On the anniversary a garland and a cake appear in the room.
- **Plant:** either partner waters it, six levels, it blooms at the top and **never dies**.
- **Fridge:** *Kühlschrank öffnen* swings the door open. What you have stands on the shelf, what is missing is an outline; one button puts the missing things on your list.
- **Open when …:** sealed parcels for certain moments ("… you miss me"). **Time capsules** open only on a chosen date; you can pack your own.

| Visit | Us | Plant | Open when, capsules |
| --- | --- | --- | --- |
| <img src="screenshots/visit.png" width="190" alt="Next visit"> | <img src="screenshots/us.png" width="190" alt="Us"> | <img src="screenshots/plant.png" width="190" alt="Plant"> | <img src="screenshots/open-when.png" width="190" alt="Parcels with their tags, time capsules below"> |

### Suitcase and visit day

**The last week.** Seven days before the visit a suitcase appears next to the door. Every day Mila packs one more thing (a coat, the camera, maple syrup, socks, a book, cookies, the boarding pass), and you see it lying in the open case. You can add up to five wishes under *Bitte mitbringen*.

**The day itself.** The suitcase stands closed by the door, the fairy lights are on and the scene plays once by itself: the door opens, Mila comes in, both walk towards each other and hug. Then they sit down on the sofa. The header says *Mila ist da*, the countdown says *Heute*, and a small card says *Mila ist bei dir. Handy weg.*

*Besuchstag ansehen* (suitcase) shows the day at any time and leaves nothing behind when it ends. With reduced motion both simply stand together. A visit date in the past moves on to a new one, so the demo always has something to look forward to.

| Suitcase | The door opens, a hug |
| --- | --- |
| <img src="screenshots/suitcase.png" width="250" alt="Open suitcase with the packing list in its lid"> | <img src="screenshots/visit-day.png" width="250" alt="Hug by the door"> |

## Settings

Opened with the gear at the top right. Every change applies immediately and is saved.

| Group | Setting | Default | Effect in the prototype |
| --- | --- | --- | --- |
| Language | Deutsch / English | the browser's language | All texts |
| Appearance | System / Light / Dark | System | Theme, including the room's backdrop |
| | Accent colour: Terracotta / from the room / custom | Terracotta | Buttons and selections. *From the room* takes the sofa colour. Lightness is clamped so text on it keeps at least 4.5:1 in light and dark |
| | Tint surfaces to the room | off | A hint of the wall colour in the background |
| | Icons in the room: Always / On touch / Off | On touch | The names of the seven places |
| | Highlight: Glow / Outline / Floor ring | Glow | How tappable objects show themselves |
| | Animations: Full / Short / Off | Full | See [Opening things](#opening-things-close-ups) |
| | Graphics: Automatic / Nice / Battery saver | Automatic | Pixel ratio and shadows; automatic lowers them on slow devices |
| | Large text | off | Close-ups at 115 %, settings at 118 % |
| | Reduce motion | off (follows the system) | No camera flights, walks, pulsing or looping animation |
| | Zoom buttons | off (shown with reduced motion) | Closer, farther, reset instead of two fingers |
| | Left-handed | off | Main buttons on the left |
| | Vibration | on | A distinct pattern per gesture |
| | Sounds | off | Paper, pages, magnets, quiet |
| Privacy | Invisible | off | You appear as *Weg* |
| | Share daily timeline | off | Shows the partner's day as a colour bar below Mila's status |
| | Hide content on lock screen | on | Lock screen shows only neutral text |
| Notifications | Pings, question of the day | on | Adds or removes the card in the lock screen preview |
| | Visit countdown, new moments | on | Design only, stored but nothing is sent |
| | Quiet hours 22–7 | on | Design only |
| Names | Both nicknames (2–30 characters) | Noah, Mila | Everywhere |
| Room | Decorate, reset (with undo), lock screen and widget previews | | |
| Prototype | Simulate offline, start the tour, show the introduction again, about this prototype, reset demo | | For testing states |

| Settings, top | Settings, further down | Custom accent |
| --- | --- | --- |
| <img src="screenshots/settings.png" width="250" alt="Settings: language and appearance"> | <img src="screenshots/settings-more.png" width="250" alt="Settings: icons, highlight, animations"> | <img src="screenshots/accent-custom.png" width="250" alt="Settings with a green custom accent"> |

## Lock screen and widgets

Previews of what CoupleBubble could show outside the app. With *hide content* on (default), the lock screen never reveals names, states or messages.

| Lock: distance | Lock: status, private | Lock: ping | Widgets |
| --- | --- | --- | --- |
| <img src="screenshots/lock-distance.png" width="190" alt="Lock screen distance"> | <img src="screenshots/lock-status-private.png" width="190" alt="Lock screen with hidden content"> | <img src="screenshots/lock-ping.png" width="190" alt="Lock screen ping"> | <img src="screenshots/widgets.png" width="190" alt="Widgets"> |

## Dark mode, English, offline

Offline, a **paper plane waits on the windowsill**; it flies off once you are online again.

| Room, dark | "Us", dark | Offline banner |
| --- | --- | --- |
| <img src="screenshots/room-dark.png" width="250" alt="Dark room"> | <img src="screenshots/us-dark.png" width="250" alt="„Wir“ in the dark room"> | <img src="screenshots/offline.png" width="250" alt="Offline banner"> |

## Design system

The tokens follow the existing app (see [`AGENTS.md`](../../AGENTS.md), section 2).

**Colour**

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `background` | `#FBF8F4` | `#0F151B` | Screen and pages |
| `surface` | `#FFFFFF` | `#162B48` | Fields, tiles, bottom row |
| `surfaceContainer` | `#F1EAE0` | `#1D3456` | Icon boxes, segmented controls |
| `onSurface` | `#0F2137` | `#EAF1FA` | Text |
| `onSurfaceVariant` | `#4F5B6B` | `#AFBED2` | Secondary text |
| `outline` | `#E3D8CC` | white 10 % | 1 px borders and dividers |
| `primary` | `#0F2137` | `#97CBFF` | Feature blocks, selected segment |
| `secondary` (accent) | `#B8441C` | `#FF8A65` | Main actions |
| `secondaryContainer` | `#FBE3DA` | `#47291F` | Soft buttons, selection |

**Adaptive accent.** A custom accent (or one taken from the room) is turned into `--accent`, `--onAccent`, `--accentC` and `--onAccentC` by `accentTokens(hex, dark)`: it keeps the hue, then moves the lightness until text reaches at least 4.5:1 on the background, in light and in dark mode. A check over 2000 random colours found no pair below 4.5:1. In Compose this maps to computing `secondary`, `onSecondary` and their container roles from a seed colour.

Figure defaults: Noah `#4ECDC4`, Mila `#FF6B6B`, navy initials on both.

**Type** (Roboto / system font): screen title 22 sp extra bold, list title 15.5 sp bold, body 14 sp, support 13 sp, section label 12 sp uppercase with 1.4 sp tracking, hero number 48–56 sp extra bold. The letter uses the system's serif and cursive fonts; nothing is downloaded.

**Shape and space:** paper on objects 3–5 dp corners, feature blocks and tiles 20–24 dp, buttons fully rounded (52 dp high), 20 dp side padding, rows at least 64 dp.

**Rules:** no purple or indigo gradients, no emojis, no sparkle icons, one card layer at most, left-aligned text, 1 px borders instead of heavy shadows.

**Icons:** 24 dp line icons with 2 dp stroke; use the matching Material Symbols Rounded in the app.

**Motion:** the camera follows a critically damped spring; close-ups fly for 540 ms and slow down towards the end; a thing you pick up grows out of its place (FLIP transform); figures walk at a speed that keeps every walk under 600 ms. All of it stops with reduced motion.

**Haptics:** on confirmed actions, with a vocabulary: tick, confirm, hug (long), lean, poke (double), ping (heartbeat), seal, water. Nothing vibrates before the first tap on the page.

**Copy:** German "du", warm and short, no marketing phrases. Success messages say what the partner will see.

## Navigation model

One screen (the room) with layers on top. No navigation stack is needed.

```
Room
├── Bottom row (always there, on demand in a close-up)
├── Close-up of a place ── close-up of something on it (fridge → calendar)
│                       └─ one thing picked up at most (a letter, a book, a picture)
├── Photo mode ── the room as a postcard
├── Page (settings, about) ── fades in, back button at the top
├── Decorate tray ── inspector for the selected piece
├── Tour card
└── Previews: lock screen, widgets
```

**Back order** (Escape, the back button, a tap beside it, a swipe down; system back in the app), exactly one step each time: end the tour, leave photo mode, close an overlay, put back the thing in your hand, put away the bottom row, leave the close-up for the place it belongs to and from there for the room (it plays in reverse), leave decorate mode, then leave the app. The tour ends only with its own buttons or Back, not by a tap beside it. With predictive back in Android the reverse zoom follows the system gesture. The complete order with every gesture is in [REBUILD.md](REBUILD.md#navigation-and-back).

## Building it in Android

This section is a proposal, not something the app already does. Start with the [Road to the app](#road-to-the-app). **The full manual is [REBUILD.md](REBUILD.md)**: build order in eleven steps, data model, room plan, poses, camera and close-up maths, formulas and an acceptance checklist.

**Screens and state**

| Prototype | Compose |
| --- | --- |
| Room screen | `RoomScreen(state, onEvent)` with a `RoomViewModel` |
| Close-up of an object | A camera pose per object; the content is a composable placed on the projected corners with a `graphicsLayer` matrix. Without 3D: a **container transform** that grows from the object's bounds in the room to the full surface. **Predictive back** drives the same progress backwards, so the reverse zoom follows the thumb |
| Thing you pick up (list, book, picture) | Shared element transition from its place on the object |
| Bottom row | `LazyRow` with items sized so that the last one is always cut off; `AnimatedVisibility` in close-ups |
| Settings | Extend the existing `SettingsScreen`; a plain screen, no container transform |
| Toast with undo | `SnackbarHost`, like the existing delete flows |
| Texts | `strings.xml`, `values-en` for English |

**Rendering the room** is the largest open technical question:

| Option | Good | Bad |
| --- | --- | --- |
| Isometric 2D drawing in Compose Canvas | No new library, small, easy widgets | Fixed angle, no free rotation, walking is 2D |
| Filament (or a Compose wrapper such as SceneView) | Real 3D like the prototype | New dependency, larger APK, more work and testing |
| WebView with this page | Fast to try | Feels non-native, bridge needed, poor for widgets |

Adding a library needs explicit approval (see `AGENTS.md`). The spike in [Road to the app](#road-to-the-app) decides it. States, positions, forms and settings in this document work the same way in 2D.

**Data sketch (Firestore, fits the free Spark plan)**

Every feature has a place. The full table with fields and limits is in [REBUILD.md](REBUILD.md#where-the-data-lives-in-firestore).

| Feature | Path under `spaces/{id}` | Written by |
| --- | --- | --- |
| States | `presence/{uid}` (`state`, `until`, **no time of the change**) | only that user |
| Decorating, figures, window, frames | `room/current`, merged field by field; `presets/{presetId}` | both |
| Moments, map, backs of the pictures | `memories/{id}` (exists) plus `place`, `lines.{uid}`, `hearts` | both, a line only by its author |
| Notes on the fridge | `notes/{id}` (exists) plus its place on the door; `settings/fridge` for the word and the next meal | both |
| Visit, wishes, hours awake | `reunion/current` (exists), `visits/{id}`, `settings/rhythm` | both; hours only your own |
| Letters with enclosures and airmail | `letters/{id}`, `visibleFrom` is tomorrow for airmail | sender |
| Gestures, ping, knock, gifts, traces | `gestures/{id}` | sender; the receiver deletes it once it was played |
| Question of the day, our book, slips | `questions/{day}/answers/{uid}` and `slips/{uid}`; the rules keep the partner's answer locked until yours exists | only that user |
| Dates, matches, stubs, wish places | `dates/{ideaId}` | own vote; both |
| Suitcase, tags | `suitcase/current` | the traveller packs, the other adds wishes |
| Plant and pressed blossoms | `plant/current` | both, in a transaction |
| Parcels, time capsules | `parcels/{id}`; the text of a capsule is readable only from its day on | sender |
| Breath on the glass | `breath/{uid}` with its day | only that user |

Computed on the device and never stored: moon, night on the map, days, milestones, what lies in the suitcase, stamps and souvenirs.

Notes, moments, reunion and names already exist in the app. Device-only settings (theme, accent, surface tint, icons, highlight, animations, graphics, haptics, sounds, left-handed) belong in DataStore. **Invisible** should be done on the sender's device by writing `weg`, so the server never holds the real state. New collections need matching rules in `firebase/firestore.rules`.

Without a push backend the app can only notify while its process is alive, so pings and states cannot be promised "instantly" on the Spark plan.

## Design decisions

| Decision | Choice | Why |
| --- | --- | --- |
| Home screen | The room | It shows the partner at a glance |
| Navigation | Seven places in the room, one sliding row with everything | Two stacked rows behind a button hid the features; seventeen things on the walls hid the room. A row whose last item is cut off shows that there is more |
| Shape of the room | Rectangular, straight on, as tall as the phone | The square room seen from a corner filled about a third of the display and the figures were tiny |
| Where things live | Together at the place where you would look for them: planning at the fridge, memories on the picture wall | Fewer things to learn, and one label, one name and one glow per place |
| Closing | A tap beside it, one step at a time, with every gesture | The first thing people try. Drafts are kept, so closing never costs anything |
| Opening | The camera goes to the object, which becomes the window; always skippable | The room is a place, not a picture behind a menu |
| After closing | Ongoing states stay, one-off actions walk back | The figure never contradicts the status |
| Highlight | Glow by default, an outline added in daylight | Fits the warm room and keeps contrast |
| Status | Set by hand, can expire, invisible mode | Presence must never become surveillance |
| Names in the room | On touch by default, all for two seconds on arrival | Ten white circles hid the furniture they pointed at |
| Concept labels | One per close-up, details on the about page | Six labels on one calendar read like a warning |
| Messages | Above the bottom row, undo for seven seconds | At the top they covered the titles; five seconds were too short to read and react |
| Partner's state | Header and name tag; your own is the dot on your avatar and your figure | Said once is enough, and the room gets the space |
| Status visibility | Pose, place, prop, name tag and text | Never colour alone |
| Decorating | Tray below the room; tap to choose, drag to move | Changes stay visible |
| Colours | Moods are starting points; every piece can be overridden; the accent is contrast-clamped | Personal rooms without unreadable buttons |
| Room objects | Close-ups instead of bottom sheets | A sheet over the room made every object feel like the same menu. In a close-up the letter is paper and the fridge is a door, and the way back is the way you came. Settings are no object, so they are a plain page |
| Delete | Undo instead of a confirm dialog | Same as the app |
| Plant | Cannot die | No guilt mechanics |
| Money, streaks | No paywall, no ad unlocks, no streak pressure | Common complaints about similar apps |
| Music | Removed | Not part of the product |

How the after-closing rule was chosen (the sketch still shows the earlier corner view of the room):

![Figure after closing: stays, walks back, mixed](screenshots/ideas/after-close.png)

## Open decisions

These still need an answer before a feature can become `Geplant`:

1. **Is presence part of the product at all?** `AGENTS.md` says the app never pretends to know the partner's presence. Manual states are compatible with that idea, but the rule should be reworded first.
2. **3D or 2D isometric** (rendering spike).
3. **Daily timeline:** keep it as an opt-in, or drop it? It is the feature closest to monitoring.
4. **Relationship to the current app:** does the room replace the dashboard, or become a third tab?
5. **Long-distance only?** Visit countdown, time zones and remote dates assume it.
6. **Room conflicts:** what happens when both decorate at the same time? Proposal: last write wins per item field, plus *live co-decorating* (see [New ideas](#new-ideas)).

## Ideas

**In this section:** [Built in the prototype](#built-in-the-prototype) · [Still open](#still-open) · [Improvements](#improvements-after-the-review-of-2026-12-23) · [Connecting the apps](#connecting-the-apps) · [New ideas](#new-ideas) · [A map in the app](#a-map-in-the-app) · [Suggested order](#suggested-order)

Effort is for this prototype and the Android app together: **S** small, **M** medium, **L** large. Everything here is `Konzept` until it passes the gate in `AGENTS.md`.

### Built in the prototype

| Idea | Where |
| --- | --- |
| **Close-ups:** all 17 close-ups are used on the object itself, camera returns to your angle | [Opening things](#opening-things-close-ups) |
| Letter pilot: tremble, seal, unfold, ink, fold and seal | [Opening things](#opening-things-close-ups) |
| Walking figures with paths around furniture, arrival poses, partner reactions, tap the floor to walk | [Opening things](#opening-things-close-ups) |
| An opening effect for every object, skippable; *Animationen: Voll / Kurz / Aus* | [Opening things](#opening-things-close-ups) |
| Pinch, two-finger pan, double tap to reset, swipe down and sideways, 48 px targets | [The room](#the-room), [Bottom row](#bottom-row) |
| One sliding bottom row with everything | [Bottom row](#bottom-row) |
| **Seven places** (2026-12-24): calendar, dates, suitcase and cycle at the fridge; map, „Wir“ and our book on the picture wall; games on the shelf; status at your own figure | [The room](#the-room) |
| **The room fills the display**, straight on, on every phone size | [The room](#the-room) |
| Tap beside, back button, swipe down: one step back; drafts everywhere; one label per close-up; messages at the bottom | [Navigation model](#navigation-model) |
| Furniture collision, snapping and undo | [Decorating](#decorating-the-room) |
| Long press quick actions, one-time gesture hints | [The room](#the-room) |
| Icons always / on touch / off; glow, outline, floor ring; a long press on the floor shows everything | [The room](#the-room) |
| News on the object and *since your last visit*; drafts | [The room](#the-room), [Apps](#apps) |
| Left-handed mode, synthesised sounds, paper plane while offline, adaptive graphics | [Settings](#settings) |
| Door, animated status changes, lights out | [Figure states](#figure-states) |
| **Moments on a map:** polaroids, stacks, year filter, story slider, wish places, *Ein Jahr her*, places by hand, map on the wall, timeline | [Moments on a map](#moments-on-a-map) |
| **Visit day:** suitcase, reunion at the door, preview | [Suitcase and visit day](#suitcase-and-visit-day) |
| Names that never overlap, focus that stays inside what is open | [The room](#the-room), [Accessibility](#accessibility) |
| Deep customisation: 19 items with forms, materials, details and any colour, saved rooms, more figure options and skin tones | [Decorating](#decorating-the-room) |
| Custom accent with contrast clamp, surface tint | [Design system](#design-system) |
| Tea for two, two skies, morning note, time capsule, own photos in frames, mood cloud, sleeping pet, anniversary decor, room snapshot | [Figure states](#figure-states), [Apps](#apps) |
| **Inside the close-ups:** open fridge, magnet words, knocking lamp, slide night, month sheet, our own book, old letters, breath on the glass, souvenirs, puzzle, agreed dates, day and night on the map, boarding pass, pressed blossom, wrapping table, holding hands | [Opening things](#opening-things-close-ups) |
| **The room around the close-ups:** calm picture with names on arrival, state said once, traces, photo mode with postcard, the room in words, page beside the phone | [The room](#the-room) |
| Guided tour, browser language, status labels, about page, WebGL fallback | [Guided tour](#guided-tour-and-first-start) |
| Keyboard and screen reader access to the 3D objects | [Accessibility](#accessibility) |
| Deep links and the screenshot/check script | [Technical notes](#technical-notes) |

### Still open

| Idea | What it adds | Effort |
| --- | --- | --- |
| Close-ups on real phones | Speed and touch were only measured on a computer | S |
| Place from the photo | Suggests where a moment was, after asking | M |
| While you were away | The hug or poke you missed is played again when you come back | M |
| Both tap | Both touch the same object at the same time, something special happens | M |
| Voice note on the side table | Hear the voice, not only read | M |
| Fridge drawings | Sketch directly on a note | M |
| Draw your own poster | A personal picture for the empty wall | M |
| Unlock by milestones | New furniture at 100 and 365 days, free | M |
| Balcony or kitchen | A second area for stargazing or cooking dates | L |
| Interactive widget | Send a heart straight from the home screen | M |
| Live wallpaper | The room as the phone's wallpaper | L |
| Watch tile | Partner state and a ping on the wrist | L |

**Considered and rejected:** music player (removed), automatic presence from phone sensors or location, "last seen" times and read receipts, paid pet food, streaks that break.

### Improvements after the review of 2026-12-23

Found by looking at the finished prototype again (all close-ups, day and night, light and dark), most valuable first:

| Improvement | What was seen, what it adds | Effort |
| --- | --- | --- |
| **Two phones, one room** | Only Noah's side can be seen today. From 1024 px, Noah's phone stands left and Mila's right: a ping on one lights the lamp on the other. On a phone, a button changes sides. Shows the idea without a word of explanation | L |
| **The room follows the clock** | At 22:30 the room is as bright as at noon, also in the dark theme. Light and lamps follow your own time, the window follows the partner's; day, evening and night stay as a choice by hand | S |
| **Real handwriting** | Letters use the device's serif font and look different on every phone. A small stroke alphabet drawn on the canvas, one hand for each of you | M |
| **Quieter morning note** | The note is half empty and floats before plain surfaces. Show more of the table: the cup, the light of the morning | S |
| **Room for more code** | The limit was raised from 480 to 520 KB for the cycle calendar on 2026-12-23; about 13 KB are left. Remove unused code before the next large feature | S |

### Connecting the apps

The 17 close-ups are ordered into seven places since 2026-12-24 ([The room](#the-room)). No feature was removed. Next come things that lead from one place to another.

| Idea | What it connects | Effort |
| --- | --- | --- |
| **Unser Abend** | A date both said yes to becomes one thread: the day on the calendar, the shopping list on the fridge, dimmed light and the right game that evening, and afterwards the offer to keep it as a moment | L |
| **Etwas dalassen** | One start for everything you give: first what (words, photo, blossom, coffee), then how it arrives (now, tomorrow morning, by airmail, as *Öffne, wenn …*) | M |
| **Unser Buch collects** | Answers, letters, pressed blossoms, boarding passes: on each of them a quiet *Ins Buch kleben*. Nothing is collected by itself | M |
| **Duel leads to a date** | Whoever loses the weekly duel gets three date cards to choose from | S |

**Reversed on 2026-12-24:** a scrolling bar was rejected the day before because it hides what is behind the edge. Used on a phone, two stacked rows were worse: they covered the object, needed two taps and had to be learned. The row now answers the old worry by always cutting off its last item, by its order (what you need daily comes first) and by the places in the room, which show the same things. **Still rejected:** a grid of all apps (looks like any phone and makes the room superfluous).

### New ideas

| Idea | What it adds | Effort |
| --- | --- | --- |
| Live co-decorating | While both decorate, you see the partner's selection ring and name on the piece they hold; changes merge per item field. Answers open decision 6 | M |
| Two halves of one room | Each half carries one city's light and time; on visit day the dividing wall dissolves | L |
| Room time-lapse | *Unser Zimmer im Wandel*: a year of decorating replayed in 10 seconds, savable as a moment | M |
| Bedside mode | While charging at night, a dimmed room as a clock; nothing rings | M |
| High-contrast room | Strong outlines, no glow, flat colours for low vision | S |
| Breathe together | Both hold the lamp at the same time: a shared one-minute breathing animation | M |
| Seasons from both places | Opt-out decor for both locales (Advent in Erfurt, Thanksgiving in New York) | S |
| Postcards | A pin on the map can be sent as a postcard and lands with the letters | M |
| Gentle weekly check-in | *Wie geht's uns?* on the sofa, private until both have answered | M |
| Advent calendar for each other | 24 doors by the window, each of you fills twelve; a door opens only on its day | M |
| **Weiße Fahne** | After an argument, a small peace sign on the table. No words needed, and no count of who put it there first | S |
| Secret drawer | A drawer in „Wir“ that opens when both type the same word | S |
| Recipe box | Your dishes as cards by the stove; the next cooking date takes its ingredients from there | M |
| Knocking before a call | „Hast du kurz Zeit?“ as a knock on the door, answered with *jetzt*, *später* or nothing at all | S |
| One shared candle | Light it together: for an hour both rooms dim | S |
| Shelf of firsts | First trip, first snow, first burnt cake: small things that tell a story | M |
| *Stadt, Land, Wir* | The old pen-and-paper game with categories that only you two know | M |
| Globe of dreams | Turn it and mark places you dream about, without a plan | M |
| **Umzug** | When you move in together the countdown ends, you pack the room into boxes, and it stays as a memory | L |

### A map in the app

The prototype shows how it should feel ([Moments on a map](#moments-on-a-map)). For Android these points are settled or open:

**Privacy (decided, see `AGENTS.md`)**

- **No place by default.** A place is attached per moment, only by the user.
- **Exact** places come from a pin set by hand, or from `ACCESS_FINE_LOCATION` **in the foreground**, asked for at the moment the place is attached. Never in the background.
- Places are visible to the two of you only, can be removed at any time and are **never used to show where someone is now**.
- The reunion's live distance stays rounded to about 10 km, as today.

**Technical notes**

- A real map needs a new library (for example Google Maps SDK or MapLibre) and therefore approval. The drawn map needs none: about 10 KB of outlines and a Compose Canvas.
- Data: the moment gets an optional `place` (`name`, `lat`, `lng`).
- Reading the place from a photo has to happen before the photo is compressed, and Android's photo picker may strip location data. Check this early.

### Suggested order

| Step | Content | Why |
| --- | --- | --- |
| 1 | Answer the open decisions, rendering spike | Gate for anything `Geplant` |
| 2 | Manual presence with a simple room in Android | Highest value, smallest slice |
| 3 | Moments on a map in the app | The prototype and the privacy rules are ready; works without the room |
| 4 | Live co-decorating | Needed once the room is shared for real |
| 5 | One small ritual (*Weiße Fahne* or the shared candle), then others | One at a time; both are small and need no new data |

## Privacy

Presence features can slide from care into control. The rules of this design:

- Nothing is detected automatically; every state is a deliberate choice.
- No "last seen", no durations, no read receipts.
- Invisible mode looks exactly like *Weg*.
- The timeline is off by default.
- The lock screen hides content by default.
- Live location is only a rough distance, as in the app's reunion feature. Exact places exist only on moments, chosen by the user ([Moments on a map](#moments-on-a-map)).
- Traces carry no time, and nobody learns whether you have seen them. A postcard stays on the device.
- The cycle calendar shares nothing but the values switched on one by one and the wish set by hand. Notes, sex, tests, pill and temperature have no switch at all. The note on the fridge shows the day only if it is shared.
- Walking in the room is local and never changes the shared status.

## Accessibility

- Buttons, switches and checkboxes are real controls with names and states; pages and toasts have roles.
- **The 3D objects are reachable by keyboard:** the arrow keys move a focus through the seven places in a fixed order, the focused one is highlighted in the room and Enter opens it. Their buttons stay in the accessibility tree when names are hidden, and each says what the place holds. The bottom row is a list of buttons with arrow keys, Home and End.
- **The room in words:** a live sentence says what a glance shows, for example „Mila liest gerade, gemütlich im Sessel. Auf dem Tisch liegt ein Brief.“
- Touch targets are at least 48 px; a tap within 24 px of an object counts for it. Name tags have large hit areas.
- Every gesture has a non-gesture alternative: zoom buttons, the bottom row, and the long press actions also exist in the close-ups.
- Status is shown with text and pose, not only colour; highlight is light *and* movement.
- Reduced motion (and *Animationen: Aus*) removes flights, walks and pulsing; the tour no longer advances on its own.
- **Close-ups are real controls:** buttons, checkboxes and fields lie on the 3D surface as HTML. Swipes, pinch and dragging a calendar page each have a button.
- **Focus stays where you are:** Tab moves only inside the open close-up, picture or page and the bottom row, or the tour, and returns to where it was when a layer closes. Opening one moves the focus to its title. Focus rings appear for the keyboard, not after a tap.
- The map works with the arrow keys, plus and minus; every pin is a button with title, place and date.
- No text is smaller than 12 px, also on tags and icons.
- Large text setting; the custom accent always keeps 4.5:1.

Not done yet: a test with a real screen reader (TalkBack, VoiceOver). In the app, follow section 5 of `AGENTS.md`.

## Limits of the prototype

- The partner is simulated; answers and scores are fixed sample values.
- No accounts, no sync, no notifications.
- Gifts on the table and the envelope lying in the room are gone after a reload; sent letters stay in the bundle, and states, room, saved rooms, lists, moments, places, wishes, drafts and settings are kept.
- Moment pictures are drawn scenes, not photo uploads.
- The map is a simplified outline without streets or search; *Meinen Standort nehmen* is simulated.
- Mila's packing list is fixed; dates of the sample moments are counted back from today.
- Tested with Playwright in Chromium (software rendering, phone viewports, touch emulation), not yet on a range of real phones.
- The speed of the close-ups was measured with software rendering on a computer, not on a phone.
- The bundled three.js build logs a deprecation warning.
- Data such as distance and time zones is fixed to Erfurt and New York.

## Technical notes

| File | Purpose |
| --- | --- |
| `index.html` | The whole prototype: styles, data and texts, 3D scene, UI, apps, settings |
| `lib/three.min.js` | Local copy of three.js |
| `screenshots/` | Images used in the documents (540 px wide; film strips and form sheets are wider) |
| `FEATURES.md`, `REBUILD.md` | Feature book and building manual, written by hand |
| `REFERENCE.md` | Values and texts, generated from `index.html` |
| `tools/shots.mjs` | Screenshot and smoke check script (not served) |
| `tools/docs.mjs` | Writes `REFERENCE.md` and checks all documents (not served, needs only Node) |

The website's Dockerfile copies **only** `index.html` and `lib/three.min.js`. Keep the prototype in those two files, or update the Dockerfile together with a split.

- **Storage:** `cb3d.v3` in `localStorage`, migrated once from `cb3d.v2` (old wall, floor, sofa, rug and figure looks map onto the new item model; *Beschriftungen* becomes *Symbole im Zimmer*). *Reset demo* in the settings clears it.
- **Older saved data:** moments saved before the map get a date and stay without a place; sample moments get their sample place.
- **Map data:** `GEO` holds Natural Earth 1:50m land and borders as delta-coded text (0.1°, about 10 KB, public domain), drawn in Web Mercator on a canvas. `drawMap` serves the close-up and the map on the wall.
- **Close-ups:** `STATIONS[id]` describes an object (its surface in the room, its width and place on the screen, what it does on entering and leaving, its HTML). The code around it knows no single object: it derives the camera pose from the surface, puts the HTML on the four projected corners with `matrix3d`, fades whatever a ray hits in front of it and flies back to the room camera. A new object only needs a new entry and its checks.
- **Rendering:** nothing is drawn while a close-up stands still. In the room, frames are drawn at full rate only while something moves, at about 15 fps when idle and not at all in a hidden tab. *Grafik: Automatisch* measures frame times and lowers the pixel ratio and shadows on slow devices.
- **Deep links** (combine with `&`):

| Link | Opens |
| --- | --- |
| `#tour` | The guided tour |
| `#lang=en`, `#lang=de` | Language |
| `#brief`, `#quiz`, `#dates`, `#spielen`, `#treffen`, `#momente`, `#karte`, `#zeitachse`, `#koffer`, `#zyklus`, `#zettel`, `#ping`, `#pflanze`, `#paeckchen`, `#wir`, `#einstellungen`, `#ueber`, `#status`, `#naehe` | That app |
| `#einrichten`, `#einrichten/farben`, `#einrichten/zimmer`, `#einrichten/sofa` … | Decorate mode, a tab or a piece in the inspector |
| `#status/kocht` (any state) | Sets Mila's state |
| `#besuchstag` | Preview of the visit day |
| `#fenster`, `#sperrbildschirm`, `#widgets` | Window view, lock screen, widgets |

- **Test hook** `window.cb`: `open(id)`, `close()`, `setState(who, state, demo)`, `openEdit(tab)`, `closeEdit(save)`, `sel(item, tab)`, `item(id, key, value)`, `undo()`, `openLock(view)`, `openHome()`, `openWindow()`, `photo()`, `onboarding(page)`, `set(key, value)`, `gesture(type, text)`, `tour()`, `endTour()`, `skip()`, `reveal()`, `lightsOut()`, `snapshot()`, `visit(preview)`, `endVisit()`, `viewer(index)`, `map()`, `sun(time)`, `moon(time)`, `state()`, `tab()`, `station()` (state of the open close-up, for the checks), `gaps()` (screen edges without wall or floor), `thick()` (our book), `head(who)` (a figure on the screen).
- **Checks and screenshots** (Playwright; a global install is used if the repository has none):

```
node docs/mockup3d/tools/shots.mjs --check      # every app, state, form and setting, the tour, deep links,
                                                # touch, map, visit day, focus trap, overlapping names,
                                                # migration, phone viewport, no WebGL, close-ups
                                                # (fit, traces, contrast, targets, speed); fails on
                                                # console errors or any non-file request
node docs/mockup3d/tools/shots.mjs --check map  # only the checks with "map" in their name
node docs/mockup3d/tools/shots.mjs              # retakes all screenshots (540 px wide)
node docs/mockup3d/tools/shots.mjs room letter  # retakes only these
node docs/mockup3d/tools/shots.mjs --strip      # films the close-ups with a hand-stepped clock
node docs/mockup3d/tools/shots.mjs --forms      # two sheets with every form of every piece
node docs/mockup3d/tools/docs.mjs               # writes REFERENCE.md from index.html
node docs/mockup3d/tools/docs.mjs --check       # do the documents still fit the prototype?
```

Run both checks before every push to `main` that touches `docs/mockup3d/` (it redeploys the live demo). **Documents and screenshots change in the same commit as the prototype**; which document is for what stands in [REBUILD.md](REBUILD.md#keeping-the-documents-up-to-date).
