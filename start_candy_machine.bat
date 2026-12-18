@echo off
title SURREAL FUDS // CANDY MACHINE SERVER
cd /d "%~dp0"
echo Starting SURREAL FUDS Candy Machine at http://127.0.0.1:8787/
start "" "http://127.0.0.1:8787/"
python serve.py
pause
