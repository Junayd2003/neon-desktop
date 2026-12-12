# Copies the wallpaper into Wallpaper Engine's "myprojects" folder and makes it reload.
# Wallpaper Engine does not always notice file edits on its own; the -control openWallpaper call forces it.
param([string]$Signature)   # e.g. -Signature '//yournamehere': replaces the drifting '//quanmadethis' tag
. (Join-Path (Split-Path $PSScriptRoot) 'paths.ps1')
$we   = Find-WallpaperEngine
if (-not $we) { throw 'Wallpaper Engine not found. Install it from Steam first.' }
$proj = Join-Path $we 'projects\myprojects\neon_glitch'
New-Item $proj -ItemType Directory -Force | Out-Null
Copy-Item (Join-Path $PSScriptRoot 'index.html'), (Join-Path $PSScriptRoot 'walkman.js'), (Join-Path $PSScriptRoot 'project.json'), (Join-Path $PSScriptRoot 'preview.gif') $proj -Force
if ($Signature) {   # letters, digits and / . : _ - only, because it lands inside a JS string
    $h = "$proj\index.html"; $sig = $Signature -replace '[^\w/.:-]', ''
    [IO.File]::WriteAllText($h, [IO.File]::ReadAllText($h).Replace('//quanmadethis', $sig))
}
& (Join-Path $we 'wallpaper64.exe') -control openWallpaper -file (Join-Path $proj 'project.json')
Write-Host 'Deployed and reloaded.'
