// The dialog that shows one drawing or creature, for every page that has cast.ts. It is there before cast.ts looks for its parts.
import { WOBBLEMATE } from './creatures.ts';

document.body.insertAdjacentHTML('beforeend', `
<dialog class="sheet" id="sheet" aria-labelledby="sheet-name">
  <div class="sheet-show">
    <div class="sheet-art" id="sheet-art"></div>
    <div class="sheet-uses" data-for="drawn">
      <div class="uses" id="sheet-uses" role="group" aria-label="Show it on a page"></div>
    </div>
  </div>
  <div class="sheet-side">
    <div class="sheet-top">
      <h2 id="sheet-name" tabindex="-1" autofocus></h2>
      <button type="button" class="icon" data-step="-1" aria-label="Previous drawing"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M12.5 4l-6 6 6 6" /></svg></button>
      <button type="button" class="icon" data-step="1" aria-label="Next drawing"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7.5 4l6 6-6 6" /></svg></button>
      <button type="button" class="icon" data-close aria-label="Close"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4.5 4.5l11 11M15.5 4.5l-11 11" /></svg></button>
    </div>
    <div class="seg" id="sheet-kinds" role="group" aria-label="Drawn or 3D"></div>
    <div class="seg" id="sheet-ways" role="group" aria-label="In its place or after the pointer" data-for="solid" hidden></div>
    <div class="uses" id="sheet-plays" role="group" aria-label="Things it can do" data-for="solid" hidden></div>
    <div class="looks" id="sheet-looks" role="group" aria-label="Art style"></div>
    <details class="more"><summary>Customise</summary><div class="tweaks">
      <div class="wells" id="sheet-wells" role="group" aria-label="Colours"></div>
      <div class="motions"><span id="motions-name">Motion</span><div class="uses" id="sheet-motions" role="group" aria-labelledby="motions-name"></div></div>
      <label class="slide">Line weight<input id="weight" type="range" min="0.5" max="1.8" step="0.1" /></label>
      <label class="slide" data-for="solid" hidden>Roundness<input id="depth" type="range" min="0.4" max="1.6" step="0.1" /></label>
      <label class="slide" data-for="solid" hidden>Turns to pointer<input id="follow" type="range" min="0" max="1.6" step="0.1" /></label>
      <label class="slide" data-for="solid" hidden>Size<input id="size" type="range" min="56" max="200" step="4" /></label>
      <label class="check" data-for="drawn"><input id="wiggle" type="checkbox" />Wiggle</label>
      <button type="button" class="text-btn" id="again" data-for="drawn">Draw it again</button>
      <button type="button" class="text-btn" id="sheet-reset">Reset</button>
    </div></details>
    <details class="more" id="sheet-more"><summary>Code</summary><pre class="code" id="sheet-code" tabindex="0" aria-label="Drawing code"></pre></details>
    <div class="seg" id="sheet-formats" role="group" aria-label="Code format"></div>
    <div class="take">
      <button type="button" class="btn dark" id="sheet-copy"></button>
      <button type="button" class="btn" id="dl-svg" data-for="drawn">Save SVG</button>
      <button type="button" class="btn" id="dl-png">Save PNG</button>
      <a class="btn" id="sheet-desktop" href="${WOBBLEMATE}" target="_blank" rel="noopener" data-for="solid" hidden>Get it on your desktop</a>
    </div>
  </div>
</dialog>`);
