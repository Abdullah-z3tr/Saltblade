# Critics' notes for the second version of the game

Five reviewers, each with a different age and background in 2D games. A ticked note is in the game, sometimes with different numbers. An open one is not finished, was only partly done, or was dropped for a later wish of the owner.

## The owner
- [x] Music is calm and ordinary: driving dark fantasy with screams, matched to each place
- [x] A real start menu and a real pause menu
- [x] Many more creatures, many more moves, limbs cut off when hit
- [x] Effects sit exactly on the hit and do not pile on each other
- [x] Worlds that keep changing, with rain and other weather, colour and beauty
- [x] A true dark-fantasy character

## 1. Player, 16 (score before: 5/10)
- [ ] Title menu: film / training / play / sound, play locked until the film is seen
- [x] On the walk, tapping a creature makes the hero swing
- [x] White flash on every third slash strobes in the dark: only for heavy kills and the boss, at most once per 4 s
- [x] More moves: plunge from the air, dash cut out of a dodge, rage at full meter
- [ ] Creatures that behave differently: spitter, bomber, shield, leaper, screamer, splitter; one new kind per fight
- [x] Cutting an arm weakens it, cutting a leg makes it crawl, the cut part stays on the ground
- [x] Boss: less damage, more health, three phases, retry from the phase reached
- [x] Weather and an event for every fight, a graveyard of ships between the places
- [ ] Gold fusion cards when both parts are owned
- [ ] Score on screen, shout at 10/25/50 hits, rank, best score, share button
- [ ] Bug: `screen` is shadowed in main.js, landscape never locks on phones
- [x] Bigger hit button on touch

## 2. Combat designer, 34 (score before: 4/10)
- [x] A struck creature shows it: flinch on light hits, knocked down on the third slash and the heavy; the rule that cancels the finisher is removed; after 3 staggers in 4 s the creature flashes and counters
- [x] Dismemberment: first hit that leaves less than half health cuts a limb, a heavy cuts at any health, armoured at 50% and 25%, at most 2; arm lost = weaker, leg lost = crawls at 0.4 speed; a killing heavy splits the body in two; parts lie 6 s, at most 10
- [x] Boss moves look different, 1700 health, 22 damage, a stagger bar of 240, three phases (100-66-33), his arms and hat fall off
- [x] New creatures with roles, one new kind per fight; old ones get a second move
- [x] Warnings never shorter than 0.48 s, at most 2 attackers at once, 0.35 s apart, never two from behind
- [x] Perfect dodge = first 0.12 s, gives 35 breath and +50% on the next big hit; dodge cancel only after 68%
- [x] The heavy gets its own pose, cannot be interrupted, can be held for more damage
- [x] Black-and-white flash only for cuts, big kills and phases

## 3. Art director, 45 (score before: 4.5/10)
- [x] One tint per place kills colour: separate sky, far, mid, ground and accent colours in the grade, accent keeps its hue
- [x] Six places in colour order: brine pans, emptied town in rain, salt palms in green fog, bell graveyard in salt snow, salt kilns with embers, the well bottom
- [x] Nothing behind the fighters darker than L 38: more fog, fading scenery ink, a sky-coloured rim on the fighters
- [x] Hit flash keeps the ink lines instead of a white cut-out
- [x] Real walk cycles and hurt poses, random scale per creature
- [x] One outline per kind, varied masks, legs under the boss's skirt
- [x] A tall landmark off centre, black foreground shapes, sun moves per place
- [x] Effects tinted to the place; the hurt border becomes torn strokes

## 4. Composer, 29 (score before: 3/10)
- [x] One tempo everywhere: every track gets its own (menu 66, walk 96, fights 152/138/176, boss 144 then 180)
- [x] States barely differ in loudness: walk -24, fights -17, boss -16 and -14.5 LUFS
- [x] Harmony resolves to plain major: end on b2, tritone or a bare fifth
- [x] No distortion and no real scream: distorted guitar, choir stabs, screams, taiko
- [x] Register is mud: choir D3-D5, guitar bite at 1.6-4 kHz
- [x] Boss phases change the music; one fight track per place; changes start on the first bar with a stinger
- [x] Pause and end screens have music treatment; separate music and effects buses, ducking on big hits
- [x] An unloaded track must not mean silence
- [x] Creatures get their own voices
- [x] Small sounds follow the scale; crunch scheduled on the audio clock

## 5. Arcade veteran and tester, 58 (score before: 4/10)
- [x] One menu component for start, pause, settings, lose, win; keyboard, gamepad and touch; progress saved
- [ ] Settings: music, effects, shake, flashes, difficulty, text size
- [x] Boss and giant hit where nothing is drawn: hits moved to the drawn fist
- [x] Warnings: 0.55 s floor, 0.75 easy, light on the eyes at 20% of the wind-up and on the real eye position
- [ ] No attacks from off screen, arrow for hidden creatures
- [x] Full-screen inversion limited, off in settings
- [x] The table of misplaced effects: lightning height, one death effect, smaller explosion, jump height added, boss effects one after another, spikes and shockwaves only hurt while visible, effects fade instead of vanishing
- [x] Lose panel: input ignored for 0.8 s, says what is kept, one tip by killer
- [x] Labels on the bars, larger text, fight counter, place name at the top
- [ ] Shake capped, off under reduced motion; landscape lock bug; one touch pad zone

# Critics' notes for the third version: Salt Blade

## 1. Combat designer (6.5/10)
- [x] The hero disappears inside his brother: they push apart now, and the hero has his own rim light
- [x] The black-and-white flash comes too often: only armoured kills and bosses
- [x] The stage name covers the fight: moved to the top
- [x] Warnings are hard to see: a glint before the blow
- [x] A short freeze when a new creature first appears: its frames are prepared before the stage

## 2. Animator and art director (5.5/10)
- [x] The resting blade hides creatures: they pass in front of it now
- [x] Creatures stand inside the hero: they keep an arm's length
- [x] Creatures freeze before a blow: they lean back and shiver
- [x] Words cover the action: raised, and only one at a time
- [ ] Two of the outfits are brown on the brown of the salt land

## 3. Composer (6/10, from measurements, not by ear)
- [x] The music flips every two seconds: the fight carries on six seconds after the last blow
- [x] The sword sits under the music: louder, and the music steps back for it
- [x] The choir comes in late: fights start further into the piece
- [x] Clashing notes in the quiet parts, and fights that do not grow: the eight fight pieces were played again
- [x] A synthetic drone in the wind: replaced with filtered noise

## 4. Young player (7/10)
- [x] Nobody teaches the keys: they are shown at the start of the first fight
- [x] The order of the combo keys reads backwards
- [x] The unlock screen reacts to the walking keys
- [x] On a phone the unlock title is hidden
- [x] The hero covers the start board
