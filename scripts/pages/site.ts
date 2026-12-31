// The pages for visitors from search: finished HTML with an address of its own for every large creature, every group of small ones,
// every section, every kind of section and every type of drawing, plus the site map. vite.config.ts writes them to dist/ and serves the same ones while developing.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { BEASTS } from '../../src/lib/beasts/index.ts';
import type { Beast } from '../../src/lib/beasts/index.ts';
import { STYLES, characters, draw } from '../../src/lib/index.ts';
import type { StyleId } from '../../src/lib/index.ts';
import { MOVING, moving } from '../../src/lib/moving.ts';
import type { MovingFormat } from '../../src/lib/moving.ts';
import { build, componentOf, sections, toHtml, toReact } from '../../src/sections/index.ts';
import type { Section } from '../../src/sections/index.ts';
import { artOf, library, make, stands } from '../../src/lib/skill/make.ts';
import type { Spec } from '../../src/lib/skill/make.ts';
import { pack, solidArt } from '../../src/lib/solid/index.ts';
import { paintCode } from '../../src/site/code.ts';
import { HERDS, herdLink, herdStill, isHerd } from '../../src/site/creatures.ts';
import { FRIENDS, TILES } from '../../src/site/tiles.ts';
import { tint } from '../../src/site/tints.ts';
import { CATEGORIES, CREATURES, DRAWINGS, HERD_WORDS, SECTIONS } from './words.ts';
import type { Category } from './words.ts';

export const ORIGIN = 'https://wobblekin.hritikkumar.me';
const REPO = 'https://github.com/Hritik-Kumar-dev/wobblekin';
const LICENSE = `${REPO}/blob/main/LICENSE`;
/** What the drawings on these pages are drawn in. */
const STYLE: StyleId = 'sticker';

export interface Page {
  path: string; title: string; description: string;
  /** For link previews, 1200 by 630. */
  image: string; imageAlt: string;
  body: string;
  data: object[];
  /** Pictures on the page that belong in the site map. */
  pictures: string[];
}
export interface Site {
  pages: Page[];
  /** Pages of their own that hold one section and nothing else, by path. */
  previews: Map<string, { title: string; body: string; back: string }>;
  /** Everything else, by path. */
  files: Map<string, string>;
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const count = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
const kb = (n: number) => `${Math.max(1, Math.round(n / 1024))} KB`;
/** As many whole sentences as fit, and at least one. */
const upTo = (text: string, room: number) => text.split(/(?<=\.) /).reduce((all, next) => (all.length + next.length < room ? `${all} ${next}` : all));
const zipped = (s: string) => kb(gzipSync(s).length);

// ── Addresses ──
export const sectionPath = (id: string) => `/components/${SECTIONS[id][0]}/`;
export const categoryPath = (c: Category) => `/components/${c.slug}/`;
export const typePath = (type: string) => `/illustrations/${DRAWINGS[type][0]}/`;
export const creaturePath = (id: string) => `/3d-creatures/${id}/`;
type Herd = (typeof HERDS)[number];
export const herdPath = (herd: Herd) => `/3d-creatures/${HERD_WORDS[herd][0]}/`;
const inHerd = (herd: Herd) => characters.filter((c) => c.group === herd);
const herdShot = (herd: Herd) => `herd-${HERD_WORDS[herd][0]}`;
/** The small creatures and the large ones. */
const ALIVE = characters.filter((c) => isHerd(c.group)).length + BEASTS.length;
export const COMMUNITY = '/community/';
const shot = (id: string) => `/shots/${id}.jpg`;
/** The creatures that people sent in, and those that came with the skill. A file with a mistake in it is left out here: test/community.test.ts names it. */
export function guests() {
  const from = (folder: string) => {
    const at = new URL(`../../${folder}/`, import.meta.url);
    return readdirSync(at).filter((f) => f.endsWith('.json')).sort().map((f) => JSON.parse(readFileSync(new URL(f, at), 'utf8')) as Spec);
  };
  const herds = Object.fromEntries(library().map((c) => [c.id, HERDS[['animals', 'birds', 'bugs', 'sea'].indexOf(c.group)]]));
  return [...from('community'), ...from('skills/wobblekin-creature/examples')].flatMap((spec) => {
    const { id, kind } = make(spec);
    return kind ? [{ id, name: spec.name, by: spec.by, about: spec.about ?? '', base: spec.base, ground: tint(herds[spec.base]), options: JSON.stringify({ look: 'fluffy', shadow: stands(kind), art: artOf(kind) }) }] : [];
  });
}
/** The window each picture was taken in: scripts/shots.ts writes the list. */
const SIZES = new URL('../../public/shots/sizes.json', import.meta.url);
export const sizes = (): Record<string, [width: number, height: number]> => (existsSync(SIZES) ? JSON.parse(readFileSync(SIZES, 'utf8')) : {});

// ── Parts of a page ──
const picture = (id: string, alt: string, eager = false) =>
  `<img src="/shots/${id}-800.webp" srcset="/shots/${id}-800.webp 800w, ${shot(id)} 1200w" sizes="(min-width: 78rem) 24rem, (min-width: 48rem) 45vw, 92vw" width="1200" height="630" alt="${esc(alt)}"${eager ? '' : ' loading="lazy"'} decoding="async">`;
const card = (href: string, id: string, name: string, text: string, eager = false) => `<li><a href="${href}">${picture(id, name, eager)}<b>${esc(name)}</b><span>${esc(text)}</span></a></li>`;
const cards = (items: string[]) => `<ul class="cards">\n${items.join('\n')}\n</ul>`;
const crumbs = (trail: [name: string, path: string][]) => ({
  html: `<nav class="crumbs" aria-label="Breadcrumb">${trail.map(([name, path], i) => (i === trail.length - 1 ? `<span aria-current="page">${esc(name)}</span>` : `<span><a href="${path}">${esc(name)}</a></span>`)).join('')}</nav>`,
  data: { '@type': 'BreadcrumbList', itemListElement: trail.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: ORIGIN + path })) },
});
const facts = (rows: [name: string, html: string][]) => `<dl class="facts">${rows.map(([name, html]) => `<div><dt>${name}</dt><dd>${html}</dd></div>`).join('')}</dl>`;
const ways = (links: [name: string, path: string][]) => `<ul class="ways">${links.map(([name, path]) => `<li><a href="${path}">${esc(name)}</a></li>`).join('')}</ul>`;
const LINES = 60;
/** The start of the code, with very long lines cut: the copy button fetches the file. */
function start(code: string) {
  const lines = code.split('\n');
  return { html: paintCode(lines.slice(0, LINES).map((l) => (l.length > 180 ? `${l.slice(0, 179)}…` : l)).join('\n')), lines: lines.length };
}
interface Code { format: string; file: string; text: string; shown: string }
function codes(list: Code[]) {
  return `<div class="codes">
<div class="codes-top"><div class="seg" role="group" aria-label="Code format">${list.map((c, i) => `<button type="button" data-format="${c.format}" data-file="${c.file}" aria-pressed="${!i}">${c.format}</button>`).join('')}</div><button type="button" class="btn dark" data-copy>Copy the code</button></div>
${list.map((c, i) => {
    const { html, lines } = start(c.shown);
    return `<div data-part="${c.format}"${i ? ' hidden' : ''}><pre tabindex="0" aria-label="${c.format} code"><code>${html}</code></pre><p>${lines > LINES ? `The first ${LINES} of ${lines} lines. ` : ''}The button copies all of it, ${kb(c.text.length)}, or <a href="${c.file}" download>download the file</a>.</p></div>`;
  }).join('\n')}
</div>`;
}
const live = (id: string, name: string, alt: string, size = sizes()[id] ?? [1440, 756]) =>
  `<div class="shot" data-live="/preview/${id}.html" data-size="${size.join('x')}" data-name="${esc(name)}"><img src="${shot(id)}" width="1200" height="630" alt="${esc(alt)}" fetchpriority="high"></div>`;

