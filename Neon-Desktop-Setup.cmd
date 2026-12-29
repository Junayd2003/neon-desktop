@echo off
title neon-desktop setup
powershell -NoProfile -ExecutionPolicy Bypass -Command "irm https://raw.githubusercontent.com/Junayd2003/neon-desktop/main/get.ps1 | iex"
pause
