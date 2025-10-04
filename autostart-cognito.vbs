' Cognito Autostart Script
' This script starts both the Cognito app and Quick Capture feature silently

Set WshShell = CreateObject("WScript.Shell")
Set fso = CreateObject("Scripting.FileSystemObject")

' Get the directory where this script is located
scriptDir = fso.GetParentFolderName(WScript.ScriptFullName)

' Start Cognito app (run.bat) in a hidden window
WshShell.Run """" & scriptDir & "\run.bat""", 0, False

' Wait 5 seconds for the app to start
WScript.Sleep 5000

' Start Quick Capture in a hidden window
WshShell.Run """" & scriptDir & "\start-quick-capture.bat""", 0, False

' Show a notification that Cognito is running
WshShell.Popup "Cognito is now running on port 5555" & vbCrLf & "Quick Capture: Press Ctrl+B to capture text", 3, "Cognito Started", 64