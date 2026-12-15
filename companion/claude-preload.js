// claude.ai view: the neon skin goes in as the page's document starts, before claude.ai paints anything (no stock-theme flash).
// Sandboxed preload (no fs), so main hands the CSS over sync IPC.
const { ipcRenderer, webFrame } = require('electron');
webFrame.insertCSS(ipcRenderer.sendSync('claude-css'), { cssOrigin: 'user' });
