import pyfiglet, sys
import re
# optional 2nd argument: the banner text. Letters, digits, spaces and ' . - only (it lands in a PowerShell string); long names get wide
F = "big_money-ne"; TEXT = re.sub(r"[^A-Za-z0-9 '.-]", "", sys.argv[2]).upper()[:14] if len(sys.argv) > 2 and sys.argv[2].strip() else "QUAN'S PORT"
fig = lambda t: [r.rstrip() for r in pyfiglet.figlet_format(t, font=F, width=300).split("\n") if r.strip()]
rows = fig(TEXT); W = max(map(len, rows))
bounds = [max(map(len, fig(TEXT[:k+1]))) for k in range(len(TEXT)) if TEXT[k] != " "]; bounds[-1] = W
ps = r'''# Boot banner: "NAMETAG" (figlet big_money-ne). Faces = neon-cyan bits, shadows hot red, thin red
# rails above/below, scanlines, glitch band. Boot: noise decodes into the name letter by letter.
function Show-NeonBanner {
    $art = @'
ART
'@ -split "`r?`n"
    $bounds = BOUNDS                                          # right edge column of each letter
    $e = [char]27; $x = "$e[0m"; $rnd = [Random]::new(); $H = $art.Count; $W = WIDTH
    # every cell = fixed-length colour code + 1 char, so a row slice is just Substring(cells * $N)
    $p = { param($bold, $r, $g, $b, $k) "$e[{0:00};38;2;{1:000};{2:000};{3:000}m" -f $bold, [int]($r*$k), [int]($g*$k), [int]($b*$k) }
    $N = (& $p 1 0 0 0 1).Length + 1
    $band = $rnd.Next(2, $H - 2)                              # glitch band row, new each boot
    $final = for ($i = 0; $i -lt $H; $i++) {
        $s = if ($i % 2) { 0.82 } else { 1.0 }                 # scanline
        $face = if ($i -eq $band) { & $p 1 255 40 90 $s } else { & $p 1 0 229 255 $s }
        $shade = & $p 22 255 0 60 $s; $white = & $p 1 235 250 255 $s
        $sb = [Text.StringBuilder]::new()
        foreach ($ch in $art[$i].PadRight($W).ToCharArray()) {
            if ($ch -ne '$') { [void]$sb.Append($shade).Append($ch); continue }
            $r = $rnd.NextDouble()
            [void]$sb.Append($(if ($r -lt 0.03) { $shade } elseif ($r -lt 0.06) { $white } else { $face })).Append([char](48 + $rnd.Next(2)))
        }
        $sb.ToString()
    }
    $glyphs = '01$/\|_<>#%:'.ToCharArray()
    $pool = foreach ($s in 1.0, 0.82) {                         # noise pool per scanline brightness
        $nz = (& $p 22 0 120 160 $s), (& $p 22 150 0 40 $s); $blank = & $p 22 0 0 0 1
        $sb = [Text.StringBuilder]::new()
        for ($j = 0; $j -lt 600; $j++) {
            if ($rnd.NextDouble() -lt 0.4) { [void]$sb.Append($nz[$rnd.Next(2)]).Append($glyphs[$rnd.Next($glyphs.Length)]) }
            else { [void]$sb.Append($blank).Append(' ') }
        }
        $sb.ToString()
    }
    $paint = { param($r, $g, $b)                             # whole banner in one flash colour (faces), shadows kept
        for ($i = 0; $i -lt $H; $i++) {
            $sc = if ($i % 2) { 0.82 } else { 1.0 }; $f = & $p 1 $r $g $b $sc; $sh = & $p 22 255 0 60 $sc
            $sb = [Text.StringBuilder]::new()
            foreach ($ch in $art[$i].PadRight($W).ToCharArray()) {
                if ($ch -eq '$') { [void]$sb.Append($f).Append([char](48 + $rnd.Next(2))) } else { [void]$sb.Append($sh).Append($ch) }
            }
            $sb.ToString()
        }
    }
    $hot = & $paint 255 255 255; $redFlash = & $paint 255 46 77
    $L = $W + 4; $red = "$e[38;2;255;0;60m"; $cyb = "$e[1;38;2;0;229;255m"; $tag = " NAMETAG // v2.077 "
    # rails as cells (colour + char) so they can be drawn in partially: top from the left, bottom from the right
    $topC = @(foreach ($c in (('─' * ($L - 7)) + ' ── ─ ─').ToCharArray()) { "$red$c" })
    $botC = @(foreach ($c in ('─ ─ ── ' + ('─' * ($L - 9 - $tag.Length))).ToCharArray()) { "$red$c" }) +
            @(foreach ($c in $tag.ToCharArray()) { "$cyb$c" }) + @("$x$red─", "$red─")
    $caret = "$e[01;38;2;235;250;255m│"
    $frame = {
        param($lock, $fl, $rows, $rk)   # cols [0,fl) final, [fl,lock) from $rows (flash), caret at lock, noise after; rk = rail cells drawn
        $sb = [Text.StringBuilder]::new()
        [void]$sb.Append('  ')
        if ($rk -gt 0) { [void]$sb.Append(-join $topC[0..($rk - 1)]) }
        [void]$sb.Append("$x$e[K`n`n")
        for ($i = 0; $i -lt $H; $i++) {
            [void]$sb.Append('    ').Append($final[$i].Substring(0, $fl * $N)).Append($rows[$i].Substring($fl * $N, ($lock - $fl) * $N))
            if ($lock -lt $W) {
                [void]$sb.Append($caret)
                if ($W - $lock -gt 1) { [void]$sb.Append($pool[$i % 2].Substring($rnd.Next(0, 600 - $W) * $N, ($W - $lock - 1) * $N)) }
            }
            [void]$sb.Append("$x$e[K`n")
        }
        [void]$sb.Append("`n  ")
        if ($rk -gt 0) { [void]$sb.Append(' ' * ($L - $rk)).Append(-join $botC[($L - $rk)..($L - 1)]) }
        [void]$sb.Append("$x$e[K`n")
        $sb.ToString()
    }
    $up = "$e[$($H + 4)A"
    [Console]::Write("`n$e[?25l")                              # hide cursor while animating
    [Console]::Write((& $frame 0 0 $final 0))
    $sw = [Diagnostics.Stopwatch]::StartNew(); $t = 0          # paced on a clock so the whole boot stays ~1.6s
    $tick = { param($ms) $script:t += $ms; while ($sw.ElapsedMilliseconds -lt $script:t) { Start-Sleep -Milliseconds 5 } }
    $show = { param($ms, $lock, $fl, $rows, $rk) & $tick $ms; [Console]::Write($up + (& $frame $lock $fl $rows $rk)) }
    for ($k = 0; $k -lt 7; $k++) { & $show 35 0 0 $final 0 }  # noise churn
    $a = 0
    foreach ($b in $bounds) {                                    # caret types L->R; each letter flashes white for 2 frames as it locks
        & $show 22 $a $a $final 0; & $show 22 $a $a $final 0
        & $show 22 $b $a $hot 0;   & $show 22 $b $a $hot 0
        $a = $b
    }
    & $show 35 $W 0 $redFlash 0; & $show 35 $W 0 $redFlash 0      # whole-name flash
    for ($r = 1; $r -le 6; $r++) { & $show 25 $W $W $final ([math]::Ceiling($L * $r / 6)) }   # rails draw in
    [Console]::Write("$e[?25h")
    $sep = "$red ▚ $x"; $cy = "$e[38;2;0;229;255m"
    Write-Host "`n  $e[48;2;255;0;60m$e[1;38;2;10;5;20m SYS::ONLINE $x$sep$cy$env:USERNAME@$env:COMPUTERNAME$sep${cy}NET::LINKED$sep$cy$(Get-Date -Format 'ddd dd MMM yyyy // HH:mm')$x`n"
}
# any interactive console window (Windows Terminal or plain conhost); not VS Code, scripts (-File/-Command) or redirected shells like Claude Code's
if ($Host.Name -eq 'ConsoleHost' -and -not [Console]::IsOutputRedirected -and -not [Console]::IsInputRedirected -and $env:TERM_PROGRAM -ne 'vscode' -and
    -not ([Environment]::GetCommandLineArgs() -match '^[-/](c|command|f|file|noni|noninteractive)$')) { Show-NeonBanner }

# Prompt: red ▚ + cyan path on one line, then a cyan › (hot red with the exit code when the last command failed)
function prompt {
    $ok = $?; $code = $LASTEXITCODE; $e = [char]27
    $path = $executionContext.SessionState.Path.CurrentLocation.Path
    if ($path.StartsWith($HOME, [StringComparison]::OrdinalIgnoreCase)) { $path = '~' + $path.Substring($HOME.Length) }
    $mark = if ($ok) { "$e[1;38;2;0;229;255m›" } else { "$e[1;38;2;255;0;60m✕$(if ($code) { " $code" }) ›" }
    "`n$e[38;2;255;0;60m▚ $e[38;2;0;229;255m$path$e[0m`n$mark$e[0m "
}
'''.replace("NAMETAG", TEXT).replace("ART", "\n".join(rows)).replace("BOUNDS", ", ".join(map(str, bounds))).replace("WIDTH", str(W))
open(sys.argv[1], "w", encoding="utf-8-sig", newline="\r\n").write(ps)
