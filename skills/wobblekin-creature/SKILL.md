---
name: wobblekin-creature
description: Make a new live 3D creature for a website from a description, such as a corgi, a unicorn, an axolotl or a company mascot. It is furry, walks, waves, sleeps, looks at the pointer and answers a click, or runs after the mouse over the whole page. Writes one React, Vue or HTML file with no model file and nothing to install. Use when asked for an animated animal, pet, mascot, companion or cursor follower on a web page.
license: MIT
---

# Make a creature

You describe a creature as a short JSON file. The tool in this folder builds its body, bones, fur and movements, takes pictures of it, and writes the component.

Run everything as `node <this folder>/scripts/creature.mjs`. It needs Node 18 or newer and no packages. The pictures need Chrome or Chromium.

## Steps

1. **Pick a base.** `creature.mjs list` names 80 creatures. Take the one whose *body* is most like yours, not the one with the nearest name: a corgi starts from `fox` (pointed ears, long muzzle), a unicorn from `horse`, a puffin from `penguin`, an axolotl from `frog`. If the creature itself is in the list, start from it and change what the person asked for.
2. **Look at the base.** `creature.mjs show fox` prints all of its numbers, `show fox head face` only some. Every number you write should be a small step from one that is there.
3. **Read [references/format.md](references/format.md).** It says where the parts are and what the numbers mean. Do not guess them.
4. **Write the JSON**, only with what differs from the base:

   ```json
   {
     "name": "Unicorn",
     "base": "horse",
     "coat": { "coat": "#fbf6ff", "stripe": "#f08cc8", "light": "#ffffff", "extra": "#ffc94d", "iris": "#7a5cd6" },
     "paint": { "head": [], "torso": [], "arm": [], "leg": [] },
     "add": { "head": [["s", 0, 0.42, 0.3, 0, 0.98, 0.48, 0.075, 0.012, 0.02, 4, 0]] }
   }
   ```

   Keep it in the project, beside the component or in a `creatures/` folder, so that it can be changed later.
5. **Take pictures and look at them.** `creature.mjs preview unicorn.json` writes `unicorn.png`: the front, the face, half turned, side, back, moving, waving, cuddling and asleep. Open the image. A creature that passes the check can still look wrong.
6. **Mend it and repeat** until every point below is true. Two to four rounds are normal. Change one or two things at a time.
7. **Export it** (see below), put it on the page, and look at it there.

## What to look for in the pictures

- **Can you tell what it is from the front, in small?** If not, push the two or three things that make this animal itself: the shape of its ears, its muzzle or beak, its markings, its tail. Those matter more than detail.
- **Face:** both eyes whole, clear of the muzzle and of each other. Nose and mouth on the muzzle, not beside it. Dark eyes on a dark coat need a lighter patch around them, or `"ring": 1`.
- **Side and back:** nothing floats, nothing pokes through, the tail starts at the body. Horns, ears and hats stay on when it cuddles and sleeps.
- **Colours:** three or four that belong together. The belly and the muzzle are lighter than the coat. Markings are dark enough to be seen.
- **Asleep and walking:** anything you added on the chest or the head does not cover its face.

## Export

```bash
node <this folder>/scripts/creature.mjs export unicorn.json --format react --out src/components/Unicorn.tsx
```

| Wanted | Options |
|---|---|
| Stays in its place, looks at the pointer, answers a click | `--width 16rem` |
| Runs after the mouse over the whole page | `--follow --size 96` |
| Another framework | `--format vue` or `--format html` |
| Another material | `--look clay`, `comic`, `toy`, `plush`, `balloon`, `paper`, `brick` or `sketch` |

- The file is about 180 KB (70 KB compressed), because the 3D engine is inside. Load it lazily when it is below the fold. Do not reformat or lint it, and do not edit the engine: change the JSON and export again.
- **React:** it is a client component. `<Unicorn style={{ maxWidth: 120 }} />` takes the props of a canvas. Give it room: at 64px wide or less, use a simple coat without fine markings.
- **Following the mouse:** render it once, at the end of the page. It brings its own canvas, never blocks a click, and stays away for people who asked for less motion.
- It has no background, so it stands on whatever is behind it.

## Show it to others

Wobblekin has [a page with the creatures people made](https://wobblekin.hritikkumar.me/community/), each with the name of its maker. When the person is happy with theirs, tell them about it **once**, and leave it at that if they do not want to. If they do:

```bash
node <this folder>/scripts/creature.mjs share unicorn.json --by <their name on GitHub> --about "A small unicorn with a golden horn"
```

This checks it once more and opens a form on GitHub with the file in it. The person presses the buttons there, which makes a pull request. Ask for their GitHub name, do not guess it, and never send it in for them. Tell them that the file and their name become public, under the MIT licence.

## If something fails

- `error` lines from `check`, `preview` and `export` say which field is wrong and how to mend it. Nothing is written until they are gone.
- **No Chrome:** set `CHROME` to the path of any Chromium, or use `preview --live`, which also writes an HTML page, and ask the person to open it. Say that you have not seen the creature yourself.
- **It does not look right after four rounds:** try another base. That helps more often than more numbers.

## What it cannot do

Every creature is round, big-headed and friendly. It cannot be a person, a realistic animal, a vehicle or a thing. Do not copy characters that belong to somebody else, such as those from films and games: make an animal of its own instead, and say so.

More examples to read: `examples/corgi.json`, `examples/puffin.json` (a new beak and a bird that flies), `examples/axolotl.json` (gills, a new tail and smooth skin).

The creatures come from [Wobblekin](https://wobblekin.hritikkumar.me), MIT licence.
