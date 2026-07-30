# 思想星海 - 本地服务器启动脚本
$env:ELECTRON_RUN_AS_NODE = "1"
$vclawPath = "D:\周\vivo办公套件\pcsuite\VClaw\VClaw.exe"
$serverScript = Join-Path $PSScriptRoot "server.js"

Write-Host "========================================"
Write-Host "  思想星海 - 本地服务器" -ForegroundColor Cyan
Write-Host "========================================"
Write-Host ""
Write-Host "正在启动服务器..."
Write-Host ""

& $vclawPath $serverScript

Write-Host ""
Write-Host "服务器已停止" -ForegroundColor Yellow
Write-Host "按任意键退出..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
