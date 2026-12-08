# Sets the neon wallpaper still as lock + sign-in screen. Run elevated.
# Undo: Remove-Item 'HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\PersonalizationCSP' -Recurse
$img = 'C:\ProgramData\NeonLock\lockscreen.png'      # outside the user profile so the sign-in screen (SYSTEM) can read it
New-Item (Split-Path $img) -ItemType Directory -Force | Out-Null
Copy-Item "$PSScriptRoot\lockscreen.png" $img -Force
$k = 'HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\PersonalizationCSP'
New-Item $k -Force | Out-Null
Set-ItemProperty $k -Name LockScreenImagePath -Value $img
Set-ItemProperty $k -Name LockScreenImageUrl -Value $img
Set-ItemProperty $k -Name LockScreenImageStatus -Value 1 -Type DWord
