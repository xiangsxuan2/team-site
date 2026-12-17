@echo off
setlocal
chcp 65001 >nul
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo 没有找到 Node.js，请先安装 Node.js 后再运行。
  pause
  exit /b 1
)

node "scripts\export-png.mjs" --open %*
if errorlevel 1 (
  echo.
  echo 导出失败，请查看上面的错误信息。
  pause
)

endlocal
