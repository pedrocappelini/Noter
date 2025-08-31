import { contextBridge, ipcRenderer } from "electron";

if (!process.contextIsolated) {
  throw new Error("Preload scripts must have contextIsolation enabled.");
}

const validChannels = ["minimize-window", "maximize-window", "close-window"];

try {
  contextBridge.exposeInMainWorld("ipcRender", {
    send: (channel: string, ...data: any) => {
      if (validChannels.includes(channel)) {
        ipcRenderer.send(channel, ...data);
      }
    },
  });
} catch (e) {
  console.error(e);
}
