const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('cc', {
  ask: (p, tab) => ipcRenderer.send('ask', p, tab),
  cancel: tab => ipcRenderer.send('cancel', tab),
  mouse: over => ipcRenderer.send('mouse', over),
  menu: () => ipcRenderer.send('menu'),
  np: () => ipcRenderer.send('np'),
  tab: (act, id) => ipcRenderer.send('tab', { act, id }),
  npAct: a => ipcRenderer.send('np-act', a),
  act: (act, v) => ipcRenderer.send('menu-act', { act, v }),
  state: st => ipcRenderer.send('state', st),
  teleport: () => ipcRenderer.send('teleport'),
  drag: on => ipcRenderer.send('drag', on),
  lock: () => ipcRenderer.send('lock'),
  app: a => ipcRenderer.send('app', a),                  // 'on' | 'off' | 'min'
  resize: on => ipcRenderer.send('resize', on),
  unpin: () => ipcRenderer.send('unpin'),
  warm: () => ipcRenderer.send('warm'),
  icon: url => ipcRenderer.send('icon', url),
  answer: (id, how) => ipcRenderer.send('approve-answer', { id, how }),
  on: (ch, fn) => ipcRenderer.on(ch, (_, d, tab) => fn(d, tab)),   // tab: the chat tab a reply's events belong to
});
