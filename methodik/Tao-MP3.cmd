@echo off
setlocal
cd /d "%~dp0"
echo Tao Methodik-VI-DE.mp3 (18 chuong song ngu Viet - Duc, nhip em nghe truoc khi ngu).
echo Can Internet, Python, FFmpeg va FFprobe.
echo Ghi de Methodik-VI-DE.mp3 va chapters.js neu da co. Dong cua so de huy.
pause
where ffmpeg >nul || goto problem
where ffprobe >nul || goto problem
if exist "D:\Gemini" (
  set "ENV_DIR=D:\Gemini\_venvs\methodik-voice"
) else (
  set "ENV_DIR=%TEMP%\MethodikVoiceEnv3"
)
if not exist "%ENV_DIR%\Scripts\python.exe" python -m venv "%ENV_DIR%"
"%ENV_DIR%\Scripts\python.exe" -m pip install --quiet edge-tts>=7.0.0 || goto problem
"%ENV_DIR%\Scripts\python.exe" tao_audio.py || goto problem
echo.
echo Da tao xong Methodik-VI-DE.mp3 va chapters.js! Mo lai app de nghe tung chuong.
pause
exit /b 0
:problem
echo Kiem tra Internet, Python va FFmpeg trong PATH roi chay lai de tiep tuc (ban ghi tam duoc giu lai).
pause
exit /b 1
