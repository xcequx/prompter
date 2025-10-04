@echo off
echo ========================================
echo Cognito v2.0 - Windows Autostart Setup
echo ========================================
echo.

REM Get the current directory
set "SCRIPT_DIR=%~dp0"
set "VBS_FILE=%SCRIPT_DIR%autostart-cognito.vbs"
set "STARTUP_FOLDER=%APPDATA%\Microsoft\Windows\Start Menu\Programs\Startup"
set "SHORTCUT_NAME=Cognito.lnk"

echo Current directory: %SCRIPT_DIR%
echo VBS file: %VBS_FILE%
echo Startup folder: %STARTUP_FOLDER%
echo.

REM Check if VBS file exists
if not exist "%VBS_FILE%" (
    echo ERROR: autostart-cognito.vbs not found!
    echo Please make sure you're running this from the Cognito directory.
    pause
    exit /b 1
)

echo Creating startup shortcut...

REM Create a shortcut using PowerShell
powershell -Command "$WshShell = New-Object -ComObject WScript.Shell; $Shortcut = $WshShell.CreateShortcut('%STARTUP_FOLDER%\%SHORTCUT_NAME%'); $Shortcut.TargetPath = '%VBS_FILE%'; $Shortcut.WorkingDirectory = '%SCRIPT_DIR%'; $Shortcut.Description = 'Cognito v2.0 - AI-Powered Note Taking'; $Shortcut.Save()"

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ========================================
    echo SUCCESS! Cognito will now start automatically when Windows starts.
    echo ========================================
    echo.
    echo The application will:
    echo  - Run on port 5555
    echo  - Enable Quick Capture with Ctrl+B
    echo.
    echo To test it now, you can:
    echo  1. Double-click autostart-cognito.vbs
    echo  2. Or restart your computer
    echo.
    echo To remove autostart, delete:
    echo  %STARTUP_FOLDER%\%SHORTCUT_NAME%
    echo.
) else (
    echo.
    echo ERROR: Failed to create startup shortcut.
    echo Please run this script as Administrator.
    echo.
)

pause