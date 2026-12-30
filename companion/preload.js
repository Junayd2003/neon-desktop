const { contextBridge, ipcRenderer, webUtils } = require('electron');
contextBridge.exposeInMainWorld('cc', {
  ask: (p, tab) => ipcRenderer.send('ask', p, tab),
  cancel: tab => ipcRenderer.send('cancel', tab),
  mouse: over => ipcRenderer.send('mouse', over),
  menu: () => ipcRenderer.send('menu'),
  np: () => ipcRenderer.send('np'),
  tab: (act, id) => ipcRenderer.send('tab', { act, id }),
  act: (act, v, p) => ipcRenderer.send('menu-act', { act, v, p }),   // p: the provider the ☰ menu is showing
  state: st => ipcRenderer.send('state', st),
  teleport: () => ipcRenderer.send('teleport'),
  drag: (on, box) => ipcRenderer.send('drag', on, box),   // box: the chat's [left, top, right, bottom] in its window
  shift: top => ipcRenderer.send('shift', top),          // avatar off: where the chat's top edge is in its window
  lock: () => ipcRenderer.send('lock'),
  app: a => ipcRenderer.send('app', a),                  // 'on' | 'off' | 'min'
  resize: (on, tl) => ipcRenderer.send('resize', on, tl),
  focusBack: closed => ipcRenderer.send('focus-back', closed),   // chat closed: the keyboard goes back to the last app
  unpin: () => ipcRenderer.send('unpin'),
  warm: () => ipcRenderer.send('warm'),
  icon: url => ipcRenderer.send('icon', url),
  pick: (id, t) => ipcRenderer.send('quick-pick', id, t),   // the Alt + cursor menu (quick.html)
  size: h => ipcRenderer.send('quick-size', h),
  snipped: r => ipcRenderer.send('snip-done', r),            // snip.html: the dragged box, or null
  pathOf: f => webUtils.getPathForFile(f),                // a dropped / pasted file's real path
  call: (name, arg) => ipcRenderer.invoke('call', name, arg),   // skills / files / bash / image / fork
  answer: (id, how) => ipcRenderer.send('approve-answer', { id, how }),
  on: (ch, fn) => ipcRenderer.on(ch, (_, d, tab) => fn(d, tab)),   // tab: the chat tab a reply's events belong to
});
