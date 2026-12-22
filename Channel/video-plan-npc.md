# Video plan: "What If You Were an NPC in GTA 6?"

**Basics**
- Style: Pixel Quest (Channel/CLAUDE.md).
- Length: 5:12 (312.0 s, about 9,380 frames at 30 fps).
- Word times come from `Channel/voiceover.aligned.json` (all 869 words aligned).
- Shots: **W** = wide (320×180), **M** = medium (160×90), **C** = close-up (80×45).
- No subtitles, no room tone, no voice-clip sound effects.

**Copyright-safe look**
- The city is an original Pixel Quest beach town "inspired by" a Miami-style game city: pastel buildings, palm trees, ocean, neon at night.
- No Rockstar art, logo, characters, map or HUD.
- "GTA 6" appears only as spoken words and as plain pixel text on a sales box.

**Recurring pieces**
- **You:** green hoodie (channel rule) plus a small white paper vendor hat, behind a **hot dog cart** with a red-and-white striped umbrella.
- **Dot:** the jogger, in a pink tracksuit with a ponytail. Her line "BEAUTIFUL DAY IN VICE CITY!" appears in a speech box each time.
- **Players:** sprites with a floating green ◆ marker and a name tag above their heads. NPCs have no marker. Leo is a kid in a yellow tee with the tag `LEO`.
- **Game clock box:** gold item box, top-right (`6:00 AM`, `11:00 PM`, `11:59`). It counts like a gold counter.
- **The reset:** white pixel bars close in over 4 steps, then a `6:00 AM` pop.
- **The snap-back glitch:** the sprite jitters 2 px, the pixel rows shift, then a hard cut back to the cart (`glitch-004`).
- **The billboard:** a big sign over your street (sunglasses ad, then `UPDATE 1.01 / MIDNIGHT`).

## 1 · Robbed (0:00 – 0:13)
| Time | Trigger | Visual | Text | SFX |
|---|---|---|---|---|
| 0:00 | "hot dog cart" | W: sunny beach street, palms, ocean; you behind the cart. | — | `click-8bit` |
| 0:04 | "fourth time" | A "robbed" counter box pops. | `ROBBED x4` | ticks → `error-buzz` |
| 0:07.5 | "red shirt" | M: a player (◆ marker, red shirt) grabs money from the cart (coins fly). | — | `handle-coins-2` |
| 0:10 | "sports car" | The sports car zooms off the wrong way (stepped). | — | `whoosh-fast` |
| 0:12 | "palm tree" | The car hits a palm tree; the palm shakes; a "!" pops. | — | `impact-wood-medium-000` |

## 2 · Déjà vu (0:13 – 0:34)
| Time | Trigger | Visual | Text | SFX |
|---|---|---|---|---|
| 0:13.5 | "blink" | C: your eye blinks (stepped lids). | — | `glitch-004` (soft) |
| 0:14.6 | "remember" | Ghost frames of the same robbery flicker behind you (yesterday, the day before). | `DAY 1` / `DAY 2` | `phase-jump-2` |
| 0:18.7 | "jogger" | M: Dot jogs in from the left (stepped run cycle). | — | `click-8bit` |
| 0:22 | "Beautiful day" | Dot's speech box. | `BEAUTIFUL DAY IN VICE CITY!` | `pep-sound-2` |
| 0:23.9 – 0:26.1 | "Same wave / smile / second" | Three hard cuts, each showing yesterday's frame next to today's. | `SAME` ×3 | `click-8bit` ×3 |
| 0:28.3 | "falls out of the sky" | W: a car drops from the top of the frame and lands upside down. | — | `explosion-crunch-000` (low) |
| 0:30.9 | "Nobody even looks" | The people walk on; only your eye goes wide. | `!` | `pep-sound-3` |

## 3 · You're an NPC (0:34 – 0:57)
| Time | Trigger | Visual | Text | SFX |
|---|---|---|---|---|
| 0:34.1 | "NPC" | C: you, with a gold plate. | `NPC` | `high-up` |
| 0:36 | "background character" | The camera pulls to W: you're tiny in a busy street full of ◆ players. | — | `click-8bit` |
| 0:39 – 0:41.7 | "hot dogs / eight lines / robbed" | Three quick cuts: a hot dog, a dialog box with `1/8`, money flying. | each | `click-8bit` ×3 |
| 0:42.9 | "every morning at six" | The reset wipe, then the clock box. | `6:00 AM` | `glitch-004` + `phase-jump-2` |
| 0:47.4 | "you're awake" | C: your eye goes wide with sparkles. | `AWAKE` | `high-up` |
| 0:49.5 | "only friend" | Open loop: two sprites (you and a pink silhouette) on a rooftop, with a "?" between them. | `?` | `pep-sound-3` |

