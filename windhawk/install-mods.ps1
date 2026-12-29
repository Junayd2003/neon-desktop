# Installs the Windhawk mods in mods.json the way Windhawk's own Install button does: its prebuilt DLL from mods.windhawk.net,
# the mod's source, and the registry entry. Versions and hashes are pinned to the ones this look was made with. Run elevated.
# Mods you already have are left alone. Windhawk itself offers newer versions later.
param([string]$Root = 'HKLM:\SOFTWARE\Windhawk\Engine\Mods', [string]$Data = "$env:ProgramData\Windhawk", [string]$App = "$env:ProgramFiles\Windhawk")
$ErrorActionPreference = 'Stop'; $ProgressPreference = 'SilentlyContinue'   # the progress bar makes 5.1 downloads crawl
if ($env:PROCESSOR_ARCHITECTURE -ne 'AMD64') { throw 'only the x64 mods are pinned' }
$mods = Get-Content "$PSScriptRoot\mods.json" -Raw | ConvertFrom-Json
$triple = @{ '64' = 'x86_64-w64-mingw32'; '32' = 'i686-w64-mingw32' }
foreach ($p in $mods.PSObject.Properties) {
    $id = $p.Name; $mod = $p.Value
    if (Test-Path "$Root\$id") { continue }
    $url = "https://mods.windhawk.net/mods/$id/$($mod.version)"
    $dll = "${id}_$($mod.version)_$(Get-Random -Minimum 100000 -Maximum 999999).dll"
    foreach ($h in $mod.sha256.PSObject.Properties) {
        $dir = "$Data\Engine\Mods\$($h.Name)"
        New-Item $dir -ItemType Directory -Force | Out-Null
        foreach ($l in @('libc++.dll', 'libc++.whl'), @('libunwind.dll', 'libunwind.whl'), @('windhawk-mod-shim.dll', 'windhawk-mod-shim.dll')) {   # runtime files the mods load
            if (-not (Test-Path "$dir\$($l[1])")) { Copy-Item "$App\Compiler\$($triple[$h.Name])\bin\$($l[0])" "$dir\$($l[1])" }
        }
        Invoke-WebRequest "$($url)_$($h.Name).dll" -OutFile "$dir\$dll" -UseBasicParsing
        if ((Get-FileHash "$dir\$dll").Hash -ne $h.Value) { Remove-Item "$dir\$dll"; throw "$id`: the download is not the expected file" }
    }
    New-Item "$Data\ModsSource" -ItemType Directory -Force | Out-Null
    Invoke-WebRequest "$url.wh.cpp" -OutFile "$Data\ModsSource\$id.wh.cpp" -UseBasicParsing
    # settings first, the DLL name last: Windhawk picks a mod up once it has a DLL
    New-Item "$Root\$id\Settings" -Force | Out-Null
    foreach ($s in $mod.settings.PSObject.Properties) { New-ItemProperty "$Root\$id\Settings" $s.Name -Value $s.Value -PropertyType $(if ($s.Value -is [string]) { 'String' } else { 'DWord' }) | Out-Null }
    foreach ($s in @{ Include = $mod.include; Exclude = $mod.exclude; Architecture = $mod.arch; Version = $mod.version }.GetEnumerator()) { New-ItemProperty "$Root\$id" $s.Key -Value $s.Value | Out-Null }
    New-ItemProperty "$Root\$id" Disabled -Value 0 -PropertyType DWord | Out-Null
    New-ItemProperty "$Root\$id" LibraryFileName -Value $dll | Out-Null
    Write-Host "   $id $($mod.version)" -ForegroundColor DarkGray
}
