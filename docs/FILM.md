# film.json, field by field

```json
{
 "idea": "the belief and the gesture, in two plain sentences",
 "symbol": "twist",
 "format": "16:9", "fps": 24, "bpm": 120,
 "camera": {
  "cam": {"dist": [2.1, 5.2]},
  "view": {"roll": [0.78, 0.42]},
  "sym": {"radius": 0.42, "turns": 1.1, "thick": 0.42, "phase": [-0.5, 1.9]}
 },
 "shots": [], "titles": [], "sound": {}
}
```

## camera: one move for the whole film

A number stays. A pair `[from, to]` moves slowly from the first frame to the last, through every cut. A shot can leave the
move for a moment by setting the same fields itself; there a pair runs from the start to the end of that shot.
Leave `focus` and `blur` out of `camera`: every specimen brings the lens of its own instrument, and `camera` would replace them all.
A block named after a format, such as `"9:16": {"cam": {"dist": 3}}`, changes values for that format only.

| `cam` | |
|---|---|
| `dist` | how far the lens is. 2 is inside the matter, 4.5 shows a part, 7 shows the whole |
| `fov` | lens angle in degrees, 30 by default |
| `focus` | where it is sharp, measured from the middle: -0.5 is the near surface |
| `blur` | how thin the focus is: 0 all sharp, 0.05 a macro lens, 0.12 dreamlike |

| `view` | |
|---|---|
| `roll`, `yaw`, `pitch` | turn of the camera, in radians |
| `x`, `y` | shift, applied before `roll`. To bring a point at height `H` to the middle: `x = H*sin(roll)`, `y = H*cos(roll)`. For the ring with little roll, `y` near the radius shows only the upper edge |

| `sym` | `twist` | `ring` | `spiral` |
|---|---|---|---|
| `radius` | distance between the strands and the middle | size of the ring | size of the first turn |
| `turns` | how tight they wind | not used | how fast it opens, 0.17 is a shell |
| `thick` | thickness of the body | the same | the same |
| `phase` | turn around the long axis | not used | turn |

## shots

| field | meaning |
|---|---|
| `id` | a name, so that the title and sound can point at it |
| `specimen` | from the library or your `specimens.js` |
| `beats` | length. At 120 bpm one beat is half a second |
| `cam` `view` `sym` | leave the film's camera in this shot |
| `ease` | how a pair moves inside the shot: `linear` `in` `out` `inout` `snap` |
| `start` | begin the life of the matter this many seconds later: useful when it comes back in a short cut |
| `palette` | other colours for the matter, dark to light: hex or names from `brand.json`. Left out: its own |
| `look` | lens and film: `exp` exposure, `glow`, `hal` red halo, `vig` dark edge, `grain`, `ca` colour fringe, `mono`, `mesh` with `pitch` (a screen), `soft`, `dust`; `raw: 1` keeps the exact brand colours, for flat things |
| `end` | `true` cuts the endless symbol down to the mark; `[0, 1]` lets the rest dissolve during the shot |
| `sound` | `soft` `glass` `metal` `water` `electric` `paper` `wood` |
| `hold` | keep each picture for this many frames |
| `seed` | another variation |
| `heavy` | draw in this many strips, when a shader is too slow for the graphics card |
| `still` | tells the checker that rest is meant |

## titles

The name, once. `from` and `to` (a shot id, with beats added: `"mark+1"`), `text`, `at` (`x`, `y`, `size` as parts of the
frame), `by: "char"` with `every: 2` for a letter every two frames, or `"in": "cut"`. `color`, `tracking`, `out`. `"logo": true` puts
the logo file there in place of words. A `"9:16": {...}` block changes `at` for that format.

## sound

`root` (like `D2`), `mode` (`minor` `major` `dorian` `lydian` `penta`), `bed` (`warm` `glass` `air` `tape` `none`), `pulse`
(`none` `soft` `kick` `tick`), `lift` (the rise before the mark), `reveal` (the shot where it opens), `melody`, `chord`, `end`.
`cues` add a sound inside a shot: `[{"at": "ink+1", "sound": "water", "level": 0.8}]`.
Or their own track: `{"file": "track.mp3", "start": 12.4}`.

## More than one version

`look-b.json` next to `film.json` is a second film for the same brand. Add `--film look-b` to `sheet`, `stills`, `check`, `sound`
or `render`.