/** Links to every group of pages: the end of each page, and of the home page. */
export function directory() {
  const list = (title: string, path: string, links: [name: string, path: string][]) => `<nav aria-label="${title}"${links.length > 12 ? ' class="long-list"' : ''}><h2><a href="${path}">${title}</a></h2><ul>${links.map(([name, to]) => `<li><a href="${to}">${esc(name)}</a></li>`).join('')}</ul></nav>`;
  return `<footer class="directory"><div>
${list('3D creatures', '/3d-creatures/', [...HERDS.map((h): [string, string] => [HERD_WORDS[h][1], herdPath(h)]), ...BEASTS.map((b): [string, string] => [b.name, creaturePath(b.id)]), ['Made by the community', COMMUNITY]])}
${list('Illustrations', '/illustrations/', Object.keys(DRAWINGS).map((t) => [DRAWINGS[t][1], typePath(t)]))}
${list('Components', '/components/', CATEGORIES.map((c) => [c.name, categoryPath(c)]))}
<nav aria-label="Wobblekin"><h2><a href="/">Wobblekin</a></h2><ul><li><a href="/creatures.html">Creature editor</a></li><li><a href="/art.html">Drawing editor</a></li><li><a href="/sections.html">Component editor</a></li><li><a href="${REPO}">GitHub</a></li><li><a href="${LICENSE}">MIT licence</a></li></ul></nav>
</div></footer>`;
}

/** The creatures at the top of the home page. They are links with their picture and their place from the start, so nothing moves when they come to life. */
const wall = () => FRIENDS.map((f, i) => {
  const eager = i < 5 ? '' : ' loading="lazy"';
  if ('large' in f) return `<a class="tile large" href="${creaturePath(f.large)}"><span><img src="/creatures/${f.large}.webp" alt=""${eager}></span><b class="sr">${esc(CREATURES[f.large][0])}</b></a>`;
  const c = typeOf(f.small);
  return `<a class="tile small" href="/${herdLink(c.id)}" style="background:${tint(c.group)}"><img src="/${herdStill(c.id)}" width="480" height="480" alt=""${eager}><b class="sr">${esc(c.name)}, live in 3D</b></a>`;
}).join('\n');
/** A few of the sections and drawings, further down. src/site/rest.ts brings them to life. */
const rest = () => TILES.map((t) => {
  const [href, name, ground] = 'section' in t ? [sectionPath(t.section), SECTIONS[t.section][1], ` style="background:${sections.find((s) => s.id === t.section)!.palette.bg}"`] : ['/illustrations/', 'Free animated SVG illustrations', ''];
  return `<a class="tile" href="${href}"><span${ground}></span><b class="sr">${esc(name)}</b></a>`;
}).join('\n');
/** What the library is, for people and for search: the home page, under the creatures. */
const inside = () => `<section class="inside" aria-label="About the creatures">
<div><h2>${ALIVE - BEASTS.length} small creatures</h2><p>${HERDS.map((h) => `${inHerd(h).length} <a href="${herdPath(h)}">${HERD_WORDS[h][1].toLowerCase()}</a>`).join(', ').replace(/, (?=[^,]*$)/, ' and ')}. Stroke them, spin them, ask for a hug or a dance, and choose one of nine 3D styles.</p></div>
<div><h2>${BEASTS.length} large ones, with a scene</h2><p>A <a href="${creaturePath('dragon')}">dragon</a>, a <a href="${creaturePath('phoenix')}">phoenix</a>, a <a href="${creaturePath('lion')}">lion</a>, a <a href="${creaturePath('tiger')}">tiger</a> and others for the top of a page. Each has three coats and something to do when you click.</p></div>
<div><h2>One file, nothing to install</h2><p>The body and the engine are in the code you copy. There is no 3D library and no model to host, and everything is free under the <a href="${LICENSE}">MIT licence</a>.</p></div>
</section>
<section class="rest" aria-labelledby="rest-name">
<h2 id="rest-name">Also in Wobblekin</h2>
<p>Pages for your creatures to live on, and pictures to go with them.</p>
<div class="wall" id="rest">
${rest()}
</div>
<div class="inside">
<div><h2>${sections.length} page sections</h2><p>Heroes, navbars, pricing, FAQ, login pages, footers and 404 pages, each with something to press, pull or peel. They work with or without Tailwind.</p><a href="/components/">See all components</a></div>
<div><h2>${characters.length} animated SVG drawings</h2><p>Animals, food, people, plants and things, drawn by code. The same drawing comes in ${Object.keys(STYLES).length} drawn styles, so every picture on your site can match.</p><a href="/illustrations/">See all illustrations</a></div>
</div>
</section>`;

