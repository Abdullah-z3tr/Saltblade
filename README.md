# Salt Swordsman · سيّاف الملح

An original ink anime told three ways: a short film, a fighting game and one long-shot website. All of it runs in the browser, and every character is drawn by code.

**[▶ Watch the film and play the game](https://salt-swordsman.vercel.app)**

![Dhari drags his sword across the dried sea](docs/shots/film-1-sword.jpg)

## The story

The sea dried up and left only salt. Then the wells opened, and the Deaf Ones climbed out.

Dhari's brother Sakhr went down to hold them back alone. So Dhari tore the iron lid off the great well, hammered it into a sword he calls **Thiqal** ("weight"), and went to look for him.

| | |
|---|---|
| ![The great well opens](docs/shots/film-2-well.jpg) | ![The Deaf Ones reach the town](docs/shots/film-3-deaf-ones.jpg) |
| ![The lid becomes a sword](docs/shots/film-4-forged.jpg) | ![The first cut](docs/shots/film-5-first-cut.jpg) |
| ![A crawler leaps](docs/shots/film-6-leap.jpg) | ![At the edge of the well](docs/shots/film-7-down-the-well.jpg) |

## اللعبة باختصار

<div dir="rtl">

أنت ضاري، وسيفك ثقيل. تمشي في ثلاث أماكن: أرض الملح، والبلدة الفاضية، وقاع البئر. في آخرها ينتظرك أخوك صخر.

- إذا لمعت عين الوحش، ضربته جاية. تفاداها.
- قوتك تكبر من طريقتك في الضرب، بدون ما يوقف القتال.
- الفيلم أول، وتقدر تتخطاه للعبة على طول.
- على الجوال: لفّ جهازك بالعرض، والأزرار تطلع لك.

</div>

## The game

Three places, thirteen fights and one boss. A full run takes a few minutes.

| | |
|---|---|
| ![Fighting on the salt land](docs/shots/game-1-salt-land.jpg) | ![The empty town](docs/shots/game-2-empty-town.jpg) |
| ![Lightning jumps between enemies](docs/shots/game-3-chain-lightning.jpg) | ![Powers grow from the way you fight](docs/shots/game-4-growth.jpg) |
| ![Sakhr, at the bottom of the well](docs/shots/game-5-boss.jpg) | ![An impact frame](docs/shots/game-6-impact-frame.jpg) |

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
- **World:** three.js with PBR textures, normal and roughness maps, HDRI skies, soft shadows, ambient occlusion, ink outlines and colour grading, in `world.js`.
- **Pixel effects:** blood, lightning and fire come from the pixelfx library, with extra square particles in `pixels.js`.
- **Music:** original. The first stage is played by recorded instruments and a recorded men's choir, in three layers that pile up as the fight heats. Every recording and its licence is listed in [docs/music-sources.md](docs/music-sources.md). The other places still use a score generated in `music.js`.
- **Film:** 1 minute 50 seconds, staged in `film.js` with the same world as the game and rendered frame by frame by `tools/render-film.mjs`.
- **Testing:** `node tools/bot.mjs` plays the whole game at four skill levels and reports time, falls and dead ends.

There is no build step and nothing to install.

## Run it on your computer

You need Python 3.

```
python serve.py
```

Then open `http://127.0.0.1:3078`. Use `serve.py` rather than `python -m http.server`, which refuses some of the files when the page asks for them all at once.

## Credits

- [three.js](https://threejs.org), MIT licence, in `lib/three-LICENSE`.
- pixelfx by patch-gg, MIT licence, in `lib/pixelfx/LICENSE`.
- Textures and skies from [Poly Haven](https://polyhaven.com), CC0. Links are in `assets/SOURCES.md`.
- IBM Plex Sans Arabic, OFL licence, in `fonts/LICENSE`.
- The film's sound effects are recordings from the Sonniss GDC library, mixed into the film only.

The story, characters and music are original, by [Abdullah-z3tr](https://github.com/Abdullah-z3tr).
