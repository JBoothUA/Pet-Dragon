# Runs a command at BelowNormal priority so a long test run never starves the terminal. Children inherit the priority class.
# Usage: low-priority.ps1 <exe> [args...]; exits with the command's exit code.
# The arguments come from the process command line, not from $args: Windows PowerShell 5.1 splits "-m:2" into "-m" and "2" when it
# builds $args (and when it splats), so `dotnet test -m:2` saw a second project ("MSB1008: Only one project can be specified")
# and every backend part failed to build.
try { (Get-Process -Id $PID).PriorityClass = 'BelowNormal' } catch {}
$raw = [Environment]::GetCommandLineArgs()
$at = [Array]::FindIndex($raw, [Predicate[string]] { param($a) $a -like '*low-priority.ps1' })
$all = if ($at -ge 0 -and $at + 1 -lt $raw.Count) { $raw[($at + 1)..($raw.Count - 1)] } else { @() }
if ($all.Count -eq 0) { exit 2 }
$exe = $all[0]
$rest = if ($all.Count -gt 1) { $all[1..($all.Count - 1)] } else { @() }
# One command line, quoting only what has whitespace or a quote in it
$line = ($rest | ForEach-Object { if ("$_" -match '[\s"]') { '"' + ("$_" -replace '"', '\"') + '"' } else { "$_" } }) -join ' '
$p = if ($line) { Start-Process -FilePath $exe -ArgumentList $line -NoNewWindow -Wait -PassThru } else { Start-Process -FilePath $exe -NoNewWindow -Wait -PassThru }
exit $p.ExitCode