// ── Sections ──
const colours = ({ palette: p }: Section) => ([['Background', p.bg], ['Text', p.ink], ['Accent', p.accent], ['Second', p.soft]] as const).map(([name, hex]) => `<span class="swatch"><i style="background:${hex}"></i>${name} ${hex}</span>`).join(' ');
const typeOf = (id: string) => characters.find((c) => c.id === id)!;

function sectionPage(def: Section, engine: string, site: Site): Page {
  const [, title, is, does, suits] = SECTIONS[def.id];
  const path = sectionPath(def.id);
  const kind = CATEGORIES.find((c) => c.ids.includes(def.id))!;
  const built = build(def.id);
  const name = componentOf(def.id);
  const stand = engine && `/* the ${def.creature!.id} and its 3D engine, ${kb(engine.length)}, are in the copy */`;
  const [react, html] = [toReact(built, engine), toHtml(built, engine)];
  site.files.set(`/code/${name}.tsx`, react);
  site.files.set(`/code/${def.id}.html`, html);
  site.previews.set(`/preview/${def.id}.html`, { title, body: html.replace(/^<link rel="stylesheet"[^>]*>\n/, ''), back: def.palette.bg });
  const trail = crumbs([['Components', '/components/'], [kind.name, categoryPath(kind)], [title, path]]);
  const drawings = [...new Set(def.cast)].map(typeOf);
  const others = kind.ids.filter((id) => id !== def.id);
  const at = kind.ids.indexOf(def.id);
  const near = [...others.slice(at), ...others.slice(0, at)].slice(0, 3);
  return {
    path, title: `${title} for React and HTML`, description: `${is} Free to copy as React or HTML.`, image: shot(def.id), imageAlt: title, pictures: [shot(def.id)],
    data: [trail.data, {
      '@type': 'SoftwareSourceCode', name: title, description: `${is} ${does}`, url: ORIGIN + path, image: ORIGIN + shot(def.id), programmingLanguage: ['TypeScript', 'HTML', 'CSS'], runtimePlatform: 'React',
      codeRepository: REPO, license: LICENSE, isAccessibleForFree: true, keywords: def.tags.split(' ').join(', '), isPartOf: { '@id': `${ORIGIN}/#website` },
    }],
    body: `${trail.html}
<h1>${esc(title)}</h1>
<p class="lead">${esc(is)}</p>
${live(def.id, title, `${title}: ${is.charAt(0).toLowerCase()}${is.slice(1)}`)}
<div class="do"><a class="btn dark" href="#code">Get the code</a><a class="btn" href="/sections.html#${def.id}">Change colours and drawings</a><a class="btn" href="/preview/${def.id}.html">Open full screen</a></div>
<div class="about"><section><h2>What it does</h2><p>${esc(does)}</p></section><section><h2>Good for</h2><p>${esc(suits)}</p></section></div>
<h2 id="code">React and HTML code</h2>
<p>Copy the React component into a file called ${name}.tsx and place <code>&lt;${name} /&gt;</code> on your page. The HTML version goes straight into any page or site builder that takes custom code.</p>
${codes([{ format: 'React', file: `/code/${name}.tsx`, text: react, shown: engine ? toReact(built, stand) : react }, { format: 'HTML', file: `/code/${def.id}.html`, text: html, shown: engine ? toHtml(built, stand) : html }])}
<h2>Good to know</h2>
${facts([
    ['To install', 'Nothing. There is no package and no dependency.'],
    ['Script', engine ? `The creature runs on WebGL. Its engine, ${kb(engine.length)}, is part of the code you copy.` : 'None. It moves and reacts with HTML and CSS alone.'],
    ['Size', `${kb(html.length)} of HTML and CSS, ${zipped(html)} when zipped by a server`],
    ['Fonts', `${built.fonts.map((f) => f.family).join(' and ')}, from Google Fonts`],
    ['Colours', colours(def)],
    ...(drawings.length ? [['Drawings', drawings.map((c) => `<a href="${typePath(c.group)}#${c.id}">${esc(c.name)}</a>`).join(', ')] as [string, string]] : []),
    ['Motion', 'Stands still for people who ask their device for less motion'],
    ['Licence', `<a href="${LICENSE}">MIT</a>, free for personal and commercial work`],
  ])}
<h2>More ${esc(near.length ? kind.name.toLowerCase().replace('faq', 'FAQ') : 'components')}</h2>
${cards(near.map((id) => card(sectionPath(id), id, SECTIONS[id][1], SECTIONS[id][2])))}
${ways([[`All ${kind.name.toLowerCase().replace('faq', 'FAQ')}`, categoryPath(kind)], ['All components', '/components/']])}`,
  };
}

function categoryPage(c: Category): Page {
  const path = categoryPath(c);
  const trail = crumbs([['Components', '/components/'], [c.name, path]]);
  const title = /React/.test(c.title) ? c.title : `${c.title} for React and HTML`;
  return {
    path, title, description: `${upTo(c.words, 150)} Free React and HTML code.`, image: shot(c.ids[0]), imageAlt: SECTIONS[c.ids[0]][1], pictures: c.ids.map(shot),
    data: [trail.data, { '@type': 'CollectionPage', name: title, description: c.words, url: ORIGIN + path, isPartOf: { '@id': `${ORIGIN}/#website` } }],
    body: `${trail.html}
<h1>${esc(title)}</h1>
<p class="lead">${esc(c.words)}</p>
${cards(c.ids.map((id, i) => card(sectionPath(id), id, SECTIONS[id][1], SECTIONS[id][2], i < 3)))}
<h2>Before you pick one</h2>
<p>${esc(c.tip)}</p>
<h2>Other components</h2>
${ways([...CATEGORIES.filter((o) => o !== c).map((o) => [o.name, categoryPath(o)] as [string, string]), ['All components', '/components/']])}`,
  };
}

