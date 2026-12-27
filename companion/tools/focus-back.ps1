# Gives the keyboard back to the app you were in when the chat closes. main.js starts it when the chat gets the keyboard, so it's ready
# by the time you press Esc. stdin: a window handle = bring that window forward (answers True / False). Ends when stdin closes.
$w = Add-Type -Name Win -Namespace Neon -PassThru -MemberDefinition @'
[DllImport("user32.dll")] public static extern bool SetForegroundWindow(System.IntPtr h);
[DllImport("user32.dll")] public static extern bool IsWindowVisible(System.IntPtr h);
[DllImport("user32.dll")] public static extern bool IsIconic(System.IntPtr h);
'@
while ($null -ne ($l = [Console]::In.ReadLine())) {
  $h = [IntPtr][long]$l
  [Console]::Out.WriteLine($w::IsWindowVisible($h) -and -not $w::IsIconic($h) -and $w::SetForegroundWindow($h))   # closed or minimised since: False, main.js takes the next window
}
