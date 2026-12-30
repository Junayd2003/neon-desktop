# App history for PC health: how much each app sent and received over the last 30 days, from Windows' own records (needs no administrator)
$ErrorActionPreference = 'Stop'; [Console]::OutputEncoding = New-Object Text.UTF8Encoding $false
$null = [Windows.Networking.Connectivity.NetworkInformation, Windows.Networking.Connectivity, ContentType = WindowsRuntime]; Add-Type -AssemblyName System.Runtime.WindowsRuntime
$any = New-Object Windows.Networking.Connectivity.NetworkUsageStates; $any.Roaming = 'DoNotCare'; $any.Shared = 'DoNotCare'
$wait = ([WindowsRuntimeSystemExtensions].GetMethods() | Where-Object { $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation`1' })[0].MakeGenericMethod([Collections.Generic.IReadOnlyList[Windows.Networking.Connectivity.AttributedNetworkUsage]])
$sum = @{}
foreach ($p in [Windows.Networking.Connectivity.NetworkInformation]::GetConnectionProfiles()) { try { $t = $wait.Invoke($null, @($p.GetAttributedNetworkUsageAsync([DateTimeOffset]::Now.AddDays(-30), [DateTimeOffset]::Now, $any))); if (-not $t.Wait(15000)) { continue }
    foreach ($u in $t.Result) { $k = $u.AttributionId; if (-not $k) { continue }; if (-not $sum[$k]) { $sum[$k] = @($u.AttributionName, [double]0, [double]0) }; $sum[$k][1] += $u.BytesReceived; $sum[$k][2] += $u.BytesSent } } catch { } }
ConvertTo-Json -Compress -Depth 4 @($sum.GetEnumerator() | ForEach-Object { , @($_.Key, $_.Value[0], $_.Value[1], $_.Value[2]) })