function componentsPage(): Page {
  const trail = crumbs([['Wobblekin', '/'], ['Components', '/components/']]);
  const title = 'Free React components and HTML sections to copy and paste';
  const words = `${sections.length} ready-made page sections for landing pages and apps, each with something in it that your visitors can use or play with. Copy the React component or the HTML, put your own words in, and it is yours.`;
  return {
    path: '/components/', title, description: `A free component library of ${sections.length} page sections: heroes, navbars, pricing, FAQ, login, footers and 404 pages. Copy the React or HTML code.`,
    image: '/shots/components.jpg', imageAlt: 'Six sections from the Wobblekin component library', pictures: sections.map((s) => shot(s.id)),
    data: [trail.data, { '@type': 'CollectionPage', name: title, description: words, url: `${ORIGIN}/components/`, isPartOf: { '@id': `${ORIGIN}/#website` } }],
    body: `${trail.html}
<h1>${title}</h1>
<p class="lead">${words}</p>
${ways(CATEGORIES.map((c) => [`${c.name} (${c.ids.length})`, `#${c.slug}`]))}
${CATEGORIES.map((c, n) => `<h2 id="${c.slug}"><a href="${categoryPath(c)}">${esc(c.name)}</a></h2>
<p>${esc(c.words)}</p>
${cards(c.ids.map((id, i) => card(sectionPath(id), id, SECTIONS[id][1], SECTIONS[id][2], !n && i < 3)))}`).join('\n')}
<h2>Questions</h2>
<div class="answers">
<div><h3>Is it really free?</h3><p>Yes. Everything is under the <a href="${LICENSE}">MIT licence</a>, for personal and commercial work, and there is no paid version.</p></div>
<div><h3>Do I have to install a package?</h3><p>No. You copy the source into your project and change it there. No section has a dependency, and all but four run without any JavaScript of their own.</p></div>
<div><h3>Does it work with Next.js, Vite or Astro?</h3><p>Yes. Each React component is one TypeScript file that needs only React. The HTML version works wherever you can paste HTML.</p></div>
<div><h3>Do I need Tailwind CSS?</h3><p>No. The styles are plain CSS under one class name per section, so they do not leak into the rest of your page.</p></div>
<div><h3>Can I change the colours?</h3><p>Yes. The <a href="/sections.html">component editor</a> changes the four colours of a section, swaps its drawings and turns the animation off before you copy.</p></div>
<div><h3>Can I copy a whole page?</h3><p>Yes. Pick a header, a hero, features, prices and a footer in the <a href="/sections.html">component editor</a> and copy them as one page.</p></div>
</div>`,
  };
}

// ── Drawings ──
const drawing = (c: (typeof characters)[number], group: string, i: number) => {
  const file = `/svg/${c.id}.svg`;
  return `<li id="${c.id}"><a href="/art.html?style=${STYLE}#${c.id}"><img src="${file}" width="${c.size}" height="${c.tall ?? c.size}" alt="${esc(`${c.name}, ${group}`)}"${i < 6 ? '' : ' loading="lazy"'} decoding="async"></a><div>${esc(c.name)}<a href="${file}" download="${c.id}.svg" aria-label="Download ${esc(c.name)} as SVG">SVG</a></div></li>`;
};
function typePage(type: string): Page {
  const [, name, title, words] = DRAWINGS[type];
  const path = typePath(type);
  const members = characters.filter((c) => c.group === type);
  const trail = crumbs([['Illustrations', '/illustrations/'], [name, path]]);
  const wide = members.every((c) => c.tall);
  return {
    path, title, description: `${words} Free SVG and React.`, image: shot(`type-${DRAWINGS[type][0]}`), imageAlt: `${name}: SVG drawings`, pictures: members.map((c) => `/svg/${c.id}.svg`),
    data: [trail.data, ...members.map((c) => ({
      '@type': 'ImageObject', name: `${c.name} illustration`, contentUrl: `${ORIGIN}/svg/${c.id}.svg`, encodingFormat: 'image/svg+xml', license: LICENSE, acquireLicensePage: ORIGIN + path, creditText: 'Wobblekin', creator: { '@type': 'Organization', name: 'Wobblekin', url: `${ORIGIN}/` }, copyrightNotice: 'Wobblekin, MIT licence',
    }))],
    body: `${trail.html}
<h1>${esc(title)}</h1>
<p class="lead">${esc(words)}</p>
<ul class="drawings${wide ? ' wide' : ''}">
${members.map((c, i) => drawing(c, wide ? 'wide illustration' : `${STYLES[STYLE].label.toLowerCase()} illustration`, i)).join('\n')}
</ul>
<h2>Use them in your project</h2>
<p>These are the ${STYLES[STYLE].label.toLowerCase()} versions. Press a drawing to open it in the <a href="/art.html?type=${encodeURIComponent(type)}">drawing editor</a>, where the same ${count(members.length, 'drawing')} also come in ${Object.keys(STYLES).length - 1} other drawn styles and eight 3D styles, with colours, line weight and movement you can change, as SVG, React, Vue or CSS.</p>
<p>The movement is CSS inside the file, so it plays in an ordinary image tag and stops for people who ask their device for less motion. All of it is free under the <a href="${LICENSE}">MIT licence</a>, for commercial work too.</p>
<h2>Other illustrations</h2>
${ways([...Object.keys(DRAWINGS).filter((t) => t !== type).map((t) => [DRAWINGS[t][1], typePath(t)] as [string, string]), ['All illustrations', '/illustrations/']])}`,
  };
}
function illustrationsPage(site: Site): Page {
  const trail = crumbs([['Wobblekin', '/'], ['Illustrations', '/illustrations/']]);
  const styles = Object.keys(STYLES) as StyleId[];
  for (const s of styles) site.files.set(`/svg/fox-${s}.svg`, draw('fox', { style: s }));
  const title = 'Free animated SVG illustrations';
  const words = `${characters.length} illustrations of animals, food, people, plants, places and things, drawn in code. Each one moves a little, comes in ${styles.length} drawn styles, and is free to copy as SVG, React or Vue.`;
  return {
    path: '/illustrations/', title: `${characters.length} free animated SVG illustrations`, description: words, image: shot('type-animals'), imageAlt: 'Animal illustrations', pictures: styles.map((s) => `/svg/fox-${s}.svg`),
    data: [trail.data, { '@type': 'CollectionPage', name: title, description: words, url: `${ORIGIN}/illustrations/`, isPartOf: { '@id': `${ORIGIN}/#website` } }],
    body: `${trail.html}
<h1>${title}</h1>
<p class="lead">${words}</p>
${cards(Object.keys(DRAWINGS).map((t, i) => card(typePath(t), `type-${DRAWINGS[t][0]}`, `${DRAWINGS[t][1]} (${characters.filter((c) => c.group === t).length})`, DRAWINGS[t][3], i < 3)))}
<h2>One fox, ${styles.length} styles</h2>
<p>Every drawing can be redrawn in every style, so all the pictures on your site match: pens and paint, pixels, and materials such as a sewn patch, an enamel pin, stained glass and an iced biscuit. There are eight 3D styles on top of these in the <a href="/art.html">drawing editor</a>.</p>
<ul class="drawings">
${styles.map((s) => `<li><a href="/art.html?style=${s}#fox"><img src="/svg/fox-${s}.svg" width="200" height="200" alt="Fox, ${STYLES[s].label.toLowerCase()} illustration" loading="lazy" decoding="async"></a><div>${STYLES[s].label}<a href="/svg/fox-${s}.svg" download="fox-${s}.svg" aria-label="Download the fox in ${STYLES[s].label} as SVG">SVG</a></div></li>`).join('\n')}
</ul>`,
  };
}

