# Features: everything the 3D room can do

The complete feature book of the prototype, one chapter per place in the room, with a picture of every state worth knowing. It describes **what the user sees and does, down to limits, timings and what is saved**.

| You want to know | Read |
| --- | --- |
| What a feature does and looks like | this file |
| How to build it: data model, maths, order of work | [REBUILD.md](REBUILD.md) |
| Every text in German and English, colour, form and default value | [REFERENCE.md](REFERENCE.md) (generated from the source) |
| Why it is like this, status, ideas, privacy | [README.md](README.md) |

**How to read it.** Sizes are in the prototype's virtual pixels: the phone is 412 × 915, one pixel is one dp. *You* are Noah, your *partner* is Mila; both names can be changed. UI texts are quoted in German, the English text is in the reference. **Saved** names the field in the stored state ([data model](REBUILD.md#data-model)). The mark **App**, **Konzept** or **mixed** says whether the Android app has the feature today ([Feature status](README.md#feature-status)).

> **This file is kept up to date all the time.** Whoever changes a feature changes its chapter, its pictures and the reference in the same commit. `node docs/mockup3d/tools/docs.mjs --check` fails if an app, state, setting, object or piece of furniture is missing here ([rules](REBUILD.md#keeping-the-documents-up-to-date)).

## Contents

1. [Feature index](#feature-index)
2. [First start](#first-start): introduction, tour, language
3. [The room](#the-room): screen, camera, objects, news, traces, light
4. [Figures and states](#figures-and-states)
5. [How every close-up behaves](#how-every-close-up-behaves)
6. [Key board: status](#key-board-status)
7. [Close to your partner](#close-to-your-partner)
8. [Lamp: ping and knock](#lamp-ping-and-knock)
9. [Letter](#letter)
10. [Fridge: notes, word, next meal](#fridge-notes-word-next-meal)
11. [Calendar: next visit](#calendar-next-visit)
12. [Cycle calendar](#cycle-calendar)
13. [Good night and morning note](#good-night-and-morning-note)
14. [Table: games](#table-games)
15. [Shelf: questions and our book](#shelf-questions-and-our-book)
16. [Pinboard: dates](#pinboard-dates)
17. [Picture wall: moments](#picture-wall-moments)
18. [Wall map](#wall-map)
19. [Suitcase](#suitcase)
20. [Visit day and the days after](#visit-day-and-the-days-after)
21. [Cabinet: „Wir“](#cabinet-wir)
22. [Plant](#plant)
23. [Parcels and time capsules](#parcels-and-time-capsules)
24. [Window](#window)
25. [Pet, armchair, desk](#pet-armchair-desk)
26. [Decorating](#decorating)
27. [Photo mode](#photo-mode)
28. [Bottom bar](#bottom-bar)
29. [Settings](#settings)
30. [About page](#about-page)
31. [Lock screen and widgets](#lock-screen-and-widgets)
32. [Offline, dark mode, English, large text](#offline-dark-mode-english-large-text)
33. [Messages, undo, vibration, sound](#messages-undo-vibration-sound)
34. [Keyboard and screen reader](#keyboard-and-screen-reader)
35. [Wide screens and no 3D](#wide-screens-and-no-3d)

## Feature index

Every app and view with its id. The id opens it in the test hook (`cb.open('mail')`) and as a deep link (`#mail`, German aliases are in the [reference](REFERENCE.md#deep-links)).

| Id | Feature | Where in the room | Status | Chapter |
| --- | --- | --- | --- | --- |
| `status` | Set your state, duration, invisible, good night | Key board by the door | Konzept | [Key board](#key-board-status) |
| `near` | Hug, hold hands, lean in, poke, gifts | The two figures | Konzept | [Close](#close-to-your-partner) |
| `ping` | Send a greeting as light, knock a rhythm | Lamp | Konzept | [Lamp](#lamp-ping-and-knock) |
| `mail` | Read, answer, keep letters | Side table | Konzept | [Letter](#letter) |
| `list` | Shared notes; letter magnets and looking inside | Fridge | mixed | [Fridge](#fridge-notes-word-next-meal) |
| `calendar` | Next visit, month page, wishes, hours awake | Wall calendar | mixed | [Calendar](#calendar-next-visit) |
| `cycle` | Cycle calendar: entries, prediction, review, sharing | Paper behind the wall calendar | Konzept | [Cycle calendar](#cycle-calendar) |
| `morning` | Your partner's answer to your good night | Pillow on the sofa | Konzept | [Morning note](#good-night-and-morning-note) |
| `games` | Weekly duel and the way to all games | Coffee table | Konzept | [Table](#table-games) |
| `memory` | Memory, six pairs | Coffee table | Konzept | [Table](#memory) |
| `doodle` | Draw a word, the partner guesses | Coffee table | Konzept | [Table](#doodle) |
| `games` (puzzle) | Puzzle from one of your moments | Coffee table | Konzept | [Table](#puzzle) |
| `quiz` | Five books | Bookshelf | Konzept | [Shelf](#shelf-questions-and-our-book) |
| `daily` | Question of the day | Book, and the row below the room | Konzept | [Shelf](#question-of-the-day) |
| `tot` | This or That | Book | Konzept | [Shelf](#this-or-that) |
| `know` | How well do you know your partner? | Book | Konzept | [Shelf](#how-well-do-you-know-mila) |
| `who` | Who is more likely …? | Book | Konzept | [Shelf](#who-is-more-likely) |
| `buch` | Our book with every answered question | Book | Konzept | [Shelf](#our-book) |
| `dates` | Date ideas, matches, agreed dates, stubs | Pinboard | Konzept | [Pinboard](#pinboard-dates) |
| `photos` | Moments as grid, map, timeline; slide night | Picture frames | mixed | [Moments](#picture-wall-moments) |
| `map` | Moments and wish places on a map | Wall map | Konzept | [Map](#wall-map) |
| `suitcase` | What the partner packs, tags, boarding pass | By the door | Konzept | [Suitcase](#suitcase) |
| `us` | Days together, souvenirs, six drawers | Cabinet above the door | mixed | [Cabinet](#cabinet-wir) |
| `plant` | Water together, pick and press the blossom | Plant | Konzept | [Plant](#plant) |
| `boxes` | „Öffne, wenn …“, own parcels, time capsules | Parcels on the floor | Konzept | [Parcels](#parcels-and-time-capsules) |
| `window` | Views, two skies, moon, breath on the glass | Window | Konzept | [Window](#window) |
| `settings` | All settings | Gear at the top | mixed | [Settings](#settings) |
| `about` | About this prototype, feature status | Settings, cabinet | prototype | [About](#about-page) |

Three more objects react without opening anything: `pet`, `armchair` and `desk` ([chapter](#pet-armchair-desk)).

## First start

**Status:** prototype only (tour), App (introduction with three pages).

- **Language** follows the browser: German for German browsers, English for all others, until you choose one in the settings.
- **Guided tour.** On the very first visit a card explains the room in seven steps of 4.8 s each, while the room acts them out: the room, a state change (Mila walks to the kitchen), a hug, the letter, the fridge, a new room mood, and what „Konzept“ means. The card stands at the top, during a close-up at the bottom. *Weiter* goes on, *Überspringen* ends it, Escape too. With reduced motion the steps wait for a tap. Afterwards **every value is put back** (states, room, letter, notes).
- **Again:** settings → *Rundgang starten*, a drawer in the cabinet, the page beside the phone, or `#tour`. Before you have seen it, its button stands where the camera button will be.
- **Introduction.** Three quiet pages with *Überspringen* and *Los geht's* (settings → *Einführung erneut zeigen*).
- **Coming back.** If something new lies in the room, a message offers a camera round *seit deinem letzten Besuch*: the camera looks at each object with news in turn and returns.

| Tour card, step 1 | Introduction, page 1 | About this prototype |
| --- | --- | --- |
| <img src="screenshots/tour.png" width="250" alt="Tour card, step 1"> | <img src="screenshots/onboarding.png" width="250" alt="Introduction, page 1"> | <img src="screenshots/about.png" width="250" alt="About this prototype"> |

**Saved:** `set.lang`, `set.langSet`, `set.toured`, `set.onboarded`, `set.lastVisit`.

## The room

**Status:** Konzept (the room as home screen).

### The screen

| The room by day, your partner is in | Dark theme | English, bar always shown |
| --- | --- | --- |
| <img src="screenshots/room.png" width="250" alt="The room by day, your partner is in"> | <img src="screenshots/room-dark.png" width="250" alt="Dark theme"> | <img src="screenshots/room-en-bar-always.png" width="250" alt="English, bar always shown"> |

| Area | Size | Content and tap |
| --- | --- | --- |
| Status line | top 34 px | Decoration of the phone frame |
| Top bar | up to 96 px | Both avatars (open the key board) · „{Partner} ist im Zimmer“ with the city and local time (come close) · days to the visit (opens the calendar) · gear |
| Scene | 600 px high, 558 with the bar always shown, 540 or 468 while decorating | The 3D room |
| On the scene | top left: your own state · top right: camera, *Einrichten* | Key board · photo mode · decorate mode |
| Hint line | bottom of the scene | „Lange auf den Boden drücken zeigt alles“, until you did it once |
| Panel | below | *Anpingen* and *Brief* as large buttons · question of the day as one row · *Programme* |

On the visit day the panel steps back: „Mila ist bei dir. Handy weg. …“ with *Moment festhalten* and *Nochmal ansehen*.

### Looking around

| Gesture | Effect | Limits | Button instead |
| --- | --- | --- | --- |
| Drag with one finger | Turns the room | sideways .05 to 1.5 rad, height .2 to 1.05 rad, so walls never cover the room | – |
| Pinch, mouse wheel | Zoom | .55 to 1.25 of the normal distance | *Zoom-Knöpfe* |
| Drag with two fingers | Moves the view | ±2.2 m | – |
| Double tap on the floor (within 320 ms) | Resets the camera | | *Zurücksetzen* |

The camera always follows a critically damped spring (about 350 ms), so it never jumps and never overshoots.

### Touching objects

| Action | What happens |
| --- | --- |
| Tap on an object | The camera flies to it ([close-ups](#how-every-close-up-behaves)). A tap up to 24 px beside a small object still counts |
| Finger resting on an object | It lifts a little and its name appears; slide away to cancel |
| Tap on the empty floor | Your figure walks there. Only in the states *Im Zimmer*, *Online* and *Braucht Nähe*, only on your screen, and it never changes your state |
| Tap on a figure or its name tag | Your own: key board. Your partner's: close-up |

**Long press (520 ms) is a shortcut:**

| Object | Shortcut |
| --- | --- |
| Floor | All objects light up and show their names for 2.2 s |
| Lamp | Sends a heart at once |
| Letter | Opens a blank reply |
| Plant | Waters it |
| Pet | Runs to you |
| Any other | Shows its name for 1.6 s |

| All names after a long press on the floor | Glow, outline, floor ring |
| --- | --- |
| <img src="screenshots/icons-off.png" width="250" alt="All names after a long press on the floor"> | <img src="screenshots/ideas/highlight-styles.png" width="360" alt="Glow, outline, floor ring"> |

**Names and round buttons.** On arrival all names show for two seconds, afterwards the picture belongs to the room. *Symbole im Zimmer* offers *Immer*, *Bei Berührung* (default) and *Aus*. Buttons that would cover each other move apart; a name looks for space below, above or beside its button and is left out if there is none. Small objects (cabinet, key board, window, parcels, armchair, plant, pet, desk) show their button only on touch.

**Highlight.** Objects you can tap show it themselves: *Leuchten* (warm glow from within, plus a thin outline by day), *Umriss* (Terracotta line, a slightly larger copy of the shape) or *Bodenring*.

### News on the objects

There are no number badges. The object itself says it:

| News | Sign | Goes away when |
| --- | --- | --- |
| Unread letter | The envelope trembles and glows | you break the seal |
| Unopened parcel | Pulses more strongly, one hop | you open one |
| New moment | Frames pulse | you open the picture wall |
| Thirsty plant (level 1 or 2) | Pulses | it reaches level 3 |

### Traces

What your partner left **on purpose** stays in the room until you were there: one of the books sticks out of the shelf, tea steams on the coffee table, a heart hangs on the fridge. In the close-up one sentence says what it is, **never when it happened**, and your partner is not told that you saw it. Leaving the close-up clears it.

| A heart left on the fridge |
| --- |
| <img src="screenshots/trace.png" width="250" alt="A heart left on the fridge"> |

**Saved:** `traces.quiz`, `traces.games`, `traces.list`.

### Light, season, celebration

- **Light follows your partner's state:** *day* is warm, *dusk* is coral (online, needs closeness), *night* is dark with lit windows and lamps (asleep, away). The change is a soft transition.
- **Winter:** snow falls outside, a small tree stands in the corner (*Weihnachtsdeko*).
- **Party decor and anniversary:** a garland of flags and a cake with candles; on your anniversary (24 August) by itself.
- **Fairy lights** can hang along the wall.

| Party decor and fairy lights | Night, because your partner sleeps | Mood „Nordisch“ | Mood „Verliebt“ |
| --- | --- | --- | --- |
| <img src="screenshots/room-party.png" width="190" alt="Party decor and fairy lights"> | <img src="screenshots/state-schlaeft.png" width="190" alt="Night, because your partner sleeps"> | <img src="screenshots/room-nordic.png" width="190" alt="Mood „Nordisch“"> | <img src="screenshots/room-smitten.png" width="190" alt="Mood „Verliebt“"> |

**Saved:** `room.season`, `room.party`, `room.lights`, `room.view`, `room.twoSkies`.

## Figures and states

**Status:** Konzept. Both of you have a figure and a state. A state changes **where** the figure is, **how** it sits and **what** it holds, so it reads without words or colour.

| Id | State | In the room | Light |
| --- | --- | --- | --- |
| `zimmer` | Im Zimmer | Sits on the sofa. If both are in, two cups appear and they sit closer (*tea for two*) | day |
| `online` | Online | Stands with a glowing phone | dusk |
| `arbeit` | Arbeitet | Sits at the desk and types | day |
| `kocht` | Kocht | Stands at the stove, the pot steams | day |
| `liest` | Liest | Sits in the armchair with a book | day |
| `naehe` | Braucht Nähe | On the sofa, head lowered, a small cloud above; the pet lies down beside them | dusk |
| `unterwegs` | Unterwegs | By the door with a bag | day |
| `schlaeft` | Schläft | Lies on the sofa, blanket pulled up, „z z z“ | night |
| `weg` | Weg | Leaves through the door, a faded shadow stays on the sofa | night |

| Im Zimmer | Online | Arbeitet |
| --- | --- | --- |
| <img src="screenshots/state-zimmer.png" width="250" alt="Im Zimmer"> | <img src="screenshots/state-online.png" width="250" alt="Online"> | <img src="screenshots/state-arbeit.png" width="250" alt="Arbeitet"> |

| Kocht | Liest | Braucht Nähe |
| --- | --- | --- |
| <img src="screenshots/state-kocht.png" width="250" alt="Kocht"> | <img src="screenshots/state-liest.png" width="250" alt="Liest"> | <img src="screenshots/state-naehe.png" width="250" alt="Braucht Nähe"> |

| Unterwegs | Schläft | Weg |
| --- | --- | --- |
| <img src="screenshots/state-unterwegs.png" width="250" alt="Unterwegs"> | <img src="screenshots/state-schlaeft.png" width="250" alt="Schläft"> | <img src="screenshots/state-weg.png" width="250" alt="Weg"> |

- **Walking.** The figure finds its way around the furniture, swings arms and legs and turns in walking direction. Coming back from *Weg* it enters through the door.
- **Name tags** show name, state and a coloured dot. They never overlap.
- **Set by hand, always.** Nothing is read from sensors, app use or location. There is no „zuletzt online“.
- **Sentence and second line** of every state (for the top bar and the lock screen) are in the [reference](REFERENCE.md#states).

| Mila leaves through the door | Good night, the lights go out one by one |
| --- | --- |
| <img src="screenshots/door.png" width="250" alt="Mila leaves through the door"> | <img src="screenshots/lights-out.png" width="250" alt="Good night, the lights go out one by one"> |

**Saved:** `status.noah`, `status.mila`, `until`.

## How every close-up behaves

**Status:** Konzept. All 17 places open the same way: **no panel slides in, the camera flies to the object and its surface becomes the screen.**

![The camera flies to the letter, the seal breaks, the paper unfolds; below, the way back](screenshots/strip-letter.png)

| Rule | Detail |
| --- | --- |
| Way in | 540 ms flight that slows down gently; the object reacts at once; the real controls fade in on the surface during the last 110 ms |
| Way back | The object's action plays in reverse and the camera returns to **the angle you had before** |
| Titles | Written on the object: a strip of tape, a header, an envelope |
| Pick one thing up | A note, a book, a picture, a parcel grows out of its place (320 ms) and is put back there (220 ms). Never more than one thing at a time |
| Buttons at the top | Left: *Zimmer*, or the object's name while you hold something. Right: a round button that brings the bottom bar |
| Skip | A tap during the flight finishes it at once. Tapping another target changes course in mid-air |
| Back | Button, Escape or system back, pinch in, or a swipe of more than 90 px from the edge of the screen |
| Sideways | A swipe of more than 90 px flies on to the next object of the same place in the [bottom bar](#bottom-bar) |
| Typing | Fields rise above the on-screen keyboard; drafts survive closing and reloading |
| Your furniture | Works with every form, colour, rotation and position; whatever stands in the way fades out for as long as you are there |
| *Animationen* | *Voll* 540 ms · *Kurz* 250 ms · *Aus* or reduced motion: a 150 ms fade without flight |
| Quiet | While you read, nothing is redrawn and nothing blinks |

## Key board: status

**Id** `status` · **Konzept** · In the room: the small board by the door with two house-shaped tags.

| The board, your own tag selected | Demo switch for Mila | With the shared day |
| --- | --- | --- |
| <img src="screenshots/status.png" width="250" alt="The board, your own tag selected"> | <img src="screenshots/status-demo.png" width="250" alt="Demo switch for Mila"> | <img src="screenshots/status-day.png" width="250" alt="With the shared day"> |

| Element | Behaviour |
| --- | --- |
| Tags *Ich* and *Mila* | Show icon and state; the edge has the colour of each figure's top |
| Nine signs, 3 × 3 | A tap flips the sign (240 ms), saves, leaves the close-up, and your figure walks to its new place |
| *Bis ich ändere · 1 Std. · 4 Std.* | How long the state lasts. Afterwards it falls back to *Im Zimmer* by itself |
| *Unsichtbar* | You appear as *Weg*. Your partner sees no difference to a real *Weg* and gets no hint. Choosing a state yourself ends it |
| *Gute Nacht sagen* | See [Good night](#good-night-and-morning-note) |
| *Milas Tag* | Only if the shared day is switched on in the settings (off by default): a coloured band from 6:00 until now |
| Tag *Mila* | **Demo only.** Lets you try all states of the partner; an app must not have this |

**Saved:** `status`, `until`, `set.invisible`, `set.timeline`.

![Film strip of the key board](screenshots/strip-status.png)

## Close to your partner

**Id** `near` · **Konzept** · In the room: tap your partner's figure, the name tag or the line at the top.

| Eye level with the tray | Umarmen | Hand halten |
| --- | --- | --- |
| <img src="screenshots/near.png" width="250" alt="Eye level with the tray"> | <img src="screenshots/gesture-hug.png" width="250" alt="Umarmen"> | <img src="screenshots/gesture-hands.png" width="250" alt="Hand halten"> |

| Anlehnen | Stupsen | Coffee, flower and cookie on the coffee table |
| --- | --- | --- |
| <img src="screenshots/gesture-lean.png" width="250" alt="Anlehnen"> | <img src="screenshots/gesture-poke.png" width="250" alt="Stupsen"> | <img src="screenshots/gifts.png" width="250" alt="Coffee, flower and cookie on the coffee table"> |

| Action | Detail |
| --- | --- |
| *Umarmen, Hand halten, Anlehnen* | Press and hold: after 300 ms the gesture lasts **until you let go**; the camera stays near, five hearts rise every 1.1 s. A short tap plays it for 4 s. Keyboard: hold the space bar |
| *Stupsen* | One short nudge |
| *Etwas dalassen* | *Kaffee*, *Blume* or *Keks* is placed on a small tray on the coffee table, at most three things; the oldest makes room |
| *Brief schreiben* | Flies on to the letter with an empty sheet |
| Partner asleep or away | The message adds that it waits in the room |

Each gesture has its own vibration pattern ([table](REFERENCE.md#other-small-tables)). Nobody is shown how long a hug lasted. **Not saved:** gifts are gone after a reload (a limit of the prototype).

![Film strip: close to Mila](screenshots/strip-near.png)

## Lamp: ping and knock

**Id** `ping` · **Konzept** · In the room: the floor lamp. Also the large button *Anpingen*.

| The lamp in the darkened room | Klopfzeichen |
| --- | --- |
| <img src="screenshots/ping.png" width="250" alt="The lamp in the darkened room"> | <img src="screenshots/ping-knock.png" width="250" alt="Klopfzeichen"> |

- **Hold to charge.** The room darkens, the shade fills the screen. Hold it: over 900 ms it glows brighter, on release 10 to 28 hearts fly, more the longer you held.
- **Four greetings, each with its own light:** *Herz* warm red, *Gute Nacht* moon blue, *Vermisse dich* amber, *Guten Morgen* sun yellow. The colour is also named in words.
- **Klopfzeichen.** Tap a rhythm of at most 5 s and 24 beats. Each beat is a dot on a paper strip; *Nochmal* clears it, *Senden* plays it as flashes of light (260 ms) and vibration (60 ms) and sends it. *Milas Klopfen* plays a sample.
- **All lamp forms work**; the width on the screen fits the form (heart 300, mushroom 360, arc 330, lantern 250 px).
- **Shortcut:** a long press on the lamp in the room sends a heart.

![Film strip: the lamp](screenshots/strip-ping.png)

## Letter

**Id** `mail` · **Konzept** · In the room: the envelope on the side table. Also the button *Brief*.

| Sealed | Opened and unfolded | Answer on the same paper |
| --- | --- | --- |
| <img src="screenshots/letter-1.png" width="250" alt="Sealed"> | <img src="screenshots/letter.png" width="250" alt="Opened and unfolded"> | <img src="screenshots/letter-reply.png" width="250" alt="Answer on the same paper"> |

| Enclose a photo or a flower | Luftpost ticked | Old letters |
| --- | --- | --- |
| <img src="screenshots/letter-enclose.png" width="250" alt="Enclose a photo or a flower"> | <img src="screenshots/letter-airmail.png" width="250" alt="Luftpost ticked"> | <img src="screenshots/letter-bundle.png" width="250" alt="Old letters"> |

| Step | Detail |
| --- | --- |
| Sealed | *Siegel brechen*, *Selbst schreiben*, or the bundle *Alte Briefe* |
| Opening | Crumbs of wax fly, the flap folds back, the paper unfolds in three folds (130, 210, 210 ms), then the ink appears line by line, .45 s apart |
| Writing | Lined paper, up to 600 characters. Starters: *Guten Morgen*, *Gute Nacht*, *Vermisse dich*. The draft is saved with every letter you type |
| *Beilegen* | One moment (as a small photo) **or** one pressed blossom. A blossom is used up |
| *Luftpost* | The letter is not there at once but **tomorrow morning**; a paper plane carries it |
| *Falten, versiegeln, hinlegen* | The paper folds (420 ms), the wax is pressed in the colour of the sender's top, the letter drops on the table |
| *Alte Briefe* | Newest first, with date, sender and the first 34 characters. Tap to read, including the enclosure |

Nobody learns when a letter was opened. **Shortcut:** a long press on the letter in the room opens an empty reply. **Saved:** `letters`, `drafts.mail`, `drafts.enc`, `drafts.air`, `news.mail`, `pressed`.

## Fridge: notes, word, next meal

**Id** `list` · the shared list is **App**, everything else on the fridge is **Konzept**.

| Notes under magnets | One note in your hand | Hang up a new note |
| --- | --- | --- |
| <img src="screenshots/notes.png" width="250" alt="Notes under magnets"> | <img src="screenshots/notes-list.png" width="250" alt="One note in your hand"> | <img src="screenshots/notes-new.png" width="250" alt="Hang up a new note"> |

| Magnet letters | Open, for the next meal | Large text |
| --- | --- | --- |
| <img src="screenshots/fridge-word.png" width="250" alt="Magnet letters"> | <img src="screenshots/fridge-inside.png" width="250" alt="Open, for the next meal"> | <img src="screenshots/notes-large-text.png" width="250" alt="Large text"> |

**Notes**

- Up to **four notes**: the main list and three more. The more there are, the fewer lines each shows on the door (5 · 3, 2 · 2, 1, 1 · 1, 0, 0, 0); the rest is counted as „noch 2“.
- **Tick** on the door or in your hand: a pen stroke runs through the text in 420 ms. The remaining number updates.
- **Take a note in your hand** by tapping its title: *Dazuschreiben* adds with Enter (up to 60 characters), the bin crumples an entry (320 ms) and offers *Rückgängig*.
- **Move a note** by dragging it (it starts after 8 px), or with *Umhängen* through four spots.
- **New note:** *+ Zettel*, a name of up to 30 characters. *Abnehmen* takes an extra note down, with undo. The main list always stays.

**Word.** Letter magnets spell one shared word of up to 8 characters: A–Z, Ä, Ö, Ü, ß and a heart, with *Leeren* and *Einen weg*. *Magnete* (notes, fruit, letters) can be changed when decorating.

**Behind the door.** *Kühlschrank öffnen* swings the door to 104° in 420 ms. Inside are the six ingredients of the next cooking date (*Kürbisrisotto*). A tap says whether you have one; missing ones are dashed outlines, and one button writes them on the shared list.

**Saved:** `list`, `lists`, `noteAt`, `word`, `cook`, `drafts.list`.

![Film strip: the fridge](screenshots/strip-fridge.png)

## Calendar: next visit

**Id** `calendar` · the countdown and its date are **App**, the rest is **Konzept**.

| Days until you meet | One page torn off | Month page |
| --- | --- | --- |
| <img src="screenshots/visit.png" width="250" alt="Days until you meet"> | <img src="screenshots/calendar-torn.png" width="250" alt="One page torn off"> | <img src="screenshots/calendar-month.png" width="250" alt="Month page"> |

| Wish list | Beide wach | Film strip |
| --- | --- | --- |
| <img src="screenshots/visit-wishes.png" width="250" alt="Wish list"> | <img src="screenshots/calendar-awake.png" width="250" alt="Beide wach"> | <img src="screenshots/strip-calendar.png" width="250" alt="Film strip"> |

| Part | Detail |
| --- | --- |
| Page | Weekday, date, the days left as a large number in a drawn heart, both local times, the distance, and when a call suits both (19–21 in Erfurt) |
| Tear off | Drag the page more than 70 px or press *Blatt abreißen* (420 ms). You look ahead day by day; *Zurück auf heute* returns. **It never changes the date** |
| *Datum* | The month page. Tap a day, or **circle it with your finger**: the day in the middle of the loop counts. Past days are locked, the range is two years; back to August 2025 you can leaf for memories |
| Stamps | Milestones and past visits are stamped on their days |
| *Wunschzettel* | Three wishes for the visit; a heart marks what you want too |
| *Beide wach* | Two bands of 24 hours. You set your own hours in steps of one (up 4–12, sleep 18–26); your partner's cannot be edited. The hours in which both are awake are marked. **Set by hand, never measured** |
| *Milas Koffer* | Flies to the suitcase |
| *Zyklus* | Opens the [cycle calendar](#cycle-calendar). The preview of the visit day is in the [suitcase](#suitcase) |

If you choose today, the visit day begins. A date in the past moves on by itself. **Saved:** `meet`, `wishes`, `wake`.

## Cycle calendar

**Id** `cycle` · **Konzept** · A paper behind the wall calendar, opened with the slip *Zyklus*, with *Pläne → Zyklus* in the bottom bar or with `#zyklus`.

One of you keeps it (*Mehr → Wer führt den Kalender*, Mila in the sample). The switch at the top shows both sides: everything the keeper sees, and what is left of it for the partner. In a real app each person only ever gets their own side.

| Today | Month | Review | Day entry |
| --- | --- | --- | --- |
| <img src="screenshots/cycle.png" width="190" alt="Ring with the day of the cycle, phase and next period"> | <img src="screenshots/cycle-month.png" width="190" alt="Month with period, fertile days and ovulation"> | <img src="screenshots/cycle-review.png" width="190" alt="Cycle lengths, symptoms and temperature"> | <img src="screenshots/cycle-entry.png" width="190" alt="Entering bleeding, symptoms and mood for one day"> |

| More | What the partner sees | Pregnant | Dark, English |
| --- | --- | --- | --- |
| <img src="screenshots/cycle-more.png" width="190" alt="Modes, sharing and reminders"> | <img src="screenshots/cycle-shared.png" width="190" alt="Phase, next period and a wish, nothing else"> | <img src="screenshots/cycle-pregnant.png" width="190" alt="Week of pregnancy and due date"> | <img src="screenshots/cycle-dark.png" width="190" alt="The month in dark mode and English"> |

| Part | Detail |
| --- | --- |
| *Heute* | A ring for the whole cycle: period in the accent colour, fertile days as a thin line, ovulation as a thick one, you are the open circle. Below: the phase in one sentence, the next period with its uncertainty, and which phase the next visit falls into. If the period is late, the page says so calmly |
| *Periode hat begonnen* / *Periode ist vorbei* | One tap enters today; the prediction is recalculated at once |
| Day entry | Any day up to today. Bleeding in five steps, symptoms, mood; *Mehr eintragen* adds energy, sleep, discharge, sex, pill, ovulation test, pregnancy test, temperature in steps of 0.05 ° and a note. Every tap is saved; a second tap takes it back |
| *Monat* | Entered period filled, expected period dashed, fertile days underlined, ovulation ringed, a dot for an entry. Two years back, six months ahead. Shapes differ, not only colours, and every day has a spoken label |
| *Rückblick* | Average cycle and period, shortest and longest, the last six cycles as bars, frequent symptoms and when they occur, the temperature curve, and a neutral sentence if values lie outside the usual range. Needs two full cycles |
| *Für die Arztpraxis speichern* | A table (`kalender.csv`) made on the device |
| *Wofür* | Follow the cycle · trying for a baby (names the fertile days) · pregnant (week and due date) · no predictions |
| *Geteilt mit …* | Four separate switches: day and phase, next period, fertile days, today's mood and symptoms. The sample shares the first two. Notes, sex, tests, pill and temperature can **never** be shared |
| *Was gerade guttut* | One wish set by hand, always visible to the partner until it is *Nichts Bestimmtes*. The partner gets a fitting action: leave a coffee, wrap a parcel, write a letter, send a ping |
| *Erinnern* | Before the period, before the fertile days, the pill, the evening entry. Only the switches exist; the prototype sends nothing. The planned lock screen text gives nothing away |
| *Am Kalender unauffällig bleiben* | The slip on the wall calendar says only *Zyklus*, without the day. It also stays empty when the day is not shared |
| *Alle Einträge löschen* | Removes everything, with undo in the message |

**It is an estimate from dates.** It is not contraception, and the month and the fertile phase say so. An ovulation test or the temperature is kept and shown but does not move the prediction. **Left out on purpose:** weight, streaks, scores, tips that explain a mood by the cycle. **Saved:** `cyc`.

## Good night and morning note

**Id** `morning` · **Konzept**

1. *Gute Nacht sagen* on the key board. Your figure lies down, then *lights out*: the fairy lights go off four at a time, the window, the lamp last (7 s, with reduced motion 4 s).
2. The next morning a card leans on the pillow. The camera flies to it, you read your partner's answer.
3. *Zettel weglegen* removes it until the next good night.

| Lights out | The card on the pillow |
| --- | --- |
| <img src="screenshots/lights-out.png" width="250" alt="Lights out"> | <img src="screenshots/morning.png" width="250" alt="The card on the pillow"> |

**Saved:** `morning`, `status.noah`.

![Film strip: the note](screenshots/strip-morning.png)

## Table: games

**Id** `games` · **Konzept** · In the room: the coffee table, seen from above.

| Slate, console, cards, pad, puzzle box | Memory | Doodle | Puzzle |
| --- | --- | --- | --- |
| <img src="screenshots/games.png" width="190" alt="Slate, console, cards, pad, puzzle box"> | <img src="screenshots/memory.png" width="190" alt="Memory"> | <img src="screenshots/doodle.png" width="190" alt="Doodle"> | <img src="screenshots/puzzle.png" width="190" alt="Puzzle"> |

- **Slate:** the weekly duel, „14 : 12. Noch 2 Tage. Wer verliert, plant das nächste Date.“
- **Console:** leads to the question books on the shelf.

### Memory

**Id** `memory`. Six pairs, twelve cards dealt onto the real table top. Two cards turn; if they differ they turn back after 800 ms. Your moves are counted („Mila schaut zu · 7 Züge“), a small celebration at the end, *Nochmal* shuffles again.

### Doodle

**Id** `doodle`. A drawing pad (744 × 620 px canvas) with five colours. The word is given („Eiffelturm“), your partner guesses it after you send it. *Leeren* starts over.

### Puzzle

Lies in its box on the table (no id of its own). Twelve pieces (3 × 4) cut from **one of your moments**. Each of you holds six. Drag a piece into its place, or tap the piece and then the place. A wrong place shakes. After yours, your partner lays one (650 ms later). *Anderer Moment* takes the next picture.

![Film strip: the table](screenshots/strip-games.png)

## Shelf: questions and our book

**Id** `quiz` · **Konzept** · In the room: the bookshelf at eye level. Five books; a tap pulls one out and opens it. The question stands on the upper page, the answers on the lower one, and the **page turns** (420 ms) with each step.

| Five books | Question of the day | Both answers | Our book |
| --- | --- | --- | --- |
| <img src="screenshots/quiz.png" width="190" alt="Five books"> | <img src="screenshots/daily.png" width="190" alt="Question of the day"> | <img src="screenshots/daily-answer.png" width="190" alt="Both answers"> | <img src="screenshots/our-book.png" width="190" alt="Our book"> |

| This or That | Result | How well do you know Mila? | Result |
| --- | --- | --- | --- |
| <img src="screenshots/this-or-that.png" width="190" alt="This or That"> | <img src="screenshots/this-or-that-result.png" width="190" alt="Result"> | <img src="screenshots/quiz-partner.png" width="190" alt="How well do you know Mila?"> | <img src="screenshots/quiz-result.png" width="190" alt="Result"> |

### Question of the day

**Id** `daily`. One question a day, your answer up to 200 characters. **Your partner's answer stays locked until you answered.** Both then move into *Unser Buch*. The same question is the row below the room.

### This or That

**Id** `tot`. Four pairs. You choose, your partner's choice is marked, after 1.4 s the page turns. At the end a percentage: from 75 % „Ihr tickt fast gleich.“, from 50 % „Halb und halb. Passt doch.“, below „Gegensätze ziehen sich an.“, with all four answers side by side.

### How well do you know Mila?

**Id** `know`. Three questions with four answers. Right or wrong shows at once, the page turns after 1.3 s. If you were right, a bookmark drops into the book. At the end „2 / 3“ and *Revanche*.

### Who is more likely?

**Id** `who`. Four statements, each answered with *Ich* or *Mila*. Your partner's choice is marked at once, with „Beide sagen dasselbe.“ or „Da seid ihr verschiedener Meinung.“; after 1.4 s the page turns. At the end „3 von 4 einig“.

| Who is more likely …? |
| --- |
| <img src="screenshots/who-is-more-likely.png" width="250" alt="Who is more likely …?"> |

### Our book

**Id** `buch`. Every answered question of the day is a double page: date, question, both answers. Leaf with the arrows. The book in the shelf grows thicker with each page.

- **Slip a note in:** up to 140 characters, one per page and person. *Herausnehmen* takes it out again, with undo.
- **Find a note:** „Hier liegt ein Zettel“ opens your partner's note. Nobody learns whether it was found.

**Saved:** `book`, `slips`.

![Film strip: the shelf](screenshots/strip-quiz.png)

## Pinboard: dates

**Id** `dates` · **Konzept** · In the room: cork, felt or wire board.

| The pinned card | A red thread ties both pins | Your own card | Agreed and past dates |
| --- | --- | --- | --- |
| <img src="screenshots/dates.png" width="190" alt="The pinned card"> | <img src="screenshots/dates-match.png" width="190" alt="A red thread ties both pins"> | <img src="screenshots/dates-own.png" width="190" alt="Your own card"> | <img src="screenshots/dates-agreed.png" width="190" alt="Agreed and past dates"> |

| Part | Detail |
| --- | --- |
| Swipe | Right (more than 60 px) or the heart: yes. Left or the cross: no. Seven sample ideas, your own cards come first |
| Time filter | *Halbe Stunde*, *Ein Abend*, *Wochenende* |
| Match | Both said yes: a red thread ties both pins, with a suggested time in both zones (Fri 20:00 Erfurt = 14:00 New York). *Termin eintragen* keeps it under *Abgemacht*, *Weiter swipen* goes on. The matched card stays pinned in the room |
| Places | An idea with a place (Tromsø, Vienna) becomes a wish pin on the [map](#wall-map) |
| Own card | Up to 60 characters and how long it takes |
| *Abgemacht* | Tap a date when it is over: it becomes a **ticket stub** (the last six stay). A stub opens the form for a new moment, title and date filled in |

**Saved:** `own`, `plan`, `stubs`, `wishPlaces`, `room.boardMatch`.

![Film strip: the pinboard](screenshots/strip-dates.png)

## Picture wall: moments

**Id** `photos` · grid, timeline, full screen, delete with undo are **App**; places, backs and the slide night are **Konzept**.

| Grid in your frames | Timeline by year | New moment |
| --- | --- | --- |
| <img src="screenshots/moments.png" width="250" alt="Grid in your frames"> | <img src="screenshots/timeline.png" width="250" alt="Timeline by year"> | <img src="screenshots/moment-new.png" width="250" alt="New moment"> |

| Up close | The back | Slide night |
| --- | --- | --- |
| <img src="screenshots/moment-fullscreen.png" width="250" alt="Up close"> | <img src="screenshots/moment-back.png" width="250" alt="The back"> | <img src="screenshots/slide-night.png" width="250" alt="Slide night"> |

| Part | Detail |
| --- | --- |
| Three views | *Raster* (the frames, in the form and colour you chose), *Karte* ([map](#wall-map)), *Zeitachse* (by year) |
| *Ein Jahr her* | A moment whose day comes round within three days is offered first |
| New moment | Title (up to 80 characters), picture, date (not in the future), and **only if you want** a place. In the prototype the pictures are drawn scenes |
| Camera button | Saves the room as it looks now as a moment (240 × 300 px) |
| Up close | „Tag 412 · 6 Momente“, hearts, place. Swipe sideways for the next in time, down to put it back, arrow keys work too |
| *Umdrehen* | The back of the photo: one handwritten line per person, up to 60 characters. Only your own can be edited |
| Delete | At once, with *Rückgängig* |
| *Diaabend* | The room goes dark, a projector shows your moments from the oldest on, 5 s each; pause, back and forward |
| Frames in the room | Show the newest moments, or the ones you choose under [Deko](#decorating) |

**Saved:** `moments` (title, picture or view, author, hearts, date, place, lines), `drafts.moment`, `room.wall`.

![Film strip: the picture wall](screenshots/strip-photos.png)

## Wall map

**Id** `map` · **Konzept** · In the room: above the pinboard, a pin for every moment. It rolls down like a school map (420 ms).

| Your moments | One year | Legend | Set a place |
| --- | --- | --- | --- |
| <img src="screenshots/map.png" width="190" alt="Your moments"> | <img src="screenshots/map-year.png" width="190" alt="One year"> | <img src="screenshots/map-legend.png" width="190" alt="Legend"> | <img src="screenshots/map-place.png" width="190" alt="Set a place"> |

| Your story, playing | The thread | Dark theme |
| --- | --- | --- |
| <img src="screenshots/map-story.png" width="250" alt="Your story, playing"> | <img src="screenshots/map-thread.png" width="250" alt="The thread"> | <img src="screenshots/map-dark.png" width="250" alt="Dark theme"> |

- **Pins are small polaroids** with an edge in the colour of who took the picture. Close ones stack with a number. A tap on a stack zooms in; if the places are practically the same it opens the pictures.
- **Moving:** drag, pinch, wheel, double tap (×2), three buttons, or arrow keys (46 px) and + / −.
- **Line between you:** a great circle with the distance, 6.300 km.
- **Night:** the shaded side of the earth is where it is night **right now**, calculated from the clock.
- **Year filter** and **story:** play drops one pin per second from the oldest to the newest; a slider moves through it; a red thread runs from pin to pin.
- **Wish places** are hollow pins from date matches. They can be removed, with undo.
- **Legend:** number of places, kilometres from moment to moment, and which moments have no place yet.
- **Set a place:** the pin stands still, the map moves under it. The nearest of 57 cities is suggested as a name (within 25 km the name, within 120 km „bei …“), or write your own (60 characters). *Meinen Standort nehmen* asks **at that moment, once**; in the prototype it is simulated and lands in Erfurt.
- Changing and removing a place is always possible, with undo. **No moment has a place unless you give it one.**

**Saved:** `moments[].place`, `wishPlaces`.

![Film strip: the map](screenshots/strip-map.png)

## Suitcase

**Id** `suitcase` · **Konzept** · In the room: by the door, from seven days before a visit until two days after.

| The last week | Bitte mitbringen | Boarding pass |
| --- | --- | --- |
| <img src="screenshots/suitcase.png" width="250" alt="The last week"> | <img src="screenshots/suitcase-tags.png" width="250" alt="Bitte mitbringen"> | <img src="screenshots/boarding-pass.png" width="250" alt="Boarding pass"> |

| Side pocket on the visit day | Packed for the way home |
| --- | --- |
| <img src="screenshots/suitcase-visit.png" width="250" alt="Side pocket on the visit day"> | <img src="screenshots/suitcase-home.png" width="250" alt="Packed for the way home"> |

- **Every day one more thing** (of seven) lies in the case; the list in the lid counts along. Lift a thing to see what it is for.
- **Bitte mitbringen:** up to five wishes of 60 characters, tied to the case as luggage tags; each can be removed.
- **Boarding pass** New York → Erfurt at full size.
- **Side pocket:** locked until the visit day. Then it holds a letter.
- **On the visit day** the case is closed. **For two days after** it stands packed for the way home.
- *Besuchstag ansehen* plays the scene below.

**Saved:** `packWish`, `after`; how many things are packed follows from the date.

![Film strip: the suitcase](screenshots/strip-suitcase.png)

## Visit day and the days after

**Status:** Konzept.

| The hug by the door | The room on the visit day |
| --- | --- |
| <img src="screenshots/visit-day.png" width="250" alt="The hug by the door"> | <img src="screenshots/room-visit.png" width="250" alt="The room on the visit day"> |

| Time | What happens |
| --- | --- |
| 0.9 s | The door opens |
| 1.5 s | Your partner comes in, both walk towards each other |
| 2.5 s | They hug |
| 3.5 s | Hearts, „Mila ist da. 0 km zwischen euch.“ |
| 3.9 s | The door closes |
| 6.9 s | Both sit down on the sofa |

It plays **once by itself** when you open the room on the day, and any time as a preview; a preview leaves nothing behind, not even if you close the page in the middle. A tap skips it. With reduced motion both simply stand together. Afterwards the visit becomes a stamp in the calendar and a **snow globe in the cabinet**, and the calendar moves on to the next date.

**Saved:** `visitSeen`, `visits`, `after`.

## Cabinet: „Wir“

**Id** `us` · days together and milestones are **App**, souvenirs are **Konzept**.

| Brass plate, souvenirs, drawers | A souvenir in your hand | Dark theme |
| --- | --- | --- |
| <img src="screenshots/us.png" width="250" alt="Brass plate, souvenirs, drawers"> | <img src="screenshots/souvenir.png" width="250" alt="A souvenir in your hand"> | <img src="screenshots/us-dark.png" width="250" alt="Dark theme"> |

- **Brass plate:** both avatars, your days together as a large number, both names.
- **Souvenirs:** a snow globe for each visit with its place inside; a heart (day 1), a wooden cube with the number (day 100, 500, 1000) or a cake (each year) for the milestones. Take one in your hand: date, day number, and a moment from around that day (±3 days) to jump to.
- **Six drawers** for what has no place in the bottom bar: decorate, lock screen, widgets, settings, tour, about.

**Saved:** `visits`; milestones follow from the first day.

![Film strip: the cabinet](screenshots/strip-us.png)

## Plant

**Id** `plant` · **Konzept** · All four forms (bush, monstera, cactus, fern) grow through six levels.

| Level 1, thirsty | Level 6, in bloom | Press the blossom |
| --- | --- | --- |
| <img src="screenshots/plant.png" width="250" alt="Level 1, thirsty"> | <img src="screenshots/plant-bloom.png" width="250" alt="Level 6, in bloom"> | <img src="screenshots/plant-pressed.png" width="250" alt="Press the blossom"> |

- **Water:** drag the can over the pot and tilt it (at least 32° for 1.1 s), or press the button. New leaves unroll one by one. Either of you can do it.
- **Level 6 blooms.** *Blüte pflücken*, then the blossom is pressed between two pages (900 ms). Pressed blossoms can be enclosed in [letters](#letter) and [parcels](#parcels-and-time-capsules). The next one opens tomorrow.
- **It never dies.** At levels 1 and 2 it only asks for water.
- **Shortcut:** long press in the room.

**Saved:** `room.water` (1–6), `bloomAt`, `pressed`.

![Film strip: the plant](screenshots/strip-plant.png)

## Parcels and time capsules

**Id** `boxes` · **Konzept** · In the room: the stack beside the armchair.

| The stack and the capsules | In your hand, sealed | Opened |
| --- | --- | --- |
| <img src="screenshots/open-when.png" width="250" alt="The stack and the capsules"> | <img src="screenshots/parcel-sealed.png" width="250" alt="In your hand, sealed"> | <img src="screenshots/parcel.png" width="250" alt="Opened"> |

| Wrapping table | Pack a time capsule |
| --- | --- |
| <img src="screenshots/wrapping-table.png" width="250" alt="Wrapping table"> | <img src="screenshots/capsules.png" width="250" alt="Pack a time capsule"> |

- **Öffne, wenn …** Three parcels with a tag each („… du mich vermisst“, „… du nicht schlafen kannst“, „… du einen schlechten Tag hattest“).
- **Shake it** (two changes of direction, or the button *Schütteln*): it rattles and gives away one word.
- **Pull the ribbon** (300 ms), the lid lifts, read the note.
- **Wrapping table:** 5 papers, 4 ribbons, a tag of up to 40 characters, and one content: a note (up to 200 characters), a photo or a pressed blossom. Your parcel then lies in the room; *Auspacken* takes it back, with undo.
- **Time capsules** open on a date. Title 60, text 400, hint word 16 characters; the earliest day is tomorrow, preset is 30 days. Before the day only title, date and hint show.

**Saved:** `packed`, `capsules`, `room.opened`, `news.boxes`.

![Film strip: the parcels](screenshots/strip-boxes.png)

## Window

**Id** `window` · **Konzept**

| New York | Zwei Himmel | Derselbe Mond | Breath on the glass |
| --- | --- | --- | --- |
| <img src="screenshots/window.png" width="190" alt="New York"> | <img src="screenshots/window-two-skies.png" width="190" alt="Zwei Himmel"> | <img src="screenshots/window-moon.png" width="190" alt="Derselbe Mond"> | <img src="screenshots/window-breath.png" width="190" alt="Breath on the glass"> |

- **Five views:** New York, Erfurt, sea, mountains, winter forest. Swipe or use the arrows; the choice stays in the room.
- **Zwei Himmel:** left Erfurt, right New York, each with the light of its own clock (day 7–17, dusk 17–20, night otherwise).
- **Mond:** tonight's real phase in words and per cent, and the next full moon. It is the same moon for both.
- **Aufs Glas hauchen:** the glass fogs up, draw with a finger (up to 40 strokes) or stamp a heart; *Wischen* clears, *Fertig* keeps it. Your partner sees it, tomorrow it is gone. Your partner's drawing shows until you wipe it.

**Saved:** `room.view`, `room.twoSkies`, `breath`.

![Film strip: the window](screenshots/strip-window.png)

## Pet, armchair, desk

**Status:** Konzept.

| Object | Tap | Long press |
| --- | --- | --- |
| `pet` | Cat or dog reacts with a hop and a heart | It runs to your figure |
| `armchair` | Your figure sits down to read (sets *Liest*) | Name |
| `desk` | Your figure starts to work (sets *Arbeitet*) | Name |

Both seats offer *Rückgängig*. If a figure needs closeness, the pet lies down beside it.

## Decorating

**Status:** Konzept · *Einrichten*, top right. The room stays visible above the tray, so every change shows at once.

| Stimmung | Zimmer | A piece in the inspector | Any colour |
| --- | --- | --- | --- |
| <img src="screenshots/edit-colors.png" width="190" alt="Stimmung"> | <img src="screenshots/edit-room.png" width="190" alt="Zimmer"> | <img src="screenshots/edit-inspector.png" width="190" alt="A piece in the inspector"> | <img src="screenshots/edit-colour-picker.png" width="190" alt="Any colour"> |

| Deko | Fenster | Figuren |
| --- | --- | --- |
| <img src="screenshots/edit-decor.png" width="250" alt="Deko"> | <img src="screenshots/edit-window.png" width="250" alt="Fenster"> | <img src="screenshots/edit-figures.png" width="250" alt="Figuren"> |

| Tab | Content |
| --- | --- |
| Stimmung | Five moods (Gemütlich, Nordisch, Waldhaus, Nachtzug, Verliebt) and up to six **saved rooms** with your own names |
| Zimmer | Walls (7 forms) and floor (4 forms), colours, baseboard |
| Möbel | All pieces. Tap one here or in the room |
| Deko | Pet (cat, dog, none), fairy lights, winter, party decor; which moment hangs in which frame |
| Fenster | View and *Zwei Himmel* |
| Figuren | For both: 6 hairstyles, 8 hair colours, 6 skin tones, 4 kinds of clothes, 10 colours for the top, 4 for the trousers, 4 glasses, beanie, scarf, earrings |

**Moving.** Tap to select, drag to move. Pieces snap to 25 cm and stay inside the room. A place that is taken is replaced by the nearest free one. *Lage* turns by 45° or puts a piece back.

**Colour.** 20 palette colours, a row *Farben in diesem Zimmer* so new pieces match, and a free picker with hue, saturation, lightness and hex.

**Undo** goes back 30 steps. Every change is kept at once; *Fertig* closes the tray and says that you both see the room like this now.

**Rule:** a form never breaks its feature. Every lamp pings, every shelf opens the books, every table deals the cards.

### All pieces and their forms

`sofa`, `sessel`, `tisch`, `post`, `regal`, `schreibtisch`, `lampe`, `pflanze`:

![All forms of sofa, armchair, tables, shelf, desk, lamp and plant, and the six levels of the plant](screenshots/forms-furniture.png)

`teppich`, `vorhang`, `fenster`, `kueche`, `rahmen`, `pinnwand`, `karte`, `wand`, `boden`:

![All forms of rug, curtains, window, kitchen, frames, pinboard, map, walls and floor](screenshots/forms-room.png)

`kalender` and `paeckchen` have one form and a free colour. Materials, details and defaults of all 19 pieces are in the [catalogue](REFERENCE.md#furniture-catalogue).

**Saved:** `room.items`, `room.pos`, `room.rot`, `room.look`, `room.pet`, `room.wall`, `presets`.

## Photo mode

**Status:** Konzept · The camera button, top right.

| The room as a postcard |
| --- |
| <img src="screenshots/photo-mode.png" width="250" alt="The room as a postcard"> |

All controls disappear, a postcard frame lies over the room. Turn and zoom until you like it, choose *Tag*, *Abend* or *Nacht*, write a greeting of up to 32 characters, save a PNG 1200 px wide. It is made on the device and sent nowhere. Leaving brings back your angle and the real light.

## Bottom bar

**Status:** Konzept.

| Opened with „Programme“ | In a close-up | *Memories* open, dark | Always shown |
| --- | --- | --- | --- |
| <img src="screenshots/room-bar.png" width="200" alt="Bar with the second row of Zimmer"> | <img src="screenshots/bar-plans.png" width="200" alt="Calendar with the second row of Pläne"> | <img src="screenshots/bar-memories.png" width="200" alt="Second row Moments, Our book, Us"> | <img src="screenshots/room-en-bar-always.png" width="200" alt="Always shown"> |

Five fixed places. A second row above them shows what belongs to the chosen place, so everything is two taps away and nothing has to be picked in the settings.

| Place | Second row |
| --- | --- |
| **Zimmer** | Status · Nähe · Fenster · Pflanze |
| **Post** | Brief · Morgenzettel (only while one is waiting) · Päckchen |
| **Pläne** | Treffen · Dates · Zettel · Zyklus |
| **Erinnern** | Momente · Unser Buch · Wir |
| **Spielen** | Fragen · Spiele |

- **Shown:** hidden by default (*Bei Bedarf*). *Programme* in the room or the round button in a close-up slides it up, with the second row of where you are. *Immer sichtbar* keeps the five places; the second row comes with a tap on one.
- **Choosing:** a tap on a place only changes the second row, a tap in the second row flies there and the bar makes way. *Zimmer* in a close-up goes back to the room and shows its row.
- **Nähe** goes to the sofa. If Mila is *Weg* or *Unterwegs*, it goes to the lamp, because a ping is what is possible then. *Anpingen* also stays as the large button under the room.
- **Belongs to another entry:** the lamp to *Nähe*, the map to *Momente*, the suitcase to *Treffen*. That entry is marked while you are there.
- **Swiping sideways** in a close-up goes through the same second row and starts again at its end.
- **Closing:** tap beside it or press Escape; an open close-up stays open.

**Saved:** `set.dock`. Older data may still hold `set.dockItems`; it is ignored.

## Settings

**Id** `settings` · **mixed** · A plain page that fades in, because it is no object. Every change works at once.

| Language, bar | Appearance | Privacy, notifications | Names, room, prototype |
| --- | --- | --- | --- |
| <img src="screenshots/settings.png" width="190" alt="Language, bar"> | <img src="screenshots/settings-more.png" width="190" alt="Appearance"> | <img src="screenshots/settings-privacy.png" width="190" alt="Privacy, notifications"> | <img src="screenshots/settings-end.png" width="190" alt="Names, room, prototype"> |

| Group | Setting | Key | Choices, **default** |
| --- | --- | --- | --- |
| Language | Sprache | `lang` | Deutsch, English; **browser** (`langSet` notes that you chose) |
| Bottom bar | Anzeige | `dock` | **Bei Bedarf**, Immer |
| Appearance | Design | `theme` | **System**, Hell, Dunkel |
| | Akzentfarbe | `accent`, `accentHex` | **Terracotta**, from the room (sofa colour), own colour. Lightness is corrected until text keeps 4.5 : 1 |
| | Flächen zum Zimmer tönen | `tint` | **off** |
| | Symbole im Zimmer | `icons` | Immer, **Bei Berührung**, Aus |
| | Hervorheben | `hl` | **Leuchten**, Umriss, Bodenring |
| | Animationen | `anim` | **Voll**, Kurz, Aus |
| | Grafik | `gfx` | **Automatisch**, Schön, Sparsam (after the next start) |
| | Große Schrift | `bigText` | **off**; close-ups 115 %, pages 118 % |
| | Weniger Bewegung | `calm` | **off**; follows the system too |
| | Zoom-Knöpfe | `zoomBtns` | **off**; always there with reduced motion |
| | Linkshändig | `lefty` | **off** |
| | Vibration | `haptics` | **on** |
| | Töne | `sounds` | **off** |
| Privacy | Unsichtbar | `invisible` | **off** |
| | Tagesverlauf teilen | `timeline` | **off** |
| | Inhalte am Sperrbildschirm verbergen | `lockHide` | **on** |
| Notifications | Pings und Grüße · Tagesfrage · Wiedersehen-Countdown · Neue Momente | `nPing`, `nDaily`, `nVisit`, `nMoments` | **on**; the first two change the lock screen preview |
| | Ruhezeit 22–7 Uhr | `quiet` | **on** (design only) |
| Names | Spitznamen | – (`names`) | 2 to 30 characters; **Noah, Mila** |
| Room, previews | Decorate, reset the room (undo), lock screen, widgets | – | |
| Prototype | Offline simulieren | `offline` | **off** |
| | Tour, introduction, about, reset the demo (asks first) | `toured`, `onboarded` | |

Not on the page, but kept with the settings: `revealed` (you know the long press on the floor), `hints` (hints already shown), `lastVisit`.

| Own accent colour |
| --- |
| <img src="screenshots/accent-custom.png" width="250" alt="Own accent colour"> |

## About page

**Id** `about` · prototype only. What this prototype is, what already exists in the app, what is only a concept, what it is built with. The same words as the [Feature status](README.md#feature-status), without a table.

| About this prototype |
| --- |
| <img src="screenshots/about.png" width="250" alt="About this prototype"> |

## Lock screen and widgets

**Status:** Konzept; the app has widgets of its own. Settings → *Sperrbildschirm ansehen*, *Widgets ansehen*.

| Distance | State, contents shown | State, contents hidden | Ping |
| --- | --- | --- | --- |
| <img src="screenshots/lock-distance.png" width="190" alt="Distance"> | <img src="screenshots/lock-status.png" width="190" alt="State, contents shown"> | <img src="screenshots/lock-status-private.png" width="190" alt="State, contents hidden"> | <img src="screenshots/lock-ping.png" width="190" alt="Ping"> |

| Widgets on the home screen |
| --- |
| <img src="screenshots/widgets.png" width="250" alt="Widgets on the home screen"> |

- **Contents are hidden by default:** neither name nor state, only „Neue Nachricht“ or „Neuigkeit aus eurem Zimmer“ and a neutral picture.
- **Widgets:** countdown to the visit, days together with a bar to the next 500, your partner's state, the room as a picture, a heart button.

## Offline, dark mode, English, large text

| Offline | Dark theme | Map, dark | Large text |
| --- | --- | --- | --- |
| <img src="screenshots/offline.png" width="190" alt="Offline"> | <img src="screenshots/room-dark.png" width="190" alt="Dark theme"> | <img src="screenshots/map-dark.png" width="190" alt="Map, dark"> | <img src="screenshots/notes-large-text.png" width="190" alt="Large text"> |

- **Offline:** a quiet banner, and a paper plane waits on the windowsill. It takes off when you are online again. Everything can still be used.
- **Dark theme** colours surfaces, map and backdrop. Paper stays paper: letters, notes and book pages keep dark ink on light paper, only dimmed.
- **English** covers every text (1145 pairs in the [reference](REFERENCE.md#all-texts)).

## Messages, undo, vibration, sound

- **Message** (toast) at the top for 2.8 s, 5 s if it has an action. It tells you what your partner will see, never „erfolgreich gespeichert“.
- **Undo instead of asking:** deleting and resetting happen at once and offer *Rückgängig*. Only resetting the whole demo asks.
- **Hints** appear once each, for 4.2 s.
- **Vibration** has a pattern per meaning ([table](REFERENCE.md#other-small-tables)); nothing vibrates before the first touch.
- **Sounds** are made in the browser (paper, pages, magnets, a chime), off by default.

## Keyboard and screen reader

- **Room:** arrow keys go through the objects, Enter opens, long-press shortcuts are also buttons in the close-ups.
- **Close-up:** Tab stays inside. The focus moves to the title and later back to where you came from.
- **The room in words:** one sentence for screen readers, spoken only when something changes: „Mila liest gerade, gemütlich im Sessel. Auf dem Tisch liegt ein Brief.“
- **Every gesture has a button.** Targets are at least 48 px, text keeps at least 4.5 : 1, even on very light or dark furniture.
- **Escape** goes back one step at a time ([order](REBUILD.md#navigation-and-back)).
- Not tested yet with a real screen reader.

## Wide screens and no 3D

| Beside the phone from 1024 px on | Dark theme |
| --- | --- |
| <img src="screenshots/desktop.png" width="360" alt="Beside the phone from 1024 px on"> | <img src="screenshots/desktop-dark.png" width="360" alt="Text beside the phone, dark theme"> |

From 1024 px on, a title, three sentences, six links into the close-ups and the tour stand beside the phone. Without WebGL a short styled message takes the place of the room.
