# Wobblekin

Free live 3D creatures for your website: 87 animals, birds, bugs, sea creatures and beasts that play, look at the pointer and answer a click. The small ones even run after the mouse. Copy the code as React, HTML or Vue, there is nothing to install.

**[wobblekin.hritikkumar.me](https://wobblekin.hritikkumar.me)**: [play with the creatures](https://wobblekin.hritikkumar.me/creatures.html), or see all [animals](https://wobblekin.hritikkumar.me/3d-creatures/animals/), [birds](https://wobblekin.hritikkumar.me/3d-creatures/birds/), [bugs](https://wobblekin.hritikkumar.me/3d-creatures/bugs/) and [sea creatures](https://wobblekin.hritikkumar.me/3d-creatures/sea-creatures/)

[![A cat, an octopus, a hummingbird, a red panda, a penguin and a fox in 3D](public/shots/home.jpg)](https://wobblekin.hritikkumar.me/creatures.html)

## Creatures

- **After the mouse:** any drawing in 3D can leave its place and run after the pointer over the whole page. It walks, hops, flies or drives and stops beside the pointer. Click and it strikes with a paw, the left button for one and the right for the other; click far away and it pounces; keep clicking and it loses its temper. Stroke it and it cuddles, hold the button and it hugs the pointer. Left alone it grooms, yawns, waves, dances or rolls on its back. It tumbles when you scroll, gets dizzy when you shake the mouse, sits down and falls asleep. Open one in the [creature editor](https://wobblekin.hritikkumar.me/creatures.html) and choose "Follows the mouse". It never blocks a click, and stays away for people who ask their device for less motion.
- **Animals in 3D:** all 39 have a real body: a skeleton, soft paws or hooves, glossy eyes, and fur, wool, quills or smooth skin. They sit, walk and run on four legs, pounce, hug, stretch and curl up, and their faces can be happy, curious, surprised, sad, cross or asleep. The same body is drawn in all nine 3D styles. It is code too, with no model file. Fluffy is made for them; other drawings are shown as toys in that style.
- **Birds in 3D:** all 17 have wings with an upper arm, a forearm, a hand and a bone for every feather, so a wing folds along the body and fans out in the air. They crouch, take off, fly, glide, hover on the spot and land in a puff of dust, sit on a branch and hold a star. The hummingbird hardly ever lands; penguin, ostrich, chick, rooster and peacock stay on the ground.
- **Bugs in 3D:** bee, butterfly, ladybug, caterpillar, spider, dragonfly, firefly and beetle. Their wings are clear with fine veins, and a ladybug or a beetle opens its shell before it takes off. They have feelers that listen, legs that find the ground, and a flower to hold; the firefly glows. They can wink too, like all animals and birds.
- **Sea creatures in 3D:** octopus, whale, little fish, jellyfish, crab, narwhal, shark, seahorse, pufferfish, dolphin, squid, seashell, seal, coral, anglerfish and starfish. Most of them float, swim after the pointer with a tail that drives them, and bring a few bubbles along. A whale spouts water, a pufferfish blows itself up, a crab snaps its claws, and the anglerfish has a light of its own.
- **Large creatures, with a scene:** a phoenix, a long-tailed bird, a dragon, a goldfish, a snake, a lion and a tiger, each with bones, fur, feathers or scales, three coats and something to do when clicked. Copy as HTML, React or Vue, with the scene behind them or without.
- **Nine 3D styles:** Fluffy, and eight more that every drawing in the library also comes in: clay, comic, toy, plush, balloon, paper, voxel and sketch. They have a front, a back and two sides, turn towards the pointer, spin when dragged, purr when stroked and answer a click with a paw, a kiss or a dance. Copy as HTML, React or Vue.

## Make your own with a coding agent

Not in the list? Ask Claude Code, Codex, Cursor or another coding agent for it. The skill in this repository teaches it to make a new creature in the same style, with fur, bones and all the movements:

```sh
npx skills add wobblekin/wobblekin --skill wobblekin-creature
```

> Make me a sleepy snow leopard with a red scarf that follows the mouse

[![A snow leopard, a unicorn, a corgi, an axolotl and a puffin, each made from one short JSON file](docs/skill.jpg)](skills/wobblekin-creature)

The agent writes a short JSON file, takes pictures of the creature from all sides, mends what looks wrong and exports one React, Vue or HTML file. It works without an agent too: see [the examples](skills/wobblekin-creature/examples) and [how a creature is written](skills/wobblekin-creature/references/format.md).

**Show it to everybody.** Tell your agent "share it on Wobblekin", or put its JSON file into [`community/`](community) yourself. It joins the others on [the community page](https://wobblekin.hritikkumar.me/community/), with your name.

## Also in the library

Wobblekin began as a component library, and all of it is still here: [page sections](https://wobblekin.hritikkumar.me/components/) for your creatures to live on, and [drawings](https://wobblekin.hritikkumar.me/illustrations/) to go with them.

[![Six sections from the Wobblekin component library](public/shots/components.jpg)](https://wobblekin.hritikkumar.me/components/)

Looking for something in particular? [Hero sections](https://wobblekin.hritikkumar.me/components/hero-sections/), [navbars](https://wobblekin.hritikkumar.me/components/navbars/), [feature sections](https://wobblekin.hritikkumar.me/components/feature-sections/), [pricing](https://wobblekin.hritikkumar.me/components/pricing-sections/), [FAQ](https://wobblekin.hritikkumar.me/components/faq-sections/), [calls to action](https://wobblekin.hritikkumar.me/components/call-to-action-sections/), [login and sign-up](https://wobblekin.hritikkumar.me/components/login-and-sign-up-pages/), [404 pages](https://wobblekin.hritikkumar.me/components/404-pages/), [empty states](https://wobblekin.hritikkumar.me/components/empty-states/), [footers](https://wobblekin.hritikkumar.me/components/footers/).

- **Premium sections:** 19 sections, most of them one real object that you can use, drawn in code: a leather wallet you pull cards out of, a tape machine with three keys, a control room with an alarm button, a patch bay, a departure board, a filing cabinet, airmail letters with the customer on the stamp, an oak time clock you sign in with, and a shop awning that rolls down as the menu. Next to them stand a banknote with a live lion, pricing printed on three notes, a watch movement with real gear ratios, a device that comes apart in layers, a phoenix printed in two inks, a goldfish that swims through the title and drawn landscapes with depth on scroll. Four have a live creature in them. Every one takes any palette, and everything you can press works without a script.
- **Playful sections:** 38 sections, each one a toy that works without a script: a toaster that pops its character out at noon, a pop-up book, a claw machine, bubble wrap over an empty list, a sign-up page that is coloured in as you fill it in, a theatre with a rope to pull and a cookie notice that gets eaten. There are heroes, headers, footers, calls to action, features, pricing, app screens and page moments, and you can swap the characters in all of them.
- **Page builder:** pick a header, hero, features, pricing or quotes, call to action and footer, and copy the whole page. Change the colours of any section or page, then copy as HTML or React.
- **Art:** 356 drawings in 20 types (animals, birds, food, monsters, people, places and more). Every one can be drawn in ten styles, from doodle and crayon to pixel, or made in eight materials: a sewn patch, an enamel pin, an iced biscuit, a painted tile, neon, a riso print, stained glass and cross-stitch. Copy as SVG, React, Vue or CSS.
- **Wide scenes:** 43 large drawings (14 heroes, 14 sections, 15 footers) made for heroes, page sections and footers. Their background is empty and the ground runs off both sides, so they fill the full width on any colour.
- **On a page:** every drawing can be seen in place as a hero, section, banner, footer, 404 page, sign-up page, empty screen, launch page or notice, and that section copied.
- **Motion:** every drawing moves. Tails wag, wings beat, wheels turn, eyes blink. It is CSS inside the SVG, needs no script, and stops for people who ask their device for less motion. Pick another motion, or a still picture, before you copy.

## Run it

    npm install
    npm run dev      # the website
    npm test
    npm run typecheck
    npm run build    # static site in dist/
    npm run export   # every drawing in svg/, every section in sections/
    npm run skill    # the engine inside skills/wobblekin-creature, after a change to src/lib
    npm run shots    # the pictures in public/shots/, with Chrome: add ids to take only those, or `stills` for the small creatures

Sections are plain HTML and nested CSS, scoped to one class, with no scripts. The hero with the dragon is the exception: its engine (81 KB) travels with the copy. `build(id, { motion: false })` leaves the animation out. Their typefaces load from Google Fonts. Company names and prices in them are made up: replace them with your own.

## Launch video

[![Watch the Wobblekin launch video](docs/launch.jpg)](docs/launch.mp4)

Click the picture to watch (86 seconds, with sound).

## How it works

It is strict TypeScript with no framework. React code is copied as TSX.

- `src/lib/art/`, `src/lib/characters.ts`: each drawing is one short function that places shapes and lines. `pen.ts` lists the instructions.
- `src/lib/art/heroes.ts`, `bands.ts`, `footers.ts`: the wide scenes, which stand other drawings on a 1200-wide artboard. `wide.ts` holds the pieces they share.
- `src/lib/styles.ts`: each art style turns those shapes into SVG, so every drawing comes in every style.
- `src/lib/motion.ts`: the motions, and which drawing uses which. `p.move('wag', x, y, () => ...)` in a drawing makes everything inside it one moving part that turns around x, y.
- `src/lib/crowd.ts`: the crowd of fluffy faces.
- `src/sections/`: each section is a palette, a cast and two functions, `css` and `html`.
- `src/sections/fine/`: the premium sections. `parts.ts` holds their shared type scale, button, icons and brushed metal. `engrave.ts` cuts the rosettes and borders of the banknotes, `portraits.ts` holds engraved frames of the creatures and `globe.ts` the coastlines on the radar. Leather, oak and paper are SVG noise filters, so no section needs an image file.
- `src/sections/toys/`: the playful sections, one object to a file. They run on hidden radio buttons and checkboxes, `:has()` and keyframes, and any drawing in any style can be cast in them. `parts.ts` holds what several of them share, such as the spring.
- `src/lib/solid/`: drawings in 3D. `swell.ts` gives an outline a round body, `stance.ts` finds the legs and the muzzle, `rig.ts` reads a skeleton from the forms (neck, ears, shoulders, elbows, legs, tail), `limbs.ts` models arms, paws and hooves, `acts.ts` holds everything it can do with them, `model.ts` stacks the bodies in the order they were drawn and gives a drawing from the side its second half (`SIDES` in `index.ts` says which way each one looks), `instinct.ts` decides what a drawing that follows the pointer does next and `chase.ts` puts it on the page, `looks.ts` holds the eight styles and `stage.ts` draws them all with one hidden WebGL canvas.
- `src/lib/pets/`: the small creatures in 3D. `kinds.ts` and `birds.ts` describe each one in a few lines, `bird.ts` grows wings, feathers and beaks, `soar.ts` lets them fly, `critter.ts` and `crawl.ts` do the same for bugs (`bugs.ts`) and sea creatures (`sea.ts`) with any number of limbs, `body.ts` builds a body from such a description, `clay.ts` melts simple shapes together and finds their skin, or stacks them out of bricks, `pose.ts` turns a mood into a stance and a face and lets the legs reach for the ground, `glsl.ts` grows the fur and paints the face, and `groom.ts` draws it. On the site `src/site/modeller.ts` builds the bodies on other threads.
- `src/lib/beasts/`: the large creatures. `sculpt.ts` holds the modelling tools (clay, tubes, feathers, fins), `kinds/` the seven animals, `theatre.ts` the bones, light, fire and glow. There are no model files: each animal is code, built in small steps between frames so that the page keeps answering.
- `src/lib/moving.ts` and `scripts/engine.ts`: the code that is copied for anything 3D, with its engine (about 80 KB for a drawing, 175 KB for an animal, a bird, a bug or a sea creature, 65 to 80 KB for a creature) inside.
- `src/lib/skill/`: a new creature from a page of JSON. `make.ts` lays it over one from the library and checks that it holds together, `studio.ts` photographs it from all sides. `scripts/skill.ts` builds both into `skills/wobblekin-creature/`, which has to run on its own wherever it is copied to.
- `community/`: creatures that people sent in, one JSON file each. `test/community.test.ts` checks them, and the page is made from them: nothing else has to change.
- `src/site/`: the website. `index.html`, `creatures.html`, `art.html` and `sections.html` are its four pages. `cast.ts` fills both the creatures and the drawings, and `creatures.ts` says which types of drawing count as creatures. `life.ts` holds what responds to the visitor: eyes that follow the pointer, figures to poke, and the pause button. `style.css` holds the shell that the three component pages share: a list on the left, a canvas, and a dock with copy, code and options. `find.ts` is the search box (Ctrl K) on every page.
- `scripts/pages/`: the pages for visitors from search, one for every large creature, group of small creatures, section, kind of section and type of drawing, written as finished HTML at build time together with the site map, `robots.txt`, `llms.txt` and the 404 page. `words.ts` holds what they say: a new section, type or large creature needs an entry there and a picture from `npm run shots`, and `npm test` says so when one is missing.

```ts
import { draw } from './src/lib/index.ts';
import { build, toHtml, toReact } from './src/sections/index.ts';

draw('fox', { style: 'crayon', seed: 7, colors: { '#ff9a45': '#22aa66' } });
draw('fox', { motion: 'hop' }); // or false for a still picture
toReact(build('hero-ride', { cast: ['cyclist', 'fox'], style: 'pencil', palette: { accent: '#e0246f' } }));
```

```ts
import { chase, mount, solidArt } from './src/lib/solid/index.ts';
import { BEASTS, stage } from './src/lib/beasts/index.ts';

mount(canvas, { art: solidArt('fox'), look: 'clay' }); // give each canvas a size in CSS
stage(canvas, { backdrop: false })?.show(BEASTS[0]);

const it = chase({ art: solidArt('fox'), look: 'toy', size: 96 }); // runs after the pointer, until it.stop()
it.play('hug'); // or swat, fury, pounce, cuddle, kiss, wave, groom: see PLAYS
```

The idea of a figure that chases the pointer, and its manners, come from [Meow Cursor](https://github.com/ang09356684/meow-cursor) by Angus (MIT). The code here is its own.

Add `print: 'lines'` to cut a creature in engraved lines, or `print: 'dots'` to print it in two inks. The inks are the canvas's own CSS `color` and `caret-color`, so they follow your theme.

## Add a section

```ts
add({
  id: 'cta-hello', kind: 'Calls to action', name: 'Hello', tags: 'simple',
  palette: { bg: '#ffffff', ink: '#17131f', accent: '#ff4f97', soft: '#ffffff' },
  style: 'doodle', cast: ['fox'], height: 500,
  css: () => `
    padding: 4rem; text-align: center;
    h2 { font-size: 4rem; }`,
  html: ({ art }) => `
    <section class="wk-cta-hello"><h2>Hello</h2>${art(0)}</section>`,
});
```
