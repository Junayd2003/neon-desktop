# Adds the audio-device watcher to Startup (hidden) and starts it now. Undo: delete NeonAudioWatch.lnk from Startup.
$f = "$PSScriptRoot\watch-audio-device.ps1"
$s = (New-Object -ComObject WScript.Shell).CreateShortcut("$env:APPDATA\Microsoft\Windows\Start Menu\Programs\Startup\NeonAudioWatch.lnk")
$s.TargetPath = "$env:WINDIR\System32\conhost.exe"
$s.Arguments = "--headless powershell.exe -NoProfile -ExecutionPolicy Bypass -File `"$f`""
$s.Save()
Start-Process $s.TargetPath -ArgumentList $s.Arguments
'NeonAudioWatch installed and running'
