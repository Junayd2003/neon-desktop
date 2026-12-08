# Copies the wallpaper into Wallpaper Engine's "myprojects" folder and makes it reload.
# Wallpaper Engine does not always notice file edits on its own; the -control openWallpaper call forces it.
$we   = 'C:\Program Files (x86)\Steam\steamapps\common\wallpaper_engine'
$proj = Join-Path $we 'projects\myprojects\neon_glitch'
New-Item $proj -ItemType Directory -Force | Out-Null
Copy-Item (Join-Path $PSScriptRoot 'index.html'), (Join-Path $PSScriptRoot 'walkman.js'), (Join-Path $PSScriptRoot 'project.json') $proj -Force
# Wallpaper Engine wants a preview image in the project folder; reuse the rendered still if there is one
$still = Join-Path $PSScriptRoot 'lockscreen.png'
if ((Test-Path $still) -and -not (Test-Path "$proj\preview.jpg")) {
    Add-Type -AssemblyName System.Drawing
    $img = [Drawing.Image]::FromFile($still); (New-Object Drawing.Bitmap $img, 480, 270).Save("$proj\preview.jpg", [Drawing.Imaging.ImageFormat]::Jpeg); $img.Dispose()
}
& (Join-Path $we 'wallpaper64.exe') -control openWallpaper -file (Join-Path $proj 'project.json')
Write-Host 'Deployed and reloaded.'