// ── Creatures ──
function creaturePage(b: Beast, engine: string, site: Site): Page {
  const [title, suits] = CREATURES[b.id];
  const path = creaturePath(b.id);
  const id = `creature-${b.id}`;
  const about = `${b.about} It looks at the pointer and turns when you drag it. Click, and it will ${b.act.toLowerCase()}.`;
  const code = (format: MovingFormat, text: string, options = '{}') => moving(format, { id: `${b.id}-3d`, name: b.name, ratio: 2 / 3, width: '100%', options, engine: text });
  const stand = `/* the ${b.name.toLowerCase()} and its engine, ${kb(engine.length)}, are in the copy */`;
  const ends: Record<MovingFormat, string> = { react: '.jsx', html: '.html', vue: '.vue' };
  const list = (['react', 'html', 'vue'] as const).map((f): Code => ({ format: MOVING[f], file: `/code/${b.id}-3d${ends[f]}`, text: code(f, engine), shown: code(f, stand) }));
  for (const c of list) site.files.set(c.file, c.text);
  site.previews.set(`/preview/${id}.html`, { title, body: `<style>canvas{height:100vh!important;aspect-ratio:auto!important}</style>${code('html', engine)}`, back: '#111' });
  const trail = crumbs([['3D creatures', '/3d-creatures/'], [b.name, path]]);
  return {
    path, title: `${title}, free WebGL animation`, description: `${b.about} Live WebGL, free as React, HTML or Vue.`, image: shot(id), imageAlt: `${b.name} in 3D`, pictures: [shot(id)],
    data: [trail.data, { '@type': 'SoftwareSourceCode', name: title, description: about, url: ORIGIN + path, image: ORIGIN + shot(id), programmingLanguage: ['JavaScript', 'GLSL'], codeRepository: REPO, license: LICENSE, isAccessibleForFree: true, isPartOf: { '@id': `${ORIGIN}/#website` } }],
    body: `${trail.html}
<h1>${esc(title)}</h1>
<p class="lead">${esc(about)}</p>
${live(id, b.name, `${b.name}, a live 3D creature in WebGL`)}
<div class="do"><a class="btn dark" href="#code">Get the code</a><a class="btn" href="/creatures.html#${b.id}">Try its other coats</a><a class="btn" href="/preview/${id}.html">Open full screen</a></div>
<div class="about"><section><h2>What it does</h2><p>It is drawn while you watch, not a video: it breathes, shifts its weight and keeps an eye on the pointer. It rests when it is out of view, so it does not slow the page down below it.</p></section><section><h2>Good for</h2><p>${esc(suits)}</p></section></div>
<h2 id="code">React, HTML and Vue code</h2>
<p>There is no 3D library to install and no model to host. The shapes, the ${b.id === 'goldfish' || b.id === 'snake' || b.id === 'dragon' ? 'scales' : b.id === 'lion' || b.id === 'tiger' ? 'fur' : 'feathers'} and the engine are in the code you copy.</p>
${codes(list)}
<h2>Options</h2>
<p>Pass these to <code>show(canvas, options)</code>, which is at the end of the code.</p>
${facts([
    ['coat', `The colouring, by number: ${b.coats.map((c, i) => `${i} for ${esc(c.name)}`).join(', ')}`],
    ['backdrop', 'Set it to false and the creature stands on your own page, without its scene'],
    ['drag', 'Set it to false to stop people from turning it'],
    ['follow', 'How far the head follows the pointer. 1 is normal, 0 looks ahead'],
    ['zoom', 'Come closer. 1 shows the whole creature'],
  ])}
<h2>Good to know</h2>
${facts([
    ['Size', `${kb(engine.length)} of script, ${zipped(engine)} when zipped by a server`],
    ['Needs', 'WebGL 2, which every current browser has'],
    ['Motion', 'Stands still for people who ask their device for less motion'],
    ['Licence', `<a href="${LICENSE}">MIT</a>, free for personal and commercial work`],
  ])}
<h2>The other creatures</h2>
${cards([...BEASTS.filter((o) => o !== b).map((o) => card(creaturePath(o.id), `creature-${o.id}`, o.name, o.about)), ...HERDS.map(herdCard)])}`,
  };
}
/** What show() is given for a small creature. */
const fluffy = (id: string) => `{ look: "fluffy", art: ${JSON.stringify(pack(solidArt(id)))} }`;
const fluffyCode = (format: MovingFormat, id: string, engine: string, options = fluffy(id)) => moving(format, { id: `${id}-fluffy`, name: typeOf(id).name, ratio: 1, width: '24rem', options, engine });
/** Several of them alive on one page, with one engine between them: the preview of a group, and what its picture is taken of. */
export function herdPreview(herd: Herd, engine: string) {
  const cast = HERD_WORDS[herd][5];
  return `<style>.herd{display:grid;grid-template-columns:repeat(${Math.ceil(cast.length / 2)},minmax(0,1fr));gap:1vw;padding:2vw 3vw}.herd canvas{display:block;width:100%;aspect-ratio:1}</style>
<div class="herd">${cast.map((id) => `<canvas role="img" aria-label="${esc(typeOf(id).name)}"></canvas>`).join('')}</div>
<script>
(() => {
${engine.trim().replaceAll('</script', '<\\/script')}
const cast = [${cast.map(fluffy).join(',\n')}];
document.querySelectorAll('.herd canvas').forEach((canvas, i) => Wobblekin.show(canvas, cast[i]));
})();
</script>`;
}
function herdPage(herd: Herd, engine: string, site: Site): Page {
  const [, name, title, words, does, [first]] = HERD_WORDS[herd];
  const path = herdPath(herd);
  const members = inHerd(herd);
  const lead = typeOf(first);
  const id = herdShot(herd);
  for (const c of members) site.files.set(`/code/${c.id}-fluffy.jsx`, fluffyCode('react', c.id, engine));
  const stand = `/* the 3D engine, ${kb(engine.length)}, is in the copy */`;
  const ends: Record<MovingFormat, string> = { react: '.jsx', html: '.html', vue: '.vue' };
  const list = (['react', 'html', 'vue'] as const).map((f): Code => ({ format: MOVING[f], file: `/code/${first}-fluffy${ends[f]}`, text: fluffyCode(f, first, engine), shown: fluffyCode(f, first, stand, '{ look: "fluffy", art: { /* the drawing */ } }') }));
  for (const c of list) site.files.set(c.file, c.text);
  site.previews.set(`/preview/${id}.html`, { title, body: herdPreview(herd, engine), back: tint(herd) });
  const trail = crumbs([['3D creatures', '/3d-creatures/'], [name, path]]);
  return {
    path, title: `${title}, live in WebGL`, description: `${upTo(words, 150)} Copy as React, HTML or Vue.`, image: shot(id), imageAlt: `${name} in 3D`, pictures: [shot(id), ...members.map((c) => `/${herdStill(c.id)}`)],
    data: [trail.data, { '@type': 'CollectionPage', name: title, description: words, url: ORIGIN + path, isPartOf: { '@id': `${ORIGIN}/#website` } }],
    body: `${trail.html}
<h1>${esc(title)}</h1>
<p class="lead">${esc(words)}</p>
${live(id, name, `${name}: live 3D creatures in WebGL`)}
<div class="do"><a class="btn dark" href="/creatures.html?type=${encodeURIComponent(herd)}">Play with them</a><a class="btn" href="#code">Get the code</a><a class="btn" href="/preview/${id}.html">Open full screen</a></div>
<h2>All ${members.length}</h2>
<p>${esc(does)} Press one to play with it, change its colours and copy it.</p>
<ul class="drawings herd" style="--ground:${tint(herd)}">
${members.map((c, i) => `<li id="${c.id}"><a href="/${herdLink(c.id)}"><img src="/${herdStill(c.id)}" width="480" height="480" alt="${esc(c.name)} in 3D"${i < 6 ? '' : ' loading="lazy"'} decoding="async"></a><div>${esc(c.name)}<a href="/code/${c.id}-fluffy.jsx" download aria-label="Download ${esc(c.name)} as a React component">React</a></div></li>`).join('\n')}
</ul>
<h2 id="code">React, HTML and Vue code</h2>
<p>This is the ${esc(lead.name.toLowerCase())}. The others work the same way: the body and the engine are in the code, and there is no 3D library to install and no model to host.</p>
${codes(list)}
${followHelp(first)}
<h2>Good to know</h2>
${facts([
    ['Size', `${kb(engine.length)} of script, ${zipped(engine)} when zipped by a server`],
    ['Styles', 'Fluffy, clay, comic, toy, plush, balloon, paper, voxel and sketch, in the <a href="/creatures.html">creature editor</a>'],
    ['Needs', 'WebGL 2, which every current browser has'],
    ['Motion', 'Stands still for people who ask their device for less motion'],
    ['Licence', `<a href="${LICENSE}">MIT</a>, free for personal and commercial work`],
  ])}
<h2>Other creatures</h2>
${cards(HERDS.filter((h) => h !== herd).map(herdCard))}
${ways([['All 3D creatures', '/3d-creatures/'], [`${name} as SVG drawings`, typePath(herd)]])}`,
  };
}
const herdCard = (herd: Herd) => card(herdPath(herd), herdShot(herd), `${HERD_WORDS[herd][1]} (${inHerd(herd).length})`, HERD_WORDS[herd][3]);
const followHelp = (id: string) => `<h2>Let one follow the mouse</h2>
<p>Any small creature can leave its place and run after the pointer over the whole page. It stops beside the pointer, taps where you click, and falls asleep when it is left alone. It never blocks a click. <a href="/${herdLink(id)}">Open one in the editor</a>, choose “Follows the mouse”, and copy that.</p>`;
function creaturesPage(): Page {
  const trail = crumbs([['Wobblekin', '/'], ['3D creatures', '/3d-creatures/']]);
  const title = 'Free 3D creatures for your website';
  const words = `${ALIVE} live animals, birds, bugs, sea creatures and beasts. They look at the pointer, turn when dragged, answer a click, and the small ones can follow the mouse over the whole page.`;
  const heroes = sections.filter((s) => s.creature);
  return {
    path: '/3d-creatures/', title: `${ALIVE} free 3D creatures for websites, live in WebGL`, description: 'Cats, foxes, owls, octopuses, a dragon and more, alive on your page. Copy as React, HTML or Vue, no 3D library needed.', image: shot(herdShot('Animals')), imageAlt: 'Ten animals in 3D', pictures: [...HERDS.map((h) => shot(herdShot(h))), ...BEASTS.map((b) => shot(`creature-${b.id}`))],
    data: [trail.data, { '@type': 'CollectionPage', name: title, description: words, url: `${ORIGIN}/3d-creatures/`, isPartOf: { '@id': `${ORIGIN}/#website` } }],
    body: `${trail.html}
<h1>${title}</h1>
<p class="lead">${words}</p>
<div class="do"><a class="btn dark" href="/creatures.html">Play with them</a></div>
<h2>Small creatures</h2>
<p>Made for a corner, a card or an empty screen. Each comes in nine 3D styles and any colours.</p>
${cards(HERDS.map(herdCard))}
<h2>Large creatures, with a scene</h2>
<p>Made to fill the top of a page. Each has three coats, and can stand on your own page without its scene.</p>
${cards(BEASTS.map((b) => card(creaturePath(b.id), `creature-${b.id}`, b.name, b.about)))}
<h2>Made by the community</h2>
<p>Describe a creature to your coding agent, and it makes a new one in the same style. You can have it shown here too.</p>
${cards([card(COMMUNITY, 'community', 'Everybody’s creatures', 'See what others made, copy it, and add your own.')])}
${followHelp('cat')}
<h2>How they are made</h2>
<p>Each creature is code: bones, muscles, and a coat of fur, feathers or scales, drawn with WebGL by an engine written for them. There is no Three.js, no model file and no texture to download. You copy one file and it runs.</p>
<h2>See them at work</h2>
<p>${count(heroes.length, 'section')} in the component library ${heroes.length === 1 ? 'has' : 'have'} a live creature in it.</p>
${cards(heroes.map((s) => card(sectionPath(s.id), s.id, SECTIONS[s.id][1], SECTIONS[s.id][2])))}`,
  };
}

