# Crank Toys

Four hand-cranked toys to 3D print and snap together. No motor, no batteries, no screws and no glue. Turn the crank and the cams inside do the rest.

![Four toys on hand grips, moving as their cranks turn: a jackalope kicks its legs, Santa laughs and waves, a hippogriff bows and an owl beats its wings](images/crank-toys.gif)

### [Turn the crank yourself](https://nrico.github.io/crank-toys/)

> [!WARNING]
> **None of these toys has been printed yet.** They work in a computer simulation, but snaps and gaps often need small changes on a real printer. Print the small test pieces first. If you print one, please [open an issue](https://github.com/Nrico/crank-toys/issues) and say how it went.
>
> They're display pieces for adults. They have small parts and haven't been checked for child safety, so keep them away from young children.

## The toys

| | On every turn | Size | Filament | |
|---|---|---|---|---|
| **Kicking jackalope** | Kicks one leg, then the other, and nods | 26 cm | 215 g | [Build it](https://nrico.github.io/crank-toys/jackalope.html), [print files](docs/print/jackalope) |
| **Laughing Santa** | Laughs three times, waves twice, rubs his belly once | 31 cm | 321 g | [Build it](https://nrico.github.io/crank-toys/santa.html), [print files](docs/print/santa) |
| **Bowing hippogriff** | Bows once, beats its wings three times | 31 cm | 365 g | [Build it](https://nrico.github.io/crank-toys/hippogriff.html), [print files](docs/print/hippogriff) |
| **Snowy owl** | Beats its wings three times | 29 cm | 324 g | [Build it](https://nrico.github.io/crank-toys/owl.html), [print files](docs/print/owl) |

Each "Build it" page has the parts, the print settings and a picture for every step.

![One step from the instructions: Santa's head goes down onto his neck](docs/img/santa-17.webp)

## How they work

The crank turns a row of cams, which are wheels that aren't round. Every bump on a cam pushes up a rod or a leg, and gravity brings it back down. The shape of a cam is the toy's script: Santa's laugh cam has three bumps close together and then a flat stretch, so he goes ho, ho, ho and stops for breath.

## What you need

- A 3D printer with a bed of about 256 mm. The files are laid out for a Bambu Lab A1.
- PLA or PETG, in the colors shown or just one
- A craft knife to clean up the prints, and a plain candle to wax the cams

Each `.3mf` file holds one color. It carries the walls and infill for each part, but check them in your slicer, because some slicers drop them. The shaft bar needs 4 walls and 60% infill.

## What's in here

- `docs/`: the website, with the print files in `docs/print/`
- `design/`: each part described in plain text, with its sizes and gaps at the top. The toys were designed in Claude's 3D Builds.
- `tools/`: draws every picture and writes every page from the 3D models. Run `node tools/make.mjs` to draw everything again, or `node tools/make.mjs pages` after changing only words. It needs Node 22 and Google Chrome.

## License

[MIT](LICENSE). Print them, change them, give them away.
