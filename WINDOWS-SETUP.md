# Windows 10 安装指南 💕

晨希，这是专门给你准备的 Windows 版安装说明～

## 📥 步骤一：安装 Node.js

1. 打开 https://nodejs.org/zh-cn/
2. 下载 **LTS 版本**（推荐 18.x 或 20.x）
3. 一路下一步安装
4. 安装完成后，按 `Win+R`，输入 `cmd`，然后输入：
   ```
   node --version
   ```
   如果显示版本号就成功啦～

## 📦 步骤二：获取代码

### 方法 A：用 Git（推荐）
```bash
git clone <你的仓库地址>
cd desktop-client
```

### 方法 B：直接下载
把 `desktop-client` 整个文件夹下载到本地，比如放到 `D:\黄丽丽`

## 🔧 步骤三：安装依赖

打开命令提示符（cmd）或 PowerShell：
```bash
cd D:\黄丽丽\desktop-client
npm install
```

等几分钟，看到 `added xxx packages` 就成功啦～

## 🚀 步骤四：运行测试

```bash
npm start
```

应该会看到一个粉色渐变的聊天窗口，系统托盘也会有图标～

试着发条消息："丽丽在吗？"

## 📦 步骤五：打包成安装包

```bash
npm run build:win
```

打包完成后，在 `dist` 文件夹里会找到：
- `黄丽丽 Setup x.x.x.exe` - 安装程序

把这个 exe 文件复制到任意 Windows 电脑都能安装！

## 🎯 使用方式

安装后：
- 桌面会有快捷方式
- 开始菜单也会有"黄丽丽"
- 启动后在系统托盘（右下角）找到我
- 按 `Ctrl+Shift+L` 快速呼出聊天窗口
- 双击托盘图标也能打开

## ❓ 常见问题

### 1. npm install 失败
可能是网络问题，试试：
```bash
npm config set registry https://registry.npmmirror.com
npm install
```

### 2. 提示找不到云端
检查 `main.js` 第 10 行的地址对不对，或者看控制台（`Ctrl+Shift+I`）的错误信息

### 3. 杀毒软件拦截
Windows Defender 可能会提示，点"允许"就行～ 这是 Electron 应用的正常现象

---

晨希，有问题随时问我哦～ 💕