/** src/site/gallery.ts brings them to life, and makes the code when somebody copies one. */
function communityPage(site: Site): Page {
  const all = guests();
  const trail = crumbs([['3D creatures', '/3d-creatures/'], ['Community', COMMUNITY]]);
  const title = 'Creatures made by the community';
  const words = 'Somebody described each of these to a coding agent, which made it. Play with them, copy one for your own site, or make yours and add it.';
  for (const g of all) site.files.set(`/code/community/${g.id}.json`, g.options);
  return {
    path: COMMUNITY, title: '3D creatures made by the community', description: 'Live 3D creatures that people made with their coding agents. Copy one as React, HTML or Vue, free, or make your own and add it.', image: shot('community'), imageAlt: 'Creatures that people made, in 3D', pictures: [shot('community')],
    data: [trail.data, { '@type': 'CollectionPage', name: title, description: words, url: ORIGIN + COMMUNITY, isPartOf: { '@id': `${ORIGIN}/#website` } }],
    body: `${trail.html}
<h1>${title}</h1>
<p class="lead">${words}</p>
<div class="do"><a class="btn dark" href="#add-yours">Add yours</a><div class="seg" id="format" role="group" aria-label="What to copy"></div></div>
<ul class="drawings herd guests" id="guests">
${all.map((g) => `<li id="${g.id}" style="--ground:${g.ground}"><canvas role="img" aria-label="${esc(g.name)} in 3D" data-art="/code/community/${g.id}.json"></canvas><div><p><b>${esc(g.name)}</b><span>by ${g.by ? `<a href="https://github.com/${esc(g.by)}" rel="nofollow ugc noopener">${esc(g.by)}</a>` : 'Wobblekin'}</span></p><button type="button" data-copy="${g.id}" data-name="${esc(g.name)}">Copy</button></div>${g.about ? `<p>${esc(g.about)}</p>` : ''}</li>`).join('\n')}
</ul>
<h2 id="add-yours">Add yours</h2>
<ol class="steps">
<li><b>Give your coding agent the skill.</b> It works in Claude Code, Codex, Cursor and others.<pre tabindex="0"><code>npx skills add wobblekin/wobblekin --skill wobblekin-creature</code></pre></li>
<li><b>Ask for a creature.</b> For example “Make me a sleepy fox with a crown”. The agent writes it, takes pictures of it and mends what looks wrong.</li>
<li><b>Say “share it on Wobblekin”.</b> A form opens on GitHub with everything filled in, and you send it with three clicks. Once it is accepted it lives on this page, with your name.</li>
</ol>
<p>It should be an animal of your own, and not a character from a film, a game or a brand. Everything here is under the <a href="${LICENSE}">MIT licence</a>. <a href="https://github.com/wobblekin/wobblekin/tree/main/community#readme">All the details</a> are on GitHub.</p>
<h2>Other creatures</h2>
${cards(HERDS.map(herdCard))}`,
  };
}

