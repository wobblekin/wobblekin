# How a creature is written

- [What the file holds](#what-the-file-holds)
- [Where things are](#where-things-are)
- [Colours](#colours)
- [Shapes](#shapes)
- [Paint](#paint)
- [Face](#face)
- [Ears and tail](#ears-and-tail)
- [Extra pieces](#extra-pieces)
- [Recipes](#recipes)
- [Birds](#birds)
- [Bugs and sea creatures](#bugs-and-sea-creatures)

## What the file holds

Only `name` and `base` have to be there. Everything else is as it is in the base until you write it.

| Field | How it is laid over the base |
|---|---|
| `coat`, `face`, `ears`, `tail`, `bird`, `critter` | field by field: what you leave out stays |
| `paint` | part by part: `"arm": []` clears the arms and leaves the rest |
| `head`, `skull`, `torso`, `more`, `limbs`, `fur` | as a whole: your list takes the place of the old one |
| `add.head`, `add.torso`, `add.more`, `add.paint` | on top of what is there |
| any field set to `null` | taken away |

| Field | What it is | Usual |
|---|---|---|
| `fur` | length on head, body, tail. `[0, 0, 0]` is smooth skin | 0.02 to 0.045 |
| `fat` | how stout the body is | 0.95 slim, 1.2 bear, 1.42 hamster |
| `limbs` | thickness of arms and legs | `[1, 1]` |
| `feet` | `paw`, `hoof` or `foot` (three round toes) | |
| `rest` | how it waits: `SIT` like a cat, `PLOP` like a teddy bear, `STAND` on all fours, `LOAF` lying down, `SLUG` without legs | |
| `neck` | how much longer its neck is | 0, deer 0.2, giraffe 0.42 |
| `turn` | how far it is turned at rest, so that its body shows | 0, or 0.6 with `STAND` |
| `wear` | `["scarf"]`, `["party-hat"]`, `["crown"]` or `["bow"]`, in the colour `extra` | |
| `tall`, `wide` | leave these out, they are measured | |

## Where things are

`x` is to your right as you look at it, `y` is up, `z` is towards you. A sitting cat is 2 high. **Each part has its own middle**, and all of its shapes and paint are measured from there:

| Part | Its middle `[0, 0, 0]` | How far it goes |
|---|---|---|
| head | middle of the skull | sides at x ±0.74, top at y 0.58, chin at y -0.52, face at z 0.55, back at z -0.6 |
| torso | the hips | shoulders at y 0.4, sides at x ±0.36 × `fat`, belly at z 0.36, back at z -0.33 |
| arm | the shoulder, arm hanging down | elbow at y -0.23, paw at y -0.46. Thickness about 0.12 |
| leg | the hip, leg hanging down | knee at y -0.2, foot at y -0.4 |
| tail | its root, tail standing up | tip at y = 5.7 × `long` |

The head is as wide as the body is high. That is what makes them cute: keep it.

`skull` replaces the round head altogether. Horse, deer, giraffe, llama and turtle have a smaller one.

## Colours

`coat` holds eight colours, each `#rrggbb`. Shapes and paint call them by number, their *tint*:

| Tint | Name | For |
|---|---|---|
| 0 | `coat` | most of it |
| 1 | `stripe` | dark markings, stripes, ear tips, a mane |
| 2 | `light` | muzzle, belly, socks |
| 3 | `bare` | skin inside the ears, tongue, pads |
| 4 | `extra` | horns, hooves, scarf, hat. Without fur |
| 5 | `nose` | nose and beak. Wet and shiny |
| | `line` | the mouth and the edge of the eyes: very dark |
| | `iris` | the eyes |

All things with tint 4 share one colour, so gold horns come with gold hooves.

## Shapes

A list with a letter and numbers. They melt into each other like clay. **A capital letter makes one on each side**: give the right one, with x above zero.

| Letter | Numbers | What |
|---|---|---|
| `e` | x y z, rx ry rz, *k tint fur* | egg |
| `s` | x y z, x y z, r r, *k tint fur* | stick from one point to another, with its thickness at both ends |
| `o` | x y z, R, r, high, *k tint fur* | ring lying flat: R to the middle of the band, r its thickness, high its height |
| `q` | x y z, rx ry rz, count long thick k tint, *fur droop front under* | quills on an egg: hedgehog, lion's mane |
| `w` | x y z, rx ry rz, count thick k tint, *fur front under* | lumps on an egg: a sheep's wool |

- `k` is how softly it melts into the rest: 0.02 is a clear edge (horns), 0.1 is soft (muzzle, cheeks).
- `fur` 0 is bare. Left out, it has the fur of its part.
- Every shape has to touch the part it is on. Start horns and tufts *inside* the head: y 0.45, not 0.6.
- Up to about 120 quills or 75 lumps.

## Paint

Paint colours the surface and changes no shape. Each one covers those before it. The first number is the tint, then a letter (capital: both sides), then:

| Letter | Numbers | What |
|---|---|---|
| `b` | x y z, rx ry rz, *soft* | everything inside an egg. For patches and bellies, put it on the surface: z about 0.5 on the face, 0.36 on the belly |
| `y` | from, to, soft, *ragged* | a band between two heights: socks, tail rings and tips |
| `m` | half width, middle, half height, half gap, top | a light muzzle with a blaze between the eyes. With gap 0 and top 0 there is no blaze |
| `f` | x y, x y, width width, *soft* | a stroke on the front |
| `h` | x y, x y, width width, *soft* | a stroke on the back of the body |
| `s` | z y, z y, width width, *soft from* | a stroke seen from the side |
| `c` | x angle, x angle, width width, *soft* | over the crown: angle 0 is the face, 1.57 the top, 3.1 the back of the head |
| `r` | angle y, angle y, width width, *soft* | round the body: angle 0 is the back, 3.14 the belly |
| `t` | z y, turn width radius | a spiral on both sides, for a snail's shell |

Many spots at once, on `head`, `torso`, `arm`, `leg` and `tail`:

```json
{ "spots": 40, "tint": 1, "at": [0, 0.1, 0], "size": [0.36, 0.45, 0.36], "r": 0.07, "where": "back" }
```

`at` and `size` are the egg they lie on, as large as the part itself. `where` is `all`, `back` or `top`. On the head use `back`, which leaves the face clean.

## Face

Painted on whatever is in front at that height, so it moves with the shape of the head.

| Field | Numbers | Usual |
|---|---|---|
| `eye` | x, y, half width, half height | `[0.32, -0.085, 0.162, 0.182]`. Smaller and further apart looks calmer or sillier |
| `nose` | y, size, form (0 cat, 1 dog, 2 koala) | `[-0.222, 1, 0]`, or `null` |
| `nostrils` | x, y, half width, half height | `[0.07, -0.2, 0.03, 0.03]`, in place of a nose |
| `mouth` | y, size, line up to the nose | `[-0.302, 1, 0.062]`. About 0.09 below the nose. Size 2 is a frog |
| `brow` | x, y, strength | `[0.295, 0.185, 0.9]`. Strength 0 hides them |
| `blush` | x, y, strength | `[0.49, -0.3, 0.5]` |
| `whiskers` | length | 0 to 1 |
| `grin` | how far its mouth opens when it is happy | 0 to 0.6 |
| `fangs` | 1 two small teeth, 2 a row | |
| `ring` | 1 for a light ring round the eyes | |
| `sleepy` | 1 keeps its eyes shut until something happens | |

If you move the eyes, move `brow` and `blush` along with them.

## Ears and tail

`ears`:

- `form`: 0 pointed (cat, fox), 1 round (bear, mouse), 2 leaf (deer, cow, hanging dog ears).
- `at`: where they start on the right side of the head.
- `size`: half width, height, thickness. A pointed ear is measured in cat's ears, so `[1, 1, 0.15]` is a cat and `[1.1, 1.25, 0.15]` a corgi.
- `roll`: how far they lean outwards. 0 is upright, 1.57 sideways, 2.86 hanging down.
- `back`, `inner`, `tip`: tints. `full: 1` for ears that are not hollow, `fluff: 1` for fluff inside.
- `null` for none.

`tail`:

- `long`: length of each of its six bones. 0.05 is a stub, 0.165 a cat, 0.23 a squirrel.
- `thick`: at its root, in the middle, at its tip. `[0.08, 0.2, 0.075]` is a fox.
- `pose`: which way it leaves the body (0 back, 1.57 to its side), how far up, and how much both change towards the tip.
- `paint`: bands along it, `[2, "y", 0.66, 9, 0.02]` for a light tip. Tail rings are several of those.

## Extra pieces

`add.more` holds things that are modelled apart, for finer edges:

```json
{ "bone": "head", "step": 0.016, "blobs": [["e", 0, 0.62, 0, 0.3, 0.1, 0.3, 0.02, 4, 0]] }
```

`bone` is `head`, `chest`, `neck`, `trunk` (hangs from the face and swings) or `wing` (small flapping wings, given as the right one, from its shoulder outwards). `step` is how fine it is: 0.014 for small things, 0.022 for large ones. `chest` is measured from the hips, like the torso.

## Recipes

```jsonc
// a longer muzzle, and a flat wide one
["e", 0, -0.29, 0.44, 0.15, 0.12, 0.22, 0.07]        ["e", 0, -0.2, 0.36, 0.37, 0.3, 0.38, 0.14]
// fluffy cheeks, as the fox has them
["S", 0.56, -0.14, 0.12, 0.84, -0.2, 0.06, 0.16, 0.012, 0.1]
// one horn; two small ones; antlers: see `show deer more`
["s", 0, 0.42, 0.3, 0, 0.98, 0.48, 0.075, 0.012, 0.02, 4, 0]
["S", 0.25, 0.46, 0.06, 0.37, 0.7, 0.1, 0.085, 0.028, 0.02, 4, 0]
// tuft on the crown, and a beard
["s", 0, 0.5, 0.06, 0.05, 0.68, 0.14, 0.09, 0.03, 0.08]        ["s", 0, -0.46, 0.42, 0, -0.7, 0.44, 0.08, 0.015, 0.05, 2, 0.05]
// paint: patches round the eyes, a mask, a light belly, socks
[1, "B", 0.335, -0.105, 0.5, 0.235, 0.25, 0.5, 0.07]        [1, "B", 0.36, -0.1, 0.45, 0.29, 0.185, 0.6, 0.1]
[2, "b", 0, 0.06, 0.32, 0.25, 0.31, 0.26, 0.08]              [2, "y", -2, -0.32, 0.02]
// paint: a stripe from the brow over the head, and stripes on the cheeks
[1, "c", 0, 0.72, 0, 3.2, 0.05, 0.05]        [1, "S", -0.26, 0.01, 0.16, -0.01, 0.045, 0.006, 0.025, 0.42]
```

## Birds

Start from a bird. Its head is a little smaller (sides at x ±0.57, face at z 0.53), its eyes sit at y 0, and it has no nose or ears. `torso` is measured from its hips and reaches from y -0.5 to 0.6.

In `bird` you will mostly change:

- `beak`: `top` and `low` are shapes on the head with tint 5, starting inside it at about z 0.5. `hinge` is where they turn, a little behind and between them. `gape` is how far it opens. Give all four together.
- `wing`: `size`, `wide`, `tints` (long feathers, those behind the arm, short ones, the arm) and `tip`.
- `crest`: shapes on the crown, measured from `crestAt`. `null` for none.
- `gait`: `walk` stays on the ground, `fly` does both, `hover` hardly lands.
- `tail.feathers`: one entry for each feather. Copy those from `show` and change `long`, `wide` and `tint`.

`bird`'s own fields are laid over one by one, but `beak`, `wing` and `tail` each as a whole.

## Bugs and sea creatures

Start from the nearest one and change `coat`, `face`, `paint`, `head` and `torso` first. That goes a long way: a bumblebee from `bee`, a clownfish from `fish`, an orca from `whale`.

Feelers, wings, fins, claws and tentacles are `critter.limbs`. The list is replaced as a whole, so copy it from `show <id> critter` and change what you need. For some of them (whale, fish, octopus, crab) the head is the whole body, and `torso` is empty.
