# Puts the wallpaper on the desktop: through Wallpaper Engine if you have it, otherwise frame-rust (free).
# Wallpaper Engine: copies it into the "myprojects" folder and makes it reload.
# Wallpaper Engine does not always notice file edits on its own; the -control openWallpaper call forces it.
param([string]$Signature)   # e.g. -Signature '//yournamehere': replaces the drifting '//quanmadethis' tag
. (Join-Path (Split-Path $PSScriptRoot) 'paths.ps1')
$we   = Find-WallpaperEngine
$fr   = if (-not $we) { Find-FrameRust }
if (-not $fr -and -not $we) { throw 'Neither frame-rust nor Wallpaper Engine found. Install one of them first.' }
$proj = if ($fr) { Join-Path $fr 'wallpapers\neon_glitch' } else { Join-Path $we 'projects\myprojects\neon_glitch' }
New-Item $proj -ItemType Directory -Force | Out-Null
Copy-Item (Join-Path $PSScriptRoot 'index.html'), (Join-Path $PSScriptRoot 'walkman.js'), (Join-Path $PSScriptRoot 'vis.js'), (Join-Path $PSScriptRoot 'project.json'), (Join-Path $PSScriptRoot 'preview.gif') $proj -Force
if ($Signature) {   # letters, digits and / . : _ - only, because it lands inside a JS string
    $h = "$proj\index.html"; $sig = $Signature -replace '[^\w/.:-]', ''
    [IO.File]::WriteAllText($h, [IO.File]::ReadAllText($h).Replace('//quanmadethis', $sig))
}
if ($fr) {
    Stop-Process -Name frame-rust, frame-tools -Force -ErrorAction SilentlyContinue   # it would write its old settings back over these
    # --save makes it the saved wallpaper; 15 fps matches the character's animation
    $p = Start-Process "$fr\bin\frame-tools.exe" "run-wallpaper `"$proj`" --fps 15 --mute --no-tray --save --seconds 1" -WindowStyle Hidden -PassThru
    if (-not $p.WaitForExit(15000)) { Stop-Process -Id $p.Id -Force }
    Start-Process "$fr\frame-rust.exe" '--minimized'
    Write-Host 'Deployed to frame-rust.'; return
}
& (Join-Path $we 'wallpaper64.exe') -control openWallpaper -file (Join-Path $proj 'project.json')
Write-Host 'Deployed and reloaded.'