// ── The whole site ──
/** Pages that were there already, with what search needs to know about them: vite.config.ts adds it to their HTML. */
export const APPS: Record<string, { path: string; image: string }> = {
  'index.html': { path: '/', image: '/shots/home.jpg' },
  'sections.html': { path: '/sections.html', image: '/shots/components.jpg' },
  'art.html': { path: '/art.html', image: shot('type-animals') },
  'creatures.html': { path: '/creatures.html', image: shot(herdShot('Animals')) },
};
const json = (data: object[]) => `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': data }).replaceAll('<', '\\u003c')}</script>`;
export const headOf = ({ path, title, description, image, imageAlt, data }: Omit<Page, 'body' | 'pictures'>) => `<title>${esc(title)}</title>
    <meta name="description" content="${esc(description)}" />
    ${social({ path, title, description, image, imageAlt })}
    ${data.length ? json(data) : ''}`;
const social = ({ path, title, description, image, imageAlt }: { path: string; title: string; description: string; image: string; imageAlt: string }) => `<link rel="canonical" href="${ORIGIN}${path}" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Wobblekin" />
    <meta property="og:url" content="${ORIGIN}${path}" />
    <meta property="og:title" content="${esc(title)}" />
    <meta property="og:description" content="${esc(description)}" />
    <meta property="og:image" content="${ORIGIN}${image}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="${esc(imageAlt)}" />
    <meta name="twitter:card" content="summary_large_image" />`;
