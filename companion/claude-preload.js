// claude.ai view: the neon skin goes in as the page's document starts, before claude.ai paints anything (no stock-theme flash).
// Sandboxed preload (no fs), so main hands the CSS over sync IPC.
const { ipcRenderer, webFrame } = require('electron');
webFrame.insertCSS(ipcRenderer.sendSync('claude-css'), { cssOrigin: 'user' });
// reply watch: claude.ai marks a message data-is-streaming="true" while it writes (the Stop button is the fallback).
// Checked at most twice a second while the page changes, so a long stream costs next to nothing
let busy = false, t = 0;
const check = () => { t = 0; const b = !!document.querySelector('[data-is-streaming="true"], button[aria-label^="Stop"]');
  if (b !== busy) { busy = b; ipcRenderer.send('claude-busy', b); } };
addEventListener('DOMContentLoaded', () => new MutationObserver(() => { t ||= setTimeout(check, 500); })
  .observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-is-streaming', 'aria-label'] }));
