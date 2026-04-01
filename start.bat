@echo off
chcp 65001 >nul
echo.
echo ====================================
echo   黄丽丽桌面客户端 - 启动中...
echo ====================================
echo.

cd /d "%~dp0"

if not exist node_modules (
    echo [1/2] 首次运行，安装依赖中...
    echo 这可能需要几分钟，请耐心等待～
    echo.
    call npm install
    echo.
)

echo [2/2] 启动应用...
echo.
start "" npm start

echo.
echo ====================================
echo   启动完成！窗口应该已经打开啦～
echo   如果没反应，请检查控制台错误
echo ====================================
echo.
pause
