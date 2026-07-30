@echo off
chcp 65001 >nul 2>&1
title 思想星海 - 本地服务器
powershell -ExecutionPolicy Bypass -File "%~dp0start.ps1"
