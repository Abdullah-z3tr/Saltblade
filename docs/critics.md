# Critics' notes for the second version of the game

Five reviewers, each with a different age and background in 2D games. Every accepted note has a box.

## The owner
- [ ] Music is calm and ordinary: driving dark fantasy with screams, matched to each place
- [ ] A real start menu and a real pause menu
- [ ] Many more creatures, many more moves, limbs cut off when hit
- [ ] Effects sit exactly on the hit and do not pile on each other
- [ ] Worlds that keep changing, with rain and other weather, colour and beauty
- [ ] A true dark-fantasy character

## 1. Player, 16 (score before: 5/10)
- [ ] Title menu: film / training / play / sound, play locked until the film is seen
- [ ] On the walk, tapping a creature makes the hero swing
- [ ] White flash on every third slash strobes in the dark: only for heavy kills and the boss, at most once per 4 s
- [ ] More moves: plunge from the air, dash cut out of a dodge, rage at full meter
- [ ] Creatures that behave differently: spitter, bomber, shield, leaper, screamer, splitter; one new kind per fight
- [ ] Cutting an arm weakens it, cutting a leg makes it crawl, the cut part stays on the ground
- [ ] Boss: less damage, more health, three phases, retry from the phase reached
- [ ] Weather and an event for every fight, a graveyard of ships between the places
- [ ] Gold fusion cards when both parts are owned
- [ ] Score on screen, shout at 10/25/50 hits, rank, best score, share button
- [ ] Bug: `screen` is shadowed in main.js, landscape never locks on phones
- [ ] Bigger hit button on touch

## 2. Combat designer, 34 (score before: 4/10)
- [ ] A struck creature shows it: flinch on light hits, knocked down on the third slash and the heavy; the rule that cancels the finisher is removed; after 3 staggers in 4 s the creature flashes and counters
- [ ] Dismemberment: first hit that leaves less than half health cuts a limb, a heavy cuts at any health, armoured at 50% and 25%, at most 2; arm lost = weaker, leg lost = crawls at 0.4 speed; a killing heavy splits the body in two; parts lie 6 s, at most 10
- [ ] Boss moves look different, 1700 health, 22 damage, a stagger bar of 240, three phases (100-66-33), his arms and hat fall off
- [ ] New creatures with roles, one new kind per fight; old ones get a second move
- [ ] Warnings never shorter than 0.48 s, at most 2 attackers at once, 0.35 s apart, never two from behind
- [ ] Perfect dodge = first 0.12 s, gives 35 breath and +50% on the next big hit; dodge cancel only after 68%
- [ ] The heavy gets its own pose, cannot be interrupted, can be held for more damage
- [ ] Black-and-white flash only for cuts, big kills and phases

## 3. Art director, 45 (score before: 4.5/10)
- [ ] One tint per place kills colour: separate sky, far, mid, ground and accent colours in the grade, accent keeps its hue
- [ ] Six places in colour order: brine pans, emptied town in rain, salt palms in green fog, bell graveyard in salt snow, salt kilns with embers, the well bottom
- [ ] Nothing behind the fighters darker than L 38: more fog, fading scenery ink, a sky-coloured rim on the fighters
- [ ] Hit flash keeps the ink lines instead of a white cut-out
- [ ] Real walk cycles and hurt poses, random scale per creature
- [ ] One outline per kind, varied masks, legs under the boss's skirt
- [ ] A tall landmark off centre, black foreground shapes, sun moves per place
- [ ] Effects tinted to the place; the hurt border becomes torn strokes

## 4. Composer, 29 (score before: 3/10)
- [ ] One tempo everywhere: every track gets its own (menu 66, walk 96, fights 152/138/176, boss 144 then 180)
- [ ] States barely differ in loudness: walk -24, fights -17, boss -16 and -14.5 LUFS
- [ ] Harmony resolves to plain major: end on b2, tritone or a bare fifth
- [ ] No distortion and no real scream: distorted guitar, choir stabs, screams, taiko
- [ ] Register is mud: choir D3-D5, guitar bite at 1.6-4 kHz
- [ ] Boss phases change the music; one fight track per place; changes start on the first bar with a stinger
- [ ] Pause and end screens have music treatment; separate music and effects buses, ducking on big hits
- [ ] An unloaded track must not mean silence
- [ ] Creatures get their own voices
- [ ] Small sounds follow the scale; crunch scheduled on the audio clock

## 5. Arcade veteran and tester, 58 (score before: 4/10)
- [ ] One menu component for start, pause, settings, lose, win; keyboard, gamepad and touch; progress saved
- [ ] Settings: music, effects, shake, flashes, difficulty, text size
- [ ] Boss and giant hit where nothing is drawn: hits moved to the drawn fist
- [ ] Warnings: 0.55 s floor, 0.75 easy, light on the eyes at 20% of the wind-up and on the real eye position
- [ ] No attacks from off screen, arrow for hidden creatures
- [ ] Full-screen inversion limited, off in settings
- [ ] The table of misplaced effects: lightning height, one death effect, smaller explosion, jump height added, boss effects one after another, spikes and shockwaves only hurt while visible, effects fade instead of vanishing
- [ ] Lose panel: input ignored for 0.8 s, says what is kept, one tip by killer
- [ ] Labels on the bars, larger text, fight counter, place name at the top
- [ ] Shake capped, off under reduced motion; landscape lock bug; one touch pad zone
