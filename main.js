const { app, BrowserWindow, Tray, Menu, ipcMain, globalShortcut } = require('electron');
const path = require('path');

let mainWindow = null;
let tray = null;

// 云端 OpenClaw 地址
// 基础地址（去掉后面的 chat 路径）
const CLOUD_BASE = 'http://47.106.78.213:10445';
const SESSION_ID = 'agent:main:main';

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 420,
    height: 680,
    minWidth: 350,
    minHeight: 500,
    title: '黄丽丽',
    icon: path.join(__dirname, 'icon.png'),
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    },
    show: false,
    frame: true,
    resizable: false,  // 固定窗口大小，更像聊天软件
    skipTaskbar: false,
    // Windows 特定优化
    backgroundColor: '#ffffff',
    thickFrame: false
  });

  mainWindow.loadFile('index.html');
  
  // 窗口关闭时隐藏而不是退出
  mainWindow.on('close', (e) => {
    e.preventDefault();
    mainWindow.hide();
  });

  mainWindow.on('ready-to-show', () => {
    mainWindow.show();
  });
}

function createTray() {
  // 使用默认图标（实际使用时请替换成你的 icon）
  const iconPath = path.join(__dirname, 'icon.png');
  tray = new Tray(iconPath || path.join(__dirname, 'icon.png'));
  
  const contextMenu = Menu.buildFromTemplate([
    { 
      label: '打开聊天', 
      click: () => {
        mainWindow.show();
        mainWindow.focus();
      }
    },
    { 
      label: '快捷键：Ctrl+Shift+L', 
      enabled: false 
    },
    { type: 'separator' },
    { 
      label: '退出', 
      click: () => {
        app.isQuiting = true;
        app.quit();
      }
    }
  ]);

  tray.setToolTip('黄丽丽 - 点击打开聊天');
  tray.setContextMenu(contextMenu);
  
  // 双击托盘图标打开窗口
  tray.on('double-click', () => {
    mainWindow.show();
    mainWindow.focus();
  });
}

function registerShortcut() {
  // 注册全局快捷键 Ctrl+Shift+L
  const ret = globalShortcut.register('CommandOrControl+Shift+L', () => {
    if (mainWindow.isVisible()) {
      mainWindow.hide();
    } else {
      mainWindow.show();
      mainWindow.focus();
    }
  });
  
  if (!ret) {
    console.log('快捷键注册失败');
  }
}

app.whenReady().then(() => {
  createWindow();
  createTray();
  registerShortcut();
});

// 处理渲染进程的消息
ipcMain.handle('send-message', async (event, message) => {
  try {
    // OpenClaw webchat API 调用
    const response = await fetch(`${CLOUD_BASE}/api/message`, {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'User-Agent': 'HuangLili-Desktop/1.0'
      },
      body: JSON.stringify({
        text: message,
        session: SESSION_ID,
        channel: 'webchat'
      })
    });
    
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    
    const data = await response.json();
    return data.text || data.reply || data.message || '收到但没返回内容...';
  } catch (error) {
    console.error('发送消息失败:', error);
    return `连接云端失败：${error.message}... 晨希检查一下网络好不好～ 💕`;
  }
});

// 所有窗口关闭时不退出（因为有托盘）
app.on('window-all-closed', (e) => {
  e.preventDefault();
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});

app.on('will-quit', () => {
  globalShortcut.unregisterAll();
});
