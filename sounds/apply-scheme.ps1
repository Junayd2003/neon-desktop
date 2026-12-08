# Registers the "Neon Glitch" sound scheme (per user, no admin) and makes it active.
# Undo: Control Panel > Sound > Sounds > Sound Scheme: "Windows Default".
# Back up first if you like:  reg export "HKCU\AppEvents\Schemes" sound-scheme-backup.reg
param([switch]$RegisterOnly)   # -RegisterOnly: add the scheme to the dropdown without switching to it

$dir  = Join-Path $PSScriptRoot 'wav'
$id   = 'NeonGlitch'
$base = 'HKCU:\AppEvents\Schemes'
$apps = "$base\Apps\.Default"

# Windows event -> our file. Looping alarms/ringtones and speech sounds keep the Windows files (below).
$map = [ordered]@{
    '.Default' = 'default_beep'; SystemAsterisk = 'asterisk'; SystemExclamation = 'exclamation'; SystemHand = 'error'
    SystemNotification = 'notification'; 'Notification.Default' = 'notification'; 'Notification.Reminder' = 'reminder'
    'Notification.Mail' = 'mail'; MailBeep = 'mail'; FaxBeep = 'mail'; 'Notification.IM' = 'im'; 'Notification.SMS' = 'sms'
    MessageNudge = 'nudge'; DeviceConnect = 'device_connect'; DeviceDisconnect = 'device_disconnect'; DeviceFail = 'device_fail'
    WindowsUAC = 'uac'; LowBatteryAlarm = 'battery_low'; CriticalBatteryAlarm = 'battery_critical'
    WindowsLogon = 'logon'; WindowsUnlock = 'unlock'; 'Notification.Proximity' = 'proximity'; ProximityConnection = 'proximity'
}

New-Item "$base\Names\$id" -Force | Out-Null
Set-ItemProperty "$base\Names\$id" -Name '(default)' -Value 'Neon Glitch'

foreach ($ev in $map.Keys) {
    $k = "$apps\$ev"
    if (-not (Test-Path $k)) { Write-Host "skip $ev (not on this PC)"; continue }
    $wav = Join-Path $dir "$($map[$ev]).wav"
    $subs = if ($RegisterOnly) { @($id) } else { @($id, '.Current') }
    foreach ($sub in $subs) { New-Item "$k\$sub" -Force | Out-Null; Set-ItemProperty "$k\$sub" -Name '(default)' -Value $wav }
}

# events we don't replace: copy the Windows default into the scheme so picking it in Control Panel doesn't silence them
Get-ChildItem "$base\Apps" | ForEach-Object { Get-ChildItem $_.PSPath } | Where-Object {
    -not $map.Contains($_.PSChildName) -and (Test-Path "$($_.PSPath)\.Default")
} | ForEach-Object {
    $w = (Get-ItemProperty "$($_.PSPath)\.Default").'(default)'
    if ($w) { New-Item "$($_.PSPath)\$id" -Force | Out-Null; Set-ItemProperty "$($_.PSPath)\$id" -Name '(default)' -Value $w }
}

if (-not $RegisterOnly) { Set-ItemProperty $base -Name '(default)' -Value $id }
Write-Host "Neon Glitch registered$(if (-not $RegisterOnly) { ' and active' })."
