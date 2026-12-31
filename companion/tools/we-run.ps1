# Wallpaper Engine pauses the wallpaper while a window is maximised. See-through apps needs it moving: "run" lets it, "pause" / "stop" is as before. It only reads its settings when it starts, so it is restarted, but only if something changes.
# Prints what the setting was. shortcut: does nothing while Wallpaper Engine is closed, flip the switch again if it was
param([ValidateSet('run', 'pause', 'stop', 'mute')][string]$To)
$p = Get-Process wallpaper64, wallpaper32 -ErrorAction SilentlyContinue | Select-Object -First 1; if (-not $p) { exit }
$exe = $p.Path; $f = Join-Path (Split-Path $exe) 'config.json'; if (-not (Test-Path $f)) { exit }
$rx = '("playbackmaximized"\s*:\s*")(\w+)(")'; $was = [regex]::Match([IO.File]::ReadAllText($f), $rx).Groups[2].Value; if (-not $was) { exit }
if ($was -ne $To) {
    Stop-Process -Id $p.Id -Force; $p.WaitForExit(5000) | Out-Null   # it would write its old settings back
    try { [IO.File]::WriteAllText("$f.neon", [regex]::Replace([IO.File]::ReadAllText($f), $rx, "`${1}$To`${3}"), (New-Object Text.UTF8Encoding $false)); [IO.File]::Replace("$f.neon", $f, [NullString]::Value) }
    finally {
        Set-ItemProperty 'HKCU:\Software\WallpaperEngine' faultyShutdown 0 -ErrorAction SilentlyContinue   # it was stopped by us, it didn't crash: else it asks what to do ("Safe Start") and shows no wallpaper
        Start-Process $exe '-silent'   # without it, Wallpaper Engine opens its own window
    }
}
$was