## 4 · Launch facts (0:57 – 1:12)
| Time | Trigger | Visual | Text | SFX |
|---|---|---|---|---|
| 0:58.6 | "November nineteenth" | Calendar page. | `NOV 19` / `2026` | `click-8bit` |
| 1:02.7 | "three point seven nine" | C: gold counter box. | `$3.79 BILLION` | ticks → `coin-collect` |
| 1:07.3 | "Millions of players" | W: dozens of ◆ markers rain down onto the city (stepped). | — | `notification-pop` ×3 |
| 1:10.2 | "can think" | M: you in the crowd, with a thought bubble of `...` | `...` | `pep-sound-3` |

## 5 · The rules (1:12 – 1:33): quest scroll (left) with a demo panel (right)
| Time | Trigger | Visual | Text | SFX |
|---|---|---|---|---|
| 1:12.5 | "rules" | The scroll unrolls. | `RULES` | `book-flip-1` |
| 1:15.1 | "Rule one" | Demo: the clock flips to 6:00; the cart is fixed. | `RULE 1` / `6AM RESET` | `click-8bit` |
| 1:20.5 | "Rule two" | Demo: a player shoves you; your arms won't rise (an X over the fists). | `RULE 2` / `NO FIGHTING` | `click-8bit` |
| 1:25.3 | "Rule three" | Demo: you walk off a dotted path. | `RULE 3` / `STAY ON PATH` | `click-8bit` |
| 1:29.2 | "Fifty steps" | A step counter goes to 50, then the glitch snaps you back to the cart. | `50` | ticks → `glitch-004` |

## 6 · Small tests (1:33 – 1:43)
| Time | Trigger | Visual | Text | SFX |
|---|---|---|---|---|
| 1:33 | "start small" | M: you at the cart. | — | `click-8bit` |
| 1:35.8 | "please don't rob me" | Speech box. | `PLEASE DON'T ROB ME` | — |
| 1:39.5 | "stares" | A player stands still with a timer box counting up. | `0:59` | ticks |
| 1:42.1 | "robs you anyway" | Coins fly out of the cart. | — | `handle-coins-2` + `error-buzz` |

## 7 · Dot (1:43 – 2:04)
| Time | Trigger | Visual | Text | SFX |
|---|---|---|---|---|
| 1:43.6 | "talk to the jogger" | M: Dot jogging by; you lean out. | — | `click-8bit` |
| 1:45.4 | "lived today before" | Your speech box. | `LIVED TODAY BEFORE?` | — |
| 1:48.2 | "freezes" | Dot's sprite freezes and glitches in place. | — | `glitch-004` |
| 1:50 | "Beautiful day" | Her speech box, then she runs off fast. | `BEAUTIFUL DAY…` | `whoosh-soft` |
| 1:53.6 | "next morning" | Reset wipe, `6:00 AM`; Dot stops at the cart. | `6:00 AM` | `phase-jump-2` |
| 1:57.4 | "I remember you" | C: Dot's whisper box; your eye goes wide. | `I REMEMBER YOU` | `high-up` |
| 1:59.9 | "Dot" | Her name tag pops. | `DOT` | `coin-collect` |
| 2:01.9 | "two of you" | M: you and Dot side by side with sparkles. | — | `confirmation-002` |

## 8 · Behavior trees (2:04 – 2:20): real-fact panel
| Time | Trigger | Visual | Text | SFX |
|---|---|---|---|---|
| 2:03.8 | "something real" | A quest panel opens. | `FACT` | `book-flip-1` |
| 2:06 | "behavior trees" | A pixel flowchart grows box by box. | `BEHAVIOR TREE` | `click-8bit` ×3 |
| 2:10.1 | "walk away" | Branch 1 lights, with a mini sprite walking away. | `CLOSE? → WALK` | `click-8bit` |
| 2:12.5 | "run" | Branch 2 lights. | `DANGER? → RUN` | `click-8bit` |
| 2:14.4 | "routine" | Branch 3 lights. | `ELSE → ROUTINE` | `click-8bit` |
| 2:17.1 | "edge of the tree" | You and Dot step off the edge of the chart. | — | `high-up` |

