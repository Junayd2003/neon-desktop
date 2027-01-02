# Wallpaper Engine keeps listening to the output that was default when it started.
# This restarts it when the Windows default output changes, so the wallpaper EQ follows.
Add-Type @'
using System; using System.Runtime.InteropServices;
[ComImport, Guid("BCDE0395-E52F-467C-8E3D-C4579291692E")] class MMDeviceEnumerator {}
[Guid("A95664D2-9614-4F35-A746-DE8DB63617E6"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
interface IMMDeviceEnumerator { int EnumAudioEndpoints(int f, int s, out IntPtr c); int GetDefaultAudioEndpoint(int flow, int role, out IMMDevice d); }
[Guid("D666063F-1587-4E43-81F1-B948E807363F"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
interface IMMDevice { int Activate(ref Guid i, int c, IntPtr p, out IntPtr o); int OpenPropertyStore(int a, out IntPtr s); int GetId([MarshalAs(UnmanagedType.LPWStr)] out string id); }
public static class DefOut { public static string Id() {
  var e = (IMMDeviceEnumerator)new MMDeviceEnumerator(); IMMDevice d; string id = "";
  if (e.GetDefaultAudioEndpoint(0, 1, out d) == 0) d.GetId(out id);  // eRender, eMultimedia
  return id; } }
'@
. (Join-Path (Split-Path $PSScriptRoot) 'paths.ps1')
$we = "$(Find-WallpaperEngine)\wallpaper64.exe"
$last = [DefOut]::Id()
while ($true) {
    Start-Sleep -Seconds 2
    # Wallpaper Engine sets this while it runs: after a PC crash it would ask about "Safe Start" at sign-in and show no wallpaper
    if ((Get-ItemProperty 'HKCU:\Software\WallpaperEngine' -ErrorAction SilentlyContinue).faultyShutdown) { Set-ItemProperty 'HKCU:\Software\WallpaperEngine' faultyShutdown 0 }
    try { $now = [DefOut]::Id() } catch { continue }
    if ($now -and $now -ne $last) {
        Start-Sleep -Seconds 2  # let the new device settle (Bluetooth takes a moment)
        if (Get-Process wallpaper64 -ErrorAction SilentlyContinue) {
            Stop-Process -Name wallpaper64 -Force -PassThru | Wait-Process -Timeout 5 -ErrorAction SilentlyContinue
            Set-ItemProperty 'HKCU:\Software\WallpaperEngine' faultyShutdown 0 -ErrorAction SilentlyContinue   # it didn't crash: no "Safe Start" question
            Start-Process $we '-silent'   # no window
        }
        $last = [DefOut]::Id()
    }
}
