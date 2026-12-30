// the one exit button, for every menu, panel and window: the chip in the chat's top left corner. EXIT('data-x') gives its HTML
const EXIT = (attrs = '', label = 'Close (Esc)') => `<button type="button" class="xit" ${attrs} aria-label="${label}" title="${label}"><svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path class="ring" d="M7 .8 12.4 3.9M12.4 6.1v4M7 13.2 1.6 10.1M1.6 7.9v-4"/><path class="core" d="M7 4.2 9.4 5.6v2.8L7 9.8 4.6 8.4V5.6z"/></svg></button>`;
document.head.insertAdjacentHTML('beforeend', `<style>
  button.xit { flex: none !important; box-sizing: border-box; width: 22px !important; height: 22px !important; margin: -4px 5px -4px -5px; padding: 4px !important; border: 0 !important; background: none !important; line-height: 0 !important; vertical-align: middle; cursor: pointer; -webkit-app-region: no-drag; }
  .xit svg { pointer-events: none; } .xit .ring { fill: none; stroke: #00F0FF; stroke-width: 1.3; opacity: .55; } .xit .core { fill: #00F0FF; opacity: .6; }
  .xit:is(:hover, :focus-visible) path { opacity: 1; } .xit:is(:hover, :focus-visible) .ring { stroke: #FF2E4D; } .xit:is(:hover, :focus-visible) .core { fill: #FF2E4D; } .xit:is(:hover, :focus-visible) svg { filter: drop-shadow(0 0 3px #FF2E4D) drop-shadow(0 0 6px rgba(255, 46, 77, .6)); } .xit:focus-visible { outline: 1px solid #00F0FF; }
</style>`);