## 9 · Friendship (2:20 – 2:32)
| Time | Trigger | Visual | Text | SFX |
|---|---|---|---|---|
| 2:20 | "twenty times a day" | Dot laps past the cart with a counter. | `x20` | ticks |
| 2:22.9 | "free hot dogs" | You hand her a hot dog (hop). | — | `coin-collect` (soft) |
| 2:24.6 | "rooftop" | W: a rooftop at sunset (new orange-pink sky), the two of you sitting. | — | `high-up` |
| 2:28.3 | "feels like a life" | M: a heart emote between you. | — | `confirmation-002` |

## 10 · The update (2:32 – 2:52)
| Time | Trigger | Visual | Text | SFX |
|---|---|---|---|---|
| 2:31.8 | "billboard" | W: the billboard over the street flickers (sunglasses ad → static). | — | `glitch-004` |
| 2:34.9 | "Update" | M: billboard text. | `UPDATE 1.01` | `notification-pop` |
| 2:37 | "Midnight" | The billboard adds a line. | `MIDNIGHT` | `pep-sound-3` |
| 2:37.8 | "Two players" | A car drives past with two ◆ players. | — | `whoosh-soft` |
| 2:40.2 | "patch fixes" | Their speech box. | `NPC BUG FIX` | — |
| 2:42.8 | "wiped" | An NPC on the corner flickers and vanishes into pixels. | `WIPED` | `phaser-down-2` |
| 2:45.6 | "look at Dot" | M: you turn to Dot (flip). | — | `jump-8bit` |
| 2:48.9 | "going to be wiped" | C: Dot flickers red. | — | `glitch-004` |
| 2:50.6 | "next" | C: you flicker red too. | — | `error-buzz` (soft) |

## 11 · Quick question (2:52 – 3:03)
| Time | Trigger | Visual | Text | SFX |
|---|---|---|---|---|
| 2:52.4 | "Quick question" | Quest menu. | `QUICK QUESTION` | `confirmation-002` |
| 2:53.5 | "stay safe" | Two options with a blinking cursor. | `STAY SAFE` / `STAY YOU` | `click-8bit` |
| 3:00.7 | "comments" | A comment icon pops. | — | `click-8bit` |

## 12 · One hour left (3:03 – 3:34)
| Time | Trigger | Visual | Text | SFX |
|---|---|---|---|---|
| 3:02.9 | "Eleven p.m." | Night street with neon; the clock box. | `11:00 PM` | `hover-tick` |
| 3:05.6 – 3:07.6 | "hide / Sell / robbed" | Three quick cuts of you acting normal, stiff. | — | `click-8bit` ×3 |
| 3:08.6 | "update will pass" | A scanning line sweeps over you and skips you. | — | `phase-jump-2` |
| 3:12.8 | "Dot can't hide" | M: Dot on the bus-stop bench, flickering. | — | `glitch-004` (soft) |
| 3:17.6 | "player is looking" | A camera-cone diagram: a ◆ player's view covers Dot with a shield. | `PROTECTED` | `high-up` |
| 3:21.6 | "Leo" | W: Leo (◆, yellow tee) staring at the ocean, with his name tag. | `LEO` | `click-8bit` |
| 3:26.3 | "two blocks" | A tiny map with two dots and a dotted path. | `2 BLOCKS` | `click-8bit` |
| 3:29.3 | "something weird" | C: your eye narrows (a plan). | `!` | `pep-sound-3` |

## 13 · The run (3:34 – 4:03)
| Time | Trigger | Visual | Text | SFX |
|---|---|---|---|---|
| 3:33.9 | "break every rule" | The scroll from scene 5 flashes; all 3 rules get crossed out. | `X X X` | `metal-latch` |
| 3:36.1 | "leave your route" | You step off the dotted path. | — | `jump-8bit` |
| 3:37.3 | "glitch" | The glitch effect, but you stay off the path. | — | `glitch-004` |
| 3:39.7 | "push your hot dog cart" | W: you push the cart down the middle of the road (stepped). | — | `whoosh-fast` |
| 3:42.8 | "Free hot dogs" | Your speech box. | `FREE HOT DOGS! FOLLOW ME!` | — |
| 3:45.3 | "Leo turns around" | C: Leo flips toward you, with a "!" | `!` | `jump-8bit` |
| 3:46.6 | "Cars swerve" | Cars jink 2 px left and right; horn-free swerve. | — | `whoosh-soft` ×2 |
| 3:47.8 | "snapping you back" | Ghost copies of you snap back and forth. | — | `glitch-004` ×2 |
| 3:53.3 | "One block" | A street-sign plate; Leo follows with a phone-camera icon. | `1 BLOCK` | `click-8bit` |
| 3:55.9 | "Two blocks" | Plate. | `2 BLOCKS` | `click-8bit` |
| 3:56.9 | "crash your cart" | The cart hits the bus stop and hot dogs fly. | — | `impact-wood-medium-000` |
| 4:00.2 | "camera is pointed" | A camera cone from Leo lands on Dot; a gold shield outline. | `REC` (blinking) | `high-up` |