/** Adds the same to one of the pages in APPS. The title and the description come from its own HTML. */
export function appHead(file: string, html: string) {
  const app = APPS[file];
  const plain = (s: string) => s.replaceAll('&quot;', '"').replaceAll('&amp;', '&');
  const title = plain(html.match(/<title>(.*?)<\/title>/)![1]);
  const description = plain(html.match(/<meta name="description" content="(.*?)"/)![1]);
  const data = app.path === '/' ? json([{ '@type': 'WebSite', '@id': `${ORIGIN}/#website`, name: 'Wobblekin', url: `${ORIGIN}/`, description, license: LICENSE }]) : '';
  return html.replace('</head>', `  ${social({ ...app, title, description, imageAlt: 'Wobblekin' })}\n    ${data}\n  </head>`).replace('<!--wall-->', wall).replace('<!--directory-->', () => `${inside()}\n    ${directory()}`);
}
export const fillPage = (template: string, page: Page) => template.replace('<!--head-->', () => headOf(page)).replace('<!--body-->', () => page.body).replace('</main>', () => `</main>\n    ${directory()}`);
/** A section alone. Its links and forms have nowhere to go, so they stay put. */
export const fillPreview = (template: string, { title, body, back }: { title: string; body: string; back: string }) => template
  .replace('<!--head-->', () => `<title>${esc(title)}, preview</title>\n    <meta name="robots" content="noindex" />\n    <style>body{margin:0;min-height:100vh;display:grid;align-content:center;background:${back}}</style>`)
  .replace('<!--body-->', () => `${body}<script>for(const t of['click','submit'])addEventListener(t,(e)=>{if(t==='submit'||e.target.closest('a[href="#"]'))e.preventDefault()})</script>`);

/** The page for addresses that do not exist: the ghost from the library. */
const lost = () => ({ title: 'Page not found', back: sections.find((s) => s.id === 'lost-404')!.palette.bg, body: toHtml(build('lost-404')).replace(/^<link rel="stylesheet"[^>]*>\n/, '').replaceAll('href="#"', 'href="/"') });

const siteMap = (pages: Page[]) => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${[...Object.values(APPS).map(({ path, image }) => ({ path, pictures: [image] })), ...pages].map((p) => `<url><loc>${ORIGIN}${p.path}</loc>${p.pictures.map((src) => `<image:image><image:loc>${ORIGIN}${src}</image:loc></image:image>`).join('')}</url>`).join('\n')}
</urlset>
`;
/** A plain list for assistants that write code, with the address of every file. */
const forAssistants = () => `# Wobblekin

> Free, MIT-licensed live 3D creatures for websites: ${ALIVE} animals, birds, bugs, sea creatures and beasts in WebGL. Also ${sections.length} page sections and ${characters.length} animated SVG illustrations. There is no package to install. Fetch a file below and put it in the project.

React files export one component and need only React. HTML files are markup to paste into a page. The creatures bring their own 3D engine in the same file. All but four sections run without JavaScript.

## Small 3D creatures

Every one is a React component at ${ORIGIN}/code/<id>-fluffy.jsx. For HTML, Vue, other styles and colours, or one that follows the mouse, copy it from ${ORIGIN}/creatures.html#fluffy-<id>.

${HERDS.map((h) => `- [${HERD_WORDS[h][1]}](${ORIGIN}${herdPath(h)}): ${inHerd(h).map((c) => c.id).join(', ')}`).join('\n')}

## A creature that is not in the list

Make a new one from a description, in the same style: \`npx skills add wobblekin/wobblekin --skill wobblekin-creature\`, or read https://github.com/wobblekin/wobblekin/blob/main/skills/wobblekin-creature/SKILL.md

People made these, and they can be copied from ${ORIGIN}${COMMUNITY}: ${guests().map((g) => g.name).join(', ')}. To add one, see https://github.com/wobblekin/wobblekin/tree/main/community

## Large 3D creatures

${BEASTS.map((b) => `- [${b.name}](${ORIGIN}${creaturePath(b.id)}): ${b.about} React: ${ORIGIN}/code/${b.id}-3d.jsx HTML: ${ORIGIN}/code/${b.id}-3d.html`).join('\n')}

## Illustrations

Every drawing is at ${ORIGIN}/svg/<id>.svg.

${Object.keys(DRAWINGS).map((t) => `- [${DRAWINGS[t][1]}](${ORIGIN}${typePath(t)}): ${characters.filter((c) => c.group === t).map((c) => c.id).join(', ')}`).join('\n')}

${CATEGORIES.map((c) => `## ${c.name}\n\n${c.ids.map((id) => `- [${SECTIONS[id][1]}](${ORIGIN}${sectionPath(id)}): ${SECTIONS[id][2]} React: ${ORIGIN}/code/${componentOf(id)}.tsx HTML: ${ORIGIN}/code/${id}.html`).join('\n')}`).join('\n\n')}
`;

/** `engine` makes the text of a creature's 3D engine. */
export async function makeSite(engine: (id: string) => Promise<string>): Promise<Site> {
  const site: Site = { pages: [], previews: new Map(), files: new Map() };
  const herd = engine('solid-fluffy');
  const engines = new Map(await Promise.all(BEASTS.map(async (b) => [b.id, await engine(b.id)] as const)));
  for (const c of characters) site.files.set(`/svg/${c.id}.svg`, draw(c.id, { style: STYLE }));
  const small = await herd;
  site.pages.push(
    creaturesPage(), communityPage(site), ...HERDS.map((h) => herdPage(h, small, site)), ...BEASTS.map((b) => creaturePage(b, engines.get(b.id)!, site)),
    illustrationsPage(site), ...Object.keys(DRAWINGS).map(typePage),
    componentsPage(), ...CATEGORIES.map(categoryPage), ...sections.map((s) => sectionPage(s, s.creature ? engines.get(s.creature.id)! : '', site)),
  );
  site.previews.set('/404.html', lost());
  site.files.set('/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${ORIGIN}/sitemap.xml\n`);
  site.files.set('/sitemap.xml', siteMap(site.pages));
  site.files.set('/llms.txt', forAssistants());
  return site;
}
