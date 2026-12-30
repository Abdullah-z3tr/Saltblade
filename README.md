# Saltblade · نصل الملح

An original ink anime told three ways: a short film, a fighting game and one long-shot website. All of it runs in the browser, and every character is drawn by code.

**[▶ Watch the film and play the game](https://saltblade.vercel.app)**

![A blow lands on the mountain of bells](docs/shots/game-1-bells.jpg)

## The story

The sea dried up and left only salt. Then the wells opened, and the Deaf Ones climbed out.

Dhari's brother Sakhr went down to hold them back alone. So Dhari tore the iron lid off the great well, hammered it into a sword he calls **Thiqal** ("weight"), and went to look for him.

Pictures from the film:

| | |
|---|---|
| ![Dhari drags his sword across the dried sea](docs/shots/film-1-sword.jpg) | ![The great well opens](docs/shots/film-2-well.jpg) |
| ![The Deaf Ones reach the town](docs/shots/film-3-deaf-ones.jpg) | ![The lid becomes a sword](docs/shots/film-4-forged.jpg) |
| ![A crawler leaps](docs/shots/film-6-leap.jpg) | ![At the edge of the well](docs/shots/film-7-down-the-well.jpg) |

## The game

Six places and twenty-four fights, two of them against a boss: the salt land, the empty town, the drowned palms, the mountain of bells, the salt kilns and the bottom of the well.

| | |
|---|---|
| ![Night in the salt land](docs/shots/place-1-salt-land.jpg) | ![The empty town in the rain](docs/shots/place-2-empty-town.jpg) |
| ![The drowned palms](docs/shots/place-3-drowned-palms.jpg) | ![The mountain of bells](docs/shots/place-4-bells.jpg) |
| ![The salt kilns](docs/shots/place-5-kilns.jpg) | ![Sakhr, at the bottom of the well](docs/shots/place-6-boss.jpg) |
| ![The wheel, guardian of the kilns](docs/shots/fight-1-wheel.jpg) | ![The sword opens on its chain](docs/shots/fight-2-chain-sword.jpg) |

- **Twelve blows.** Each one comes from a different mix of keys, and the pause screen lists them all.
- **A sword with joints.** The slab opens into four plates on a chain for the long whip blow, then snaps shut.
- **Creatures that ask for different answers.** One hides behind a door, one digs under you, one throws a bucket on a rope and drags you in, one wears a bell, one rolls inside a water wheel.
- **Cuts land where the blade does.** Limbs, heads and halves come off along the line of the swing.
- **Three levels.** Easy, normal and hard, in the settings.
- **He changes.** After every stage Dhari's eyes and armour turn into something new.
- **The world answers.** Grass stays cut. In the salt land crates and racks break, flags fall, crows scatter, and one mound hides a secret.

### The ending

After the last blow the camera climbs out of the well and shows the whole land from above: the road you walked, where every creature fell, and how many blows it took. Then you see what became of the sword and of Sakhr, and a page with everything you did.

<details>
<summary>Pictures of the ending (spoilers)</summary>

| | |
|---|---|
| ![Your road through the land, from above](docs/shots/end-1-road.jpg) | ![The sea returns](docs/shots/end-2-sea.jpg) |
| ![The sword becomes a lid again](docs/shots/end-3-sword.jpg) | ![The last page](docs/shots/end-4-last.jpg) |

</details>

### The menu is a yard

There is no list of buttons. Click a hanging board, or walk up to it and press Enter. Hit the well and it throws jars at you, with your best streak kept.

![Boards hang from a beam, and the well throws jars](docs/shots/menu-yard.jpg)

### Outfits

Each outfit gives something and takes something. You see it move before you wear it.

![The wardrobe: six outfits, each with its own trade](docs/shots/outfits.jpg)

### Controls

| Move | Keyboard and mouse |
|---|---|
| Walk | <kbd>A</kbd> <kbd>D</kbd> or the arrow keys |
| Jump | <kbd>Space</kbd> |
| Slash | <kbd>E</kbd>, <kbd>J</kbd> or left click. Three in a row make a combo |
| Heavy blow | <kbd>Q</kbd>, <kbd>K</kbd> or right click. It breaks the big ones |
| Dodge | <kbd>C</kbd> or <kbd>Shift</kbd> |
| Pause | <kbd>P</kbd> or <kbd>Esc</kbd> |

A gamepad works too, and phones get touch buttons.

## The website

The site is a single camera move. Scrolling walks Dhari through the world, which is sketched first and coloured as you go. He passes the creatures, reaches the cloth where the film hangs, and the game starts from the same scene.

![The opening of the site](docs/shots/site-1-title.jpg)

| | |
|---|---|
| ![The sword reacts to your pointer](docs/shots/site-2-sword.jpg) | ![Meet the creatures](docs/shots/site-3-creatures.jpg) |

## How it is made

- **Drawing:** the characters and the sword are drawn stroke by stroke on a canvas, in `art.js`.
- **Ending:** seven pages seen from above, inked in a web worker while you play and shown from `epilogue.js`.
- **World:** three.js with PBR textures, normal and roughness maps, HDRI skies, soft shadows, ambient occlusion, ink outlines and colour grading, in `world.js`.
- **Pixel effects:** blood, lightning and fire come from the pixelfx library, with extra square particles in `pixels.js`.
- **Music:** original, and written as code in `tools/score/world.py`. Every place has a walk and a fight on the same tune, the brother has two pieces, and changes land on the beat. It is played only by recordings: a men's choir, cellos, horns, a medieval lyre, distorted guitars and heavy drums. Every recording and its licence is listed in [docs/music-sources.md](docs/music-sources.md).
- **Film:** 1 minute 50 seconds, staged in `film.js` in its own ink-brown version of the game's world (`tools/film-world.js`) and rendered frame by frame by `tools/render-film.mjs`.
- **Testing:** `node tools/bot.mjs` plays the whole game at four skill levels and reports time, falls and dead ends. It needs Node 22.15 or newer.

There is no build step and nothing to install.

## Run it on your computer

You need Python 3. On a Mac or Linux the command may be `python3`.

```
python serve.py
```

Then open `http://127.0.0.1:3078`. Use `serve.py` rather than `python -m http.server`, which refuses some of the files when the page asks for them all at once.

## Credits

- [three.js](https://threejs.org), MIT licence, in `lib/three-LICENSE`.
- pixelfx by patch-gg, MIT licence, in `lib/pixelfx/LICENSE`.
- Textures and skies from [Poly Haven](https://polyhaven.com), CC0. Links are in `assets/SOURCES.md`.
- IBM Plex Sans Arabic, OFL licence, in `fonts/LICENSE`.
- The music plays recordings from [VSCO 2 Community Edition](https://github.com/sgossner/VSCO-2-CE), Karoryfer Samples and Cithara Barbarica (all CC0), and the Sonatina Symphonic Orchestra by Mattias Westlund (CC Sampling Plus 1.0). The full list is in `docs/music-sources.md`.
- The film's sound effects are recordings from the Sonniss GDC library, mixed into the film only.

The story, characters and music are original, by [Abdullah-z3tr](https://github.com/Abdullah-z3tr).

## اللعبة باختصار

<div dir="rtl">

«نصل الملح» فيلم قصير ولعبة قتال وموقع، كلهم في عالم واحد مرسوم بالحبر. أنت ضاري، وسيفك ثقيل. تمشي في ستة أماكن: أرض الملح، والبلدة الفاضية، والنخيل الغرقان، وجبل الأجراس، وأفران الملح، وقاع البئر. في آخرها ينتظرك أخوك صخر.

- إذا لمعت عين الوحش، ضربته جاية. تفاداها.
- الوحوش أنواع كثيرة، ولكل نوع حركاته ونقطة ضعفه.
- عندك اثنعش ضربة، وسيفك ينفتح على سلسلته، وقوتك تكبر من طريقتك في الضرب، بدون ما يوقف القتال.
- بعد كل مرحلة يتغيّر ضاري: عينه تحمر، ثم تطلع شرر، ثم تصير زرقا، وبعدها أشكال ثانية.
- القائمة ساحة تلعب فيها: اضغط اللوحة اللي تبيها، أو امش لها واضغط Enter.
- فيه ستة أطقم لبس تغيّر طريقة لعبك، ومخبأ في أرض الملح لا تفوّته.
- كل مكان له موسيقى للمشي وموسيقى للقتال.
- الخاتمة توريك طريقك كله من فوق، وكم ضربة ضربت، ووش صار على سيفك وأخوك. وتقدر تعيدها من الإعدادات.
- الصعوبة تختارها: سهل، عادي، صعب.
- الفيلم أول، وتقدر تتخطاه للعبة على طول.
- على الجوال: لفّ جهازك بالعرض، والأزرار تطلع لك.

</div>
