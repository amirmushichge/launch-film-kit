# Launch Film Kit

**A template your coding agent uses to make a 15 to 20 second film for your brand,** abstract and close, in the language of
the biggest brands. The agent finds what your brand believes, turns it into one symbol and shows that symbol in different
matter, from a molecule to a galaxy. It draws every picture in code and makes the sound. No stock footage, no image or video model.

## Where it started: the Claude Opus 5.6 film, rebuilt in code

<a href="docs/claude-study.mp4"><img src="docs/claude-study.webp" width="100%" alt="Our rebuild of the Claude Opus 5.6 launch film: one arc seen as a brain scan, a cell, a leaf, a dial, the edge of a star, a road through a forest and a radar, ending with the word Claude"></a>

Anthropic's launch film keeps one arc in the same place and changes what it is made of. I asked Claude Opus 5.6 to rebuild it
with code alone: 19 pictures in 15 seconds. That worked, so the next question was how to give everyone the same way of thinking
for their own brand. This kit is the answer.

[Watch with sound](docs/claude-study.mp4). This is an unofficial study. The idea and design of the film, the Claude name and the logo
belong to Anthropic, which has no part in this project. The music here is ours. The code of the study is not in the kit, and the kit does not copy that film.

## Three films made with the kit

All three brands are invented. Click a film to watch it with sound.

### Twain

<a href="docs/twain.mp4"><img src="docs/twain.webp" width="100%" alt="Twain: two strands turn around each other as plasma, hair, silk, a shell in X-ray, ink, DNA, glass and a nebula, then become two thin arcs"></a>

**The brand:** only a name, an old word for two. It could be a law firm with two partners or a maker of yarn.<br>
**The idea:** nothing holds alone.<br>
**What you see:** two strands that turn around each other, as plasma, a hair, silk, DNA, two rivers and gas between stars. At the end they are two thin arcs.

### Hiatus

<a href="docs/hiatus.mp4"><img src="docs/hiatus.webp" width="100%" alt="Hiatus: a ring around a dark centre as an eclipse, an iris, an agate, a first cell, silk and glass, then a thin open circle"></a>

**The brand:** only a name, a word for a gap or a pause. It could be a hotel, a gallery or a sleep clinic.<br>
**The idea:** everything enters through an opening.<br>
**What you see:** a ring around a dark centre, as an eclipse, an iris, an agate, a first cell and glass. At the end it is a circle with a gap.

### Golena

<a href="docs/golena.mp4"><img src="docs/golena.webp" width="100%" alt="Golena: the bend of a river as a gap in planet rings, dying cells, a gorge, a river plain, bone, meltwater and star gas, then one thin bent line"></a>

**The brand:** a barbershop. The name is an Italian word for the land a river leaves beside its bed.<br>
**The idea:** every shape is what is left after something was taken away.<br>
**What you see:** the bend of a river, as a gap in planet rings, a gorge, bone, meltwater and star gas. There are no scissors, no chair and no hair.

An agent made Golena with only this repo and a six-line brief. It drew a new symbol and seven materials for it. After that only the
name was changed and the kit got the fixes the agent had asked for. [Its notes](brands/golena/NOTES.md) show how it got there.

## This is an art object, not an advert

It does not show your product, your customers or your trade. There are no captions and no call to action, only the name at the end.
Very few brands need this. If you want to explain a feature or fill next week's calendar, make an ordinary video.

## Make yours in one message

Open **Claude Code**, **Codex**, **Cursor** or any coding agent in an empty folder and say:

> Clone https://github.com/amirmushichge/launch-film-kit, read AGENTS.md and make a film for my brand: https://your-site.com

The agent will:

1. **Check your computer** and ask before installing anything.
2. **Find the belief:** one sentence that is true about the world and that you have the right to say.
3. **Find the symbol:** one gesture that says it without words. You choose.
4. **Show real frames,** full size, before it builds the film.
5. **Build the film,** measure it, have it reviewed and fix it.
6. **Render it** with sound, in the formats you need.

## How a film works

| Step | Question |
|---|---|
| **Belief** | What does the brand hold true about the world, even without its product? |
| **Symbol** | Which gesture says it without words? A twist, a ring, a bend |
| **Matter** | Where does nature already make this gesture, from the smallest to the largest? |
| **Mark** | What is left when everything else is gone? One thin line and the name |

The symbol keeps its place while the matter changes. One slow camera move runs through all the cuts: it starts too close to
understand and ends when you see the whole.

<img src="docs/matter.jpg" width="98.5%" alt="A grid of materials on one symbol: hair, liquid metal, silk, plasma, ink, scales, glass, fungus, X-ray, crystals, nebula, water, ice, stone, cells, planet rings, bone">

One symbol, every material on it. This is what the agent looks at before it chooses.

## What is inside

| | |
|---|---|
| **A playbook** | [AGENTS.md](AGENTS.md): from a brand to a belief, from a belief to a symbol, from a symbol to a film |
| **Matter** | 20 materials as seen through scientific instruments. Most of them grow on any symbol, and the agent makes new ones for you |
| **Three symbols** | a twist, a ring and a spiral, and [how to write your own](docs/SPECIMENS.md) in about ten lines |
| **A camera** | thin focus, motion blur, film grain and halation, averaged from many samples per frame |
| **A sound composer** | a low bed and a strike for each cut; or your own track |
| **A check** | still or flat frames, neighbours that look alike, flashing that can harm people with epilepsy, whether the name can be read |
| **A review guide** | [docs/REVIEW.md](docs/REVIEW.md): what a strict creative director sends back |

## You'll need

- **Node 18+**, **Chrome, Edge or Chromium**, and **ffmpeg**.
- **A graphics card.** On a laptop RTX 4070 a 15 second film renders in about two minutes at 1080p.

Tested on Windows 11. macOS and Linux should work and have not been tested yet.

## Without an agent

```bash
node kit.mjs doctor                       # is everything installed?
node kit.mjs new my-brand "My Brand"      # start a brand folder
node kit.mjs matter my-brand              # every material on your symbol
node kit.mjs mark my-brand                # the bare mark, turned to eight angles
node kit.mjs sheet my-brand               # the whole film on one picture
node kit.mjs check my-brand               # what to fix
node kit.mjs render my-brand              # the film; --draft, --4k, --web, --format 9:16
node kit.mjs serve my-brand               # live preview in the browser
```

Everything goes to `out/<brand>/`. The film is described in one file, explained in [docs/FILM.md](docs/FILM.md).

## Credits

Fonts: Albert Sans in the three films, Lora in the Claude study, both under the SIL Open Font License 1.1.

## License

- **Code:** GPL-3.0.
- **Your films are yours,** to use however you like, commercially included. You need the rights to the logo, fonts and
  music you put in.
- **The Claude study** (`docs/claude-study.*`) is shown for reference only and is not covered by the licence.

Made by [Amir Mushich](https://amirmushich.com).
