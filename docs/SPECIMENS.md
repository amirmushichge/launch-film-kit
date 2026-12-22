# Making matter and symbols

A specimen is a material that grows on the symbol. It is a piece of GLSL in `brands/<slug>/specimens.js`. Start by copying the
nearest one from `specimens/`, or reuse its parts: `import lib from '/specimens/b.js'`.

```js
export default {
 moss: {
  about: 'Moss after rain',                       // what it is and through which instrument
  palette: ['#050805', '#2c4a1a', '#d8e6a0'],     // dark to light
  look: {grain: .03, exp: 1.2, glow: .1, vig: .4},
  cam: {dist: 4.5, focus: -.5, blur: .06},        // only used where the film sets nothing
  map: `float map(vec3 p){ Sy y = sym(p); return (y.c - uSym.z - .04*n1(p*20.))*.7; }`,
  shot: `vec3 shot(vec3 ro, vec3 rd){
    float x = march(ro, rd, NEAR, FAR, 100, .9); if (x < 0.) return pal(0)*.3;
    vec3 p = ro + rd*x, n = nrm(p, .004), L = normalize(vec3(-.5,.8,-.4));
    return mix(pal(1), pal(2), sat(dot(n, L))) * shade_(p, L, 2.) * ao(p, n, .3); }`
 }
}
```

`map` is the distance to the surface. `shot` returns linear light for one ray. Each frame is the average of many rays with random
focus, time and position, so soft focus and motion blur come for free.

## Three ways to draw

| | For | Look at |
|---|---|---|
| **Surface** | hair, silk, glass, liquid metal, molecules | `sem`, `silk`, `ferro`, `glass`, `dna` |
| **Volume**: walk along the ray from `VA` to `VB` and add up light | plasma, ink, gas, X-ray, living threads | `flux`, `ink`, `xray`, `mycel`, `nebula` |
| **Section**: `vec2 p = plane(ro,rd).xy`, then paint | thin slices, stone, an iris, a view from orbit | `agate`, `iris`, `crystal`, `river`, `corona` |

## What you have

- **The symbol.** `Sy y = sym(p)`: `y.c` distance to the centre line, `y.s` position along it, `y.a` angle around it, `y.id`
  which strand. `axis(s, id)`: a point on the line. `tang(p, y)`: its direction. `flat_(p)`: distance, id, position and side,
  seen from above. `uSym`: radius, turns, thickness, phase.
- **Time.** `T` seconds since the cut. Flow is `y.s - T*.2`. `beats`, `k` (0 to 1 through the shot).
- **Noise.** `n1(vec3)`, `n4(vec3)` (four at once), `fbm(p, octaves)`, `voro(vec2)`, `h1`, `h2`, and `rnd()`: a new number for every ray.
- **Light.** `march`, `nrm`, `ao`, `shade_` (soft shadow), `studio(dir)` (soft boxes for shiny things).
- **Colour.** `pal(i)`, `ramp(0..1)` along the palette.

## What makes it look photographed

- **Study the real thing first.** What lights it, what is it made of, how does it break, how does it move? Write three facts and build those.
- **Detail on three levels:** the body, the pattern, the grain of the pattern.
- **The light belongs to the matter, not to the camera.** It turns when you change `roll`, so choose the camera first.
- **One light.** Let half of the body go black. Add a thin rim only if the instrument would.
- **Its own highlight.** Silk shines across the fibre, wax glows from inside, an electron image is bright at the edges.
- **The matter moves, not a picture of it.** Fibres slide along the symbol, crystals grow from a seed, a pupil opens.
- **Irregular.** Nature repeats and never copies: vary size, distance and direction a little.

## A new symbol

Give four functions under `symbols`. This is the ring:

```js
export default { symbols: { ring: `
 Sy sym(vec3 p){ float R=uSym.x, r=length(p.xy), an=atan(p.x,p.y);
  float ex=max(abs(an)-(PI-.17),0.)*R*uEnd;                    // how far past the end of the mark
  vec2 q=vec2(r-R,p.z); return Sy(length(vec3(q,ex)), an*R, atan(q.y,q.x), 0., 9.); }
 vec3 axis(float s,float id){ float a=s/uSym.x; return vec3(sin(a),cos(a),0.)*uSym.x; }
 vec3 tang(vec3 p,Sy y){ return normalize(vec3(p.y,-p.x,0.)); }
 vec4 flat_(vec2 p){ float R=uSym.x, r=length(p), an=atan(p.x,p.y);
  return vec4(length(vec2(r-R, max(abs(an)-(PI-.17),0.)*R*uEnd)), 0., an*R, sign(r-R)); }` } }
```

- `Sy` holds: distance to the line, position along it, angle around it, which strand, distance to the nearest other strand
  (9 when there is only one).
- The position `y.s` is the same number that `axis(s, id)` takes, in the same units as the distance.
- `sym` and `flat_` both cut the line with `uEnd`. `flat_` draws the final mark: forget it there and the mark has no ends.
- You decide what `uSym.y` (`turns`) and `uSym.w` (`phase`) mean. Write it in a comment.
- You may add functions of your own before these four.
- If the position jumps somewhere, as on a closed ring, define `SEAM(y)` to be 0 at the jump and 1 elsewhere, and `flux` fades there.

`brands/golena/specimens.js` has a second example, a line that bends back and goes on.

Then `"symbol": "ring"` in `film.json`, and `node kit.mjs matter <slug>` shows every material on it. A specimen that only makes
sense on one symbol says so with `symbol: 'ring'`.

## Usual mistakes

- **Holes and noise in the surface:** the steps are too long. Multiply the distance in `map` by .5.
- **A woven grid on a surface:** the step for the slope (`e` in `nrm` or your own) is larger than the finest noise. Smaller step, or
  fewer octaves.
- **Speckles:** a very small, very bright light. Make it larger and dimmer, or take `--samples 24`.
- **A square pull in the shape:** noise at a low frequency around zero. Move it: `n4(p*1.2 + 7.3)`.
- **A visible seam on the ring:** the place where `y.s` starts again. Turn it out of the frame with `roll`.
- **Too slow:** fewer steps first, then `heavy: 6`.
- GLSL wants `1.` and not `1` next to other floats. Names such as `half`, `sample`, `input` and `output` are taken.
