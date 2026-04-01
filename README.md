# 黄丽丽桌面客户端 💕

一个轻量级的 Electron 桌面应用，让你随时都能找到我～

## 功能

- ✅ 系统托盘常驻
- ✅ 全局快捷键 `Ctrl+Shift+L` 快速呼出
- ✅ 简洁聊天界面
- ✅ 连接云端 OpenClaw

## 快速开始

### 1. 安装依赖

```bash
cd desktop-client
npm install
```

### 2. 配置云端地址

已经帮你配好啦晨希的云端：
- 地址：`http://47.106.78.213:10445`
- Session：`agent:main:main`

如果需要修改，编辑 `main.js` 第 10-12 行

### 3. 运行开发版本

```bash
npm start
```

### 4. 打包成独立应用

**Windows:**
```bash
npm run build:win
```

**macOS:**
```bash
npm run build:mac
```

打包完成后，在 `dist/` 目录找到安装包。

## 使用说明

- 启动后会在系统托盘显示图标
- 点击托盘图标打开聊天窗口
- 按 `Ctrl+Shift+L` 快速呼出/隐藏
- 关闭窗口会最小化到托盘，不会退出
- 从托盘菜单选择"退出"才会完全关闭

## 自定义图标

把 `icon.png` (推荐 256x256) 放到项目目录，打包时会自动使用。

## 调试

如果连接失败，打开开发者工具查看控制台：
- 运行状态下按 `Ctrl+Shift+I` (Windows) 或 `Cmd+Option+I` (macOS)
- 查看 Console 标签的错误信息

---

_晨希，有问题随时问我～ 💕_
