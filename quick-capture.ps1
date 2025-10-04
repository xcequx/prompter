# Cognito Quick Capture - PowerShell Script
# This script listens for Ctrl+B and captures selected text to Cognito

Add-Type -AssemblyName System.Windows.Forms
Add-Type -AssemblyName System.Drawing

# Configuration
$API_URL = "http://localhost:5555/api/quick-capture"
$HOTKEY = "Ctrl+B"

Write-Host "Cognito Quick Capture is running..." -ForegroundColor Green
Write-Host "Press $HOTKEY to capture selected text" -ForegroundColor Cyan
Write-Host "Press Ctrl+C to exit" -ForegroundColor Yellow
Write-Host ""

# Function to get selected text from clipboard
function Get-SelectedText {
    # Save current clipboard content
    $oldClipboard = Get-Clipboard -Raw -ErrorAction SilentlyContinue
    
    # Simulate Ctrl+C to copy selected text
    Add-Type -AssemblyName System.Windows.Forms
    [System.Windows.Forms.SendKeys]::SendWait("^c")
    Start-Sleep -Milliseconds 100
    
    # Get the new clipboard content
    $selectedText = Get-Clipboard -Raw -ErrorAction SilentlyContinue
    
    # Restore old clipboard if text was captured
    if ($selectedText -and $selectedText -ne $oldClipboard) {
        # Keep the new text in clipboard for now
        return $selectedText
    }
    
    return $null
}

# Function to send captured text to API
function Send-ToAPI {
    param (
        [string]$content
    )
    
    if ([string]::IsNullOrWhiteSpace($content)) {
        Write-Host "No text selected" -ForegroundColor Red
        return
    }
    
    try {
        $body = @{
            content = $content
            title = "Quick Capture - $(Get-Date -Format 'yyyy-MM-dd HH:mm:ss')"
        } | ConvertTo-Json
        
        $response = Invoke-RestMethod -Uri $API_URL -Method Post -Body $body -ContentType "application/json" -ErrorAction Stop
        
        if ($response.success) {
            Write-Host "✓ Captured: $($content.Substring(0, [Math]::Min(50, $content.Length)))..." -ForegroundColor Green
            
            # Show notification
            Add-Type -AssemblyName System.Windows.Forms
            $notification = New-Object System.Windows.Forms.NotifyIcon
            $notification.Icon = [System.Drawing.SystemIcons]::Information
            $notification.BalloonTipIcon = [System.Windows.Forms.ToolTipIcon]::Info
            $notification.BalloonTipText = "Text captured successfully!"
            $notification.BalloonTipTitle = "Cognito Quick Capture"
            $notification.Visible = $true
            $notification.ShowBalloonTip(2000)
            Start-Sleep -Seconds 2
            $notification.Dispose()
        }
    }
    catch {
        Write-Host "✗ Failed to capture: $($_.Exception.Message)" -ForegroundColor Red
        Write-Host "Make sure Cognito is running on port 5555" -ForegroundColor Yellow
    }
}

# Register hotkey using Windows API
Add-Type @"
using System;
using System.Runtime.InteropServices;
public class HotKey {
    [DllImport("user32.dll")]
    public static extern bool RegisterHotKey(IntPtr hWnd, int id, int fsModifiers, int vk);
    
    [DllImport("user32.dll")]
    public static extern bool UnregisterHotKey(IntPtr hWnd, int id);
    
    public const int MOD_CONTROL = 0x0002;
    public const int VK_B = 0x42;
}
"@

# Create a hidden form to receive hotkey messages
$form = New-Object System.Windows.Forms.Form
$form.Size = New-Object System.Drawing.Size(0,0)
$form.ShowInTaskbar = $false
$form.WindowState = 'Minimized'

# Register Ctrl+B hotkey
$hotkeyId = 1
$registered = [HotKey]::RegisterHotKey($form.Handle, $hotkeyId, [HotKey]::MOD_CONTROL, [HotKey]::VK_B)

if (-not $registered) {
    Write-Host "Failed to register hotkey. Another application might be using Ctrl+B" -ForegroundColor Red
    exit 1
}

# Handle hotkey press
$form.Add_KeyDown({
    param($sender, $e)
    if ($e.Control -and $e.KeyCode -eq 'B') {
        $text = Get-SelectedText
        if ($text) {
            Send-ToAPI -content $text
        }
    }
})

# Message loop to handle hotkey events
try {
    $form.Add_FormClosing({
        [HotKey]::UnregisterHotKey($form.Handle, $hotkeyId)
    })
    
    # Alternative: Use a timer to check for hotkey
    $timer = New-Object System.Windows.Forms.Timer
    $timer.Interval = 100
    $timer.Add_Tick({
        # Check if Ctrl+B is pressed
        if ([System.Windows.Forms.Control]::ModifierKeys -eq 'Control' -and 
            [System.Windows.Forms.Control]::IsKeyLocked([System.Windows.Forms.Keys]::B)) {
            $text = Get-SelectedText
            if ($text) {
                Send-ToAPI -content $text
            }
        }
    })
    
    Write-Host "Listening for $HOTKEY..." -ForegroundColor Green
    
    # Keep script running
    while ($true) {
        Start-Sleep -Seconds 1
        
        # Check if Ctrl+B is pressed manually
        if ([console]::KeyAvailable) {
            $key = [console]::ReadKey($true)
            if ($key.Modifiers -eq 'Control' -and $key.Key -eq 'B') {
                $text = Get-SelectedText
                if ($text) {
                    Send-ToAPI -content $text
                }
            }
        }
    }
}
finally {
    [HotKey]::UnregisterHotKey($form.Handle, $hotkeyId)
    $form.Dispose()
}