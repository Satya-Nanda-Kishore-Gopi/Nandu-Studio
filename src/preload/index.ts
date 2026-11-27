import { contextBridge } from 'electron'

contextBridge.exposeInMainWorld('nanduStudio', {
  appName: 'Nandu Studio',
  version: '0.1.0'
})