## 14 · Midnight (4:03 – 4:18)
| Time | Trigger | Visual | Text | SFX |
|---|---|---|---|---|
| 4:03.5 | "Eleven fifty-nine" | C: the clock box. | `11:59` | `hover-tick` |
| 4:04.6 | "hands are flickering" | C: your hands flicker (toggling pixels). | — | `glitch-004` |
| 4:09.5 | "grabs your arm" | M: Dot grabs your arm. | — | `click-8bit` |
| 4:10.5 | "shouldn't have" | Dot's speech box. | `YOU SHOULDN'T HAVE.` | — |
| 4:12.5 | "Beautiful day" | Your speech box (callback). | `BEAUTIFUL DAY IN VICE CITY.` | `high-up` |
| 4:15.1 | "Midnight" | The clock flips to 12:00, then a stepped white-out over 4 steps. | `12:00` | `phase-jump-2` |
| 4:16.1 | "white" | Full white frame for ~1.5 s with a tiny 1 px blink (not static). | — | — |

## 15 · Morning after (4:18 – 4:52)
| Time | Trigger | Visual | Text | SFX |
|---|---|---|---|---|
| 4:18.1 | "Six a.m." | Clock box; the street at sunrise. | `6:00 AM` | `click-8bit` |
| 4:19.3 | "open your eyes" | C: your eye opens (stepped lids). | — | `high-up` |
| 4:21.4 | "remember everything" | Ghost images of the night flash past. | — | `phase-jump-2` |
| 4:23.6 | "Dot jogs" | M: Dot jogs in, waving. | — | `click-8bit` |
| 4:25.7 | "I remember you" | Speech box; hearts and sparkles. | `I REMEMBER YOU` | `confirmation-001` |
| 4:29.2 | "clip went viral" | A video-player panel with Leo's clip (pixel thumbnail of the cart run). | — | `notification-pop` |
| 4:34.9 | "Millions of views" | A view counter counts up. | `4,200,000 VIEWS` | ticks → `coin-collect` |
| 4:36.4 | "developers saw it" | A desk with a monitor showing the clip (generic devs, no logos). | `!` | `pep-sound-3` |
| 4:38.1 | "patch notes" | A patch-notes paper scrolls up. | `PATCH 1.02` | `book-flip-1` |
| 4:41.8 | "may now remember" | The new line highlights in gold. | `NPCS MAY REMEMBER` | `confirmation-002` |
| 4:45.1 | "rooftop" | W: the rooftop at sunset, the two of you sitting, sparkles. | — | `high-up` |

## 16 · Final line and outro (4:52 – 5:12)
| Time | Trigger | Visual | Text | SFX |
|---|---|---|---|---|
| 4:51.6 | "NPC means" | A plate with the letters spelled out. | `NON-PLAYER CHARACTER` | `click-8bit` |
| 4:55.1 | "chose your friend" | "NON-" is crossed out and falls away (stepped). | `PLAYER` | `glitch-004` |
| 5:00.5 | "started playing" | Your sprite gets a green ◆ player marker over its head; sparkles. | — | `confirmation-001` |
| 5:02.5 | "player or an NPC" | Quest menu. | `PLAYER` / `NPC` | `confirmation-002` |
| 5:08.6 | "comments" | A comment icon pops. | — | `click-8bit` |
| 5:10 | "subscribe" | The subscribe button presses. | `SUBSCRIBE` | `confirmation-001` |

**New pieces to build:**
- the beach city street (day, sunset and night palettes) and the rooftop;
- the hot dog cart;
- Dot, the players with markers, and Leo;
- the billboard;
- the reset wipe and glitch snap;
- the behavior-tree chart;
- the camera cone and shield;
- the video-player panel and patch notes.

**Reused from earlier videos:** sprites, the quest scroll, plates, item boxes, sparkles, the menu, the calendar page and the clock box.
