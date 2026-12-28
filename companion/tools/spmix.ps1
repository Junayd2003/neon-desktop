# Presses Spotify's own Mix switch for one playlist: the Web API has no door to Mix, but the app's buttons can be read and pressed like a screen
# reader does. In: env SPMIX_URI, SPMIX_ON (1 / 0). Out: on | off | closed (app not running) | none (no Mix switch on that page) | stuck (it didn't change).
# The window must really be open while it's pressed: minimised, the switch lights up but Spotify never saves it (seen 2026-12-28), so the answer is read again after reopening the page
# shortcut: finds the buttons by their English names, add other languages if the Spotify app is ever switched
Add-Type -AssemblyName UIAutomationClient, UIAutomationTypes
Add-Type -Namespace Neon -Name Win -MemberDefinition '[DllImport("user32.dll")] public static extern bool IsIconic(IntPtr h); [DllImport("user32.dll")] public static extern bool ShowWindowAsync(IntPtr h, int n);'
$A = [Windows.Automation.AutomationElement]; $S = [Windows.Automation.TreeScope]; $Tog = [Windows.Automation.TogglePattern]::Pattern; $want = $env:SPMIX_ON -eq '1'
$main = Get-Process Spotify -ErrorAction SilentlyContinue | Where-Object { $_.MainWindowHandle -ne 0 } | Select-Object -First 1
if (-not $main) { 'closed'; exit }
$h = $main.MainWindowHandle; $wasDown = [Neon.Win]::IsIconic($h); $root = $A::FromHandle($h)
function Find-Button($name, [switch]$toggle) {
  $c = New-Object Windows.Automation.AndCondition((New-Object Windows.Automation.PropertyCondition($A::ControlTypeProperty, [Windows.Automation.ControlType]::Button)), (New-Object Windows.Automation.PropertyCondition($A::NameProperty, $name)))
  foreach ($b in $root.FindAll($S::Descendants, $c)) { $p = $null; if (-not $toggle -or $b.TryGetCurrentPattern($Tog, [ref]$p)) { return $b } }
}
function Wait-Until($ms, [scriptblock]$ok) { $w = [Diagnostics.Stopwatch]::StartNew(); while ($w.ElapsedMilliseconds -lt $ms) { $r = & $ok; if ($r) { return $r }; Start-Sleep -Milliseconds 200 } }
function Open-Page {   # by way of the search page, so the Mix button found afterwards belongs to this playlist, freshly loaded
  Start-Process 'spotify:search'; if (-not (Wait-Until 6000 { -not (Find-Button 'Mix' -toggle) })) { return $false }
  for ($i = 0; $i -lt 3; $i++) { Start-Process $env:SPMIX_URI; if (Wait-Until 4000 { Find-Button 'Mix' -toggle }) { break } }   # Spotify sometimes drops a link that comes too soon after another
  if ($i -eq 3) { return $false }
  Start-Sleep -Milliseconds 1200; $true                    # the switch shows "off" for a moment before the playlist's own state arrives
}
function Test-On { $b = Find-Button 'Mix' -toggle; $b -and $b.GetCurrentPattern($Tog).Current.ToggleState -eq 'On' }
$out = 'none'
if ($wasDown) { $null = [Neon.Win]::ShowWindowAsync($h, 4); Start-Sleep -Milliseconds 600 }
if (Open-Page) {
  for ($try = 0; $try -lt 2 -and (Test-On) -ne $want; $try++) {
    if ($try) { $null = [Neon.Win]::ShowWindowAsync($h, 6); Start-Sleep -Milliseconds 400; $null = [Neon.Win]::ShowWindowAsync($h, 9); Start-Sleep -Milliseconds 800 }   # fully covered windows sleep too: bring it to the front
    $b = Find-Button 'Mix' -toggle; $b.SetFocus(); $b.GetCurrentPattern($Tog).Toggle()
    $null = Wait-Until 5000 { if ((Test-On) -eq $want) { return $true }
      foreach ($n in 'Continue', 'Turn on Mix') { $c = Find-Button $n; if ($c) { $c.GetCurrentPattern([Windows.Automation.InvokePattern]::Pattern).Invoke() } } }   # "Mixing will change your current sort order"
    Start-Sleep -Milliseconds 1500; if (-not (Open-Page)) { break }
  }
  $out = if ((Test-On) -ne $want) { 'stuck' } elseif ($want) { 'on' } else { 'off' }
}
if ($wasDown) { $null = [Neon.Win]::ShowWindowAsync($h, 7) }  # back to minimised, without taking the keyboard
$out
